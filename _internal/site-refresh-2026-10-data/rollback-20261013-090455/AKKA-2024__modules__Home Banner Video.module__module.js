document.addEventListener("DOMContentLoaded", function () {
  var video = document.getElementById("heroVideo");
  var toggleBtn = document.getElementById("heroVideoToggle");

  if (!video || !toggleBtn) return;

  function setPlayingState(isPlaying) {
    toggleBtn.classList.toggle("is-playing", isPlaying);
    toggleBtn.classList.toggle("is-paused", !isPlaying);
    toggleBtn.setAttribute("aria-pressed", String(isPlaying));
    toggleBtn.setAttribute(
      "aria-label",
      isPlaying ? "Pause background video" : "Play background video"
    );
  }

  function playVideo() {
    video.play().then(function () {
      setPlayingState(true);
    }).catch(function () {
      setPlayingState(false);
    });
  }

  function pauseVideo() {
    video.pause();
    setPlayingState(false);
  }

  toggleBtn.addEventListener("click", function () {
    if (video.paused) {
      playVideo();
    } else {
      pauseVideo();
    }
  });

  video.addEventListener("play", function () {
    setPlayingState(true);
  });

  video.addEventListener("pause", function () {
    setPlayingState(false);
  });

  setPlayingState(!video.paused);
});