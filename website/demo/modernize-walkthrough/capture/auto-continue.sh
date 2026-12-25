#!/usr/bin/env bash
# Answers "Please continue." only to a turn of <step> that says it is waiting on its own background work;
# prints a line for every other turn, which the owner answers, and when the session ends.
step="$1"; f="runs/$step/transcript.txt"; a="answers/$step.md"
n=$(cat "$f" 2>/dev/null | grep -c "waiting for the owner's answer")
while true; do
  if [ -f "runs/$step/exit.json" ]; then echo "SESSION ENDED"; head -c 300 "runs/$step/exit.json"; exit 0; fi
  c=$(cat "$f" 2>/dev/null | grep -c "waiting for the owner's answer")
  if [ "$c" -gt "$n" ]; then
    n=$c
    last=$(awk '/^Claude$/{buf=""} {buf=buf"\n"$0} END{print buf}' "$f" | grep -v "waiting for the owner" | tail -c 1500)
    if echo "$last" | grep -qiE "waiting (on|for) the|background|still running|still being written|reports back|pick up as soon|when it reports"; then
      printf -- '---\nPlease continue.\n' >> "$a"
    else
      echo "TURN $n needs the owner"
    fi
  fi
  sleep 5
done
