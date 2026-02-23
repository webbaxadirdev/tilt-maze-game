const ball = document.getElementById("ball");
const startBtn = document.getElementById("startBtn");
const gameArea = document.getElementById("gameArea");

let x = 100;
let y = 100;

startBtn.addEventListener("click", () => {

  if (typeof DeviceOrientationEvent.requestPermission === "function") {
    DeviceOrientationEvent.requestPermission()
      .then(permissionState => {
        if (permissionState === "granted") {
          window.addEventListener("deviceorientation", handleOrientation);
        }
      })
      .catch(console.error);
  } else {
    window.addEventListener("deviceorientation", handleOrientation);
  }

  startBtn.style.display = "none";
});

function handleOrientation(event) {

  let tiltLR = event.gamma;
  let tiltFB = event.beta;

  x += tiltLR * 0.5;
  y += tiltFB * 0.2;

  const rect = gameArea.getBoundingClientRect();

  const maxX = rect.width - 40;
  const maxY = rect.height - 40;

  if (x < 0) x = 0;
  if (x > maxX) x = maxX;
  if (y < 0) y = 0;
  if (y > maxY) y = maxY;

  ball.style.left = x + "px";
  ball.style.top = y + "px";
}
