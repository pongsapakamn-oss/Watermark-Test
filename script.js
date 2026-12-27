const orientationLabel = document.querySelector("#orientation-label");
const orientationDetail = document.querySelector("#orientation-detail");
const idCard = document.querySelector("#id-card");
const enableMotionButton = document.querySelector("#enable-motion");

let motionEnabled = false;

function updateOrientation() {
  const isLandscape = window.matchMedia("(orientation: landscape)").matches;

  document.documentElement.dataset.orientation = isLandscape ? "landscape" : "portrait";
  orientationLabel.textContent = isLandscape ? "Landscape mode" : "Portrait mode";
  orientationDetail.textContent = motionEnabled
    ? "Tilt your iPhone to move the card and watermark together."
    : isLandscape
      ? "The card and its watermark scaled together."
      : "The watermark is locked inside the card.";
}

function updateCardFromGyro(event) {
  if (!motionEnabled) return;

  const gamma = Number.isFinite(event.gamma) ? event.gamma : 0;
  const beta = Number.isFinite(event.beta) ? event.beta : 0;
  const clampedGamma = Math.max(-30, Math.min(30, gamma));
  const clampedBeta = Math.max(-30, Math.min(30, beta - 45));

  idCard.style.setProperty("--gyro-x", `${clampedGamma / 4}px`);
  idCard.style.setProperty("--gyro-y", `${clampedBeta / 5}px`);
  idCard.style.setProperty("--gyro-rotate-y", `${clampedGamma / 8}deg`);
  idCard.style.setProperty("--gyro-rotate-x", `${clampedBeta / -10}deg`);
}

async function enableGyroMovement() {
  if (!("DeviceOrientationEvent" in window)) {
    orientationDetail.textContent = "This browser does not support iPhone gyro movement.";
    return;
  }

  if (typeof DeviceOrientationEvent.requestPermission === "function") {
    try {
      const permission = await DeviceOrientationEvent.requestPermission();
      if (permission !== "granted") {
        orientationDetail.textContent = "Motion permission was not granted.";
        return;
      }
    } catch {
      orientationDetail.textContent = "Motion permission could not be enabled.";
      return;
    }
  }

  motionEnabled = true;
  window.addEventListener("deviceorientation", updateCardFromGyro, true);
  enableMotionButton.textContent = "Gyro movement enabled";
  orientationDetail.textContent = "Tilt your iPhone to move the card and watermark together.";
}

updateOrientation();
window.addEventListener("resize", updateOrientation, { passive: true });
window.addEventListener("orientationchange", updateOrientation, { passive: true });
enableMotionButton.addEventListener("click", enableGyroMovement);

// Some mobile browsers update the viewport a moment after orientationchange.
window.setTimeout(updateOrientation, 250);
