const motionBtn = document.getElementById("motionBtn");

let motionOn = true;

motionBtn.addEventListener("click", () => {
  motionOn = !motionOn;

  if (motionOn) {
    motionBtn.textContent = "On";
    document.body.style.transition = "all 0.5s ease";
  } else {
    motionBtn.textContent = "Off";
    document.body.style.transition = "none";
  }
});