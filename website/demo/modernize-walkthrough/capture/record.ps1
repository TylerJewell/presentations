# Records one factory step: opens a Windows Terminal window running session.mjs and records that window with
# ffmpeg until the session exits.
#
#   powershell -ExecutionPolicy Bypass -File capture\record.ps1 <step> "<first message>" [-Cwd DIR] [-Model NAME]
#
# Output: capture\runs\<step>\terminal.mp4, transcript.txt, stream.jsonl, exit.json, ffmpeg.log.
param(
  [Parameter(Mandatory = $true, Position = 0)] [string] $Step,
  [Parameter(Mandatory = $true, Position = 1)] [string] $FirstMessage,
  [string] $Cwd = "",
  [string] $Model = "",
  [int] $Columns = 120,
  [int] $Rows = 34
)
$ErrorActionPreference = "Stop"
$here = $PSScriptRoot
$runDir = Join-Path $here "runs\$Step"
New-Item -ItemType Directory -Force $runDir | Out-Null
foreach ($f in "exit.json", "terminal.mp4") { Remove-Item -ErrorAction SilentlyContinue (Join-Path $runDir $f) }
# The message goes through a file so the Windows Terminal command line carries no quoting.
[IO.File]::WriteAllText((Join-Path $runDir "first-message.txt"), $FirstMessage, (New-Object Text.UTF8Encoding $false))

# Read-only discovery access to the legacy database, by variable name (local test credentials).
if (-not $env:FINERACT_DB_URL) { $env:FINERACT_DB_URL = "postgresql://discovery:discovery@127.0.0.1:5433/fineract_default" }
# The loan-applications service's own login on the local Fineract test environment (legacy/README.md).
if (-not $env:CORE_BANKING_URL) { $env:CORE_BANKING_URL = "http://127.0.0.1:8080/fineract-provider/api/v1" }
if (-not $env:CORE_BANKING_TENANT) { $env:CORE_BANKING_TENANT = "default" }
if (-not $env:CORE_BANKING_USERNAME) { $env:CORE_BANKING_USERNAME = "loan-service" }
if (-not $env:CORE_BANKING_PASSWORD) { $env:CORE_BANKING_PASSWORD = "Loan.Service#2026" }

# Probes reach Fineract through legacy\gateway.mjs on 127.0.0.1:8081, which adds the tenant header and credentials.
$legacy = Join-Path (Split-Path $here) "legacy"
$probe = New-Object Net.Sockets.TcpClient
try { $probe.Connect("127.0.0.1", 8081); $gatewayUp = $true } catch { $gatewayUp = $false } finally { $probe.Dispose() }
if (-not $gatewayUp) {
  Start-Process node -ArgumentList "`"$(Join-Path $legacy 'gateway.mjs')`"" -WindowStyle Hidden `
    -RedirectStandardOutput (Join-Path $legacy "gateway.log") -RedirectStandardError (Join-Path $legacy "gateway.err.log")
  Write-Host "started the Fineract gateway on 127.0.0.1:8081"
}

$title = "Akka factory - $Step"
$nodeArgs = @("node", (Join-Path $here "session.mjs"), $Step)
if ($Cwd) { $nodeArgs += @("--cwd", $Cwd) }
if ($Model) { $nodeArgs += @("--model", $Model) }
$wtArgs = @("--window", "new", "--size", "$Columns,$Rows", "--pos", "40,40",
  "new-tab", "--title", "`"$title`"", "--suppressApplicationTitle", "--colorScheme", "`"One Half Dark`"",
  "--startingDirectory", "`"$here`"") + ($nodeArgs | ForEach-Object { "`"$_`"" })
Start-Process wt.exe -ArgumentList $wtArgs

Add-Type @"
using System;
using System.Runtime.InteropServices;
public static class Win {
  [StructLayout(LayoutKind.Sequential)] public struct RECT { public int Left, Top, Right, Bottom; }
  [DllImport("user32.dll", CharSet = CharSet.Unicode)] public static extern IntPtr FindWindow(string cls, string title);
  [DllImport("user32.dll")] public static extern bool SetForegroundWindow(IntPtr h);
  [DllImport("user32.dll")] public static extern bool SetProcessDPIAware();
  [DllImport("user32.dll")] public static extern bool SetWindowPos(IntPtr h, IntPtr after, int x, int y, int cx, int cy, uint flags);
  [DllImport("dwmapi.dll")] public static extern int DwmGetWindowAttribute(IntPtr h, int attr, out RECT r, int size);
}
"@
$hwnd = [IntPtr]::Zero
for ($i = 0; $i -lt 100 -and $hwnd -eq [IntPtr]::Zero; $i++) {
  Start-Sleep -Milliseconds 200
  $hwnd = [Win]::FindWindow([NullString]::Value, $title)
}
if ($hwnd -eq [IntPtr]::Zero) { throw "Windows Terminal window '$title' did not appear" }
# Windows Terminal draws through the GPU, so capturing it by title records black frames. The window is kept on
# top and its screen region is recorded instead, in physical pixels.
[Win]::SetProcessDPIAware() | Out-Null
[Win]::SetWindowPos($hwnd, [IntPtr](-1), 0, 0, 0, 0, 0x0003) | Out-Null   # HWND_TOPMOST, SWP_NOSIZE|SWP_NOMOVE
[Win]::SetForegroundWindow($hwnd) | Out-Null
Start-Sleep -Milliseconds 800
$r = New-Object Win+RECT
[Win]::DwmGetWindowAttribute($hwnd, 9, [ref] $r, 16) | Out-Null           # DWMWA_EXTENDED_FRAME_BOUNDS
$w = ($r.Right - $r.Left) - (($r.Right - $r.Left) % 2)
$h = ($r.Bottom - $r.Top) - (($r.Bottom - $r.Top) % 2)

$psi = New-Object Diagnostics.ProcessStartInfo "ffmpeg"
$psi.Arguments = "-y -hide_banner -loglevel warning -f gdigrab -framerate 30 -draw_mouse 0 " +
  "-offset_x $($r.Left) -offset_y $($r.Top) -video_size ${w}x${h} -i desktop -c:v libx264 -preset veryfast -crf 20 -pix_fmt yuv420p " +
  "`"$(Join-Path $runDir 'terminal.mp4')`""
$psi.UseShellExecute = $false
$psi.RedirectStandardInput = $true
$psi.RedirectStandardError = $true
$ffmpeg = [Diagnostics.Process]::Start($psi)
$errTask = $ffmpeg.StandardError.ReadToEndAsync()
Write-Host "recording '$title' -> $runDir\terminal.mp4"

$exitFile = Join-Path $runDir "exit.json"
while (-not (Test-Path $exitFile)) {
  if ($ffmpeg.HasExited) { break }
  if ([Win]::FindWindow([NullString]::Value, $title) -eq [IntPtr]::Zero) { break }
  Start-Sleep -Milliseconds 500
}
if (-not $ffmpeg.HasExited) {
  $ffmpeg.StandardInput.Write("q")
  $ffmpeg.StandardInput.Close()
  if (-not $ffmpeg.WaitForExit(20000)) { $ffmpeg.Kill() }
}
[IO.File]::WriteAllText((Join-Path $runDir "ffmpeg.log"), $errTask.Result)
if (Test-Path $exitFile) { Get-Content $exitFile } else { Write-Warning "session ended without exit.json" }
Write-Host "done: $runDir"
