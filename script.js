const playlists = [
  "https://open.spotify.com/embed/playlist/2BmoTs3MXx84h5kb5Pqqhg?utm_source=generator",
  "https://open.spotify.com/embed/playlist/49XJeuUlNjVMxJ9WlSMBNs?utm_source=generator",
  "https://open.spotify.com/embed/playlist/7a4SdmlRDRBElbPWnH5rZu?utm_source=generator",
  "https://open.spotify.com/embed/playlist/6jTCDPftlzc3TOwXENdrMK?utm_source=generator",
  "https://open.spotify.com/embed/playlist/5EwpM4C7JVWLMAaHOqIAzO?utm_source=generator",
  "https://open.spotify.com/embed/playlist/5S9DVqIN0gYBSRFDb2YFi2?utm_source=generator",
];

let currentIndex = 0;
const player = document.getElementById("player");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");

// Preload all iframes for fast switch
const frames = playlists.map((src, i) => {
  const f = document.createElement("iframe");
  f.setAttribute(
    "allow",
    "autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
  );
  f.src = src;                 
  if (i === 0) f.classList.add("active");
  player.appendChild(f);
  return f;
});

function show(index) {
  frames[currentIndex].classList.remove("active");
  currentIndex = (index + frames.length) % frames.length;
  frames[currentIndex].classList.add("active");
}

prevBtn.addEventListener("click", () => show(currentIndex - 1));
nextBtn.addEventListener("click", () => show(currentIndex + 1));

//keyboard arrows support
document.addEventListener("keydown", (e) => {
  if (e.key === "ArrowLeft") show(currentIndex - 1);
  if (e.key === "ArrowRight") show(currentIndex + 1);
});
