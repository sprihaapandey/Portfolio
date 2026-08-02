const revealItems = document.querySelectorAll(".reveal");
const videos = document.querySelectorAll("video");

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.18 }
);

revealItems.forEach((item) => observer.observe(item));

videos.forEach((video) => {
  video.muted = true;
  video.loop = true;
  video.playsInline = true;

  const playVideo = () => {
    const playPromise = video.play();
    if (playPromise) {
      playPromise.catch(() => {});
    }
  };

  if (video.readyState >= 2) {
    playVideo();
  } else {
    video.addEventListener("canplay", playVideo, { once: true });
  }
});
