const orientationLabel = document.querySelector("#orientation-label");
const orientationDetail = document.querySelector("#orientation-detail");

function updateOrientation() {
  const isLandscape = window.matchMedia("(orientation: landscape)").matches;

  document.documentElement.dataset.orientation = isLandscape ? "landscape" : "portrait";
  orientationLabel.textContent = isLandscape ? "Landscape mode" : "Portrait mode";
  orientationDetail.textContent = "The card stays fixed; only the logo colors move.";
}

updateOrientation();
window.addEventListener("resize", updateOrientation, { passive: true });
window.addEventListener("orientationchange", updateOrientation, { passive: true });

// Some mobile browsers update the viewport a moment after orientationchange.
window.setTimeout(updateOrientation, 250);
