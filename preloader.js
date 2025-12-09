document.addEventListener("DOMContentLoaded", function () {
  const numStrips = 20;

  const beamColors = [
    "#ff1500",
    "#ffff00",
    "#ff00ff",
    "#00ff9f",
    "#ff5500",
    "#ffaa00",
    "#00a9ff",
    "#bf00ff",
    "#ffdd00",
    "#00ffff",
    "#ff153b",
    "#ff00cc"
  ];
  const container = document.querySelector(".container");
  let splashAnimation = document.querySelector(".splash-animation");
  let isAnimationPaused = false;
  let isAnimationComplete = false;
  let animationFrame;

  initializeAnimation();

  function initializeAnimation() {
    const stripData = generateStripData();
    const beamData = generateBeamData();

    createStrips("grad-effect-1", stripData);
    createBeams("beams-1", beamData);

    monitorAnimationProgress();
  }

  function generateStripData() {
    const data = [];
    const stripWidth = 100 / numStrips;

    for (let i = 0; i < numStrips; i++) {
      const left = i * stripWidth;
      const width = stripWidth + 0.5;

      const fillPercentage = 10 + Math.random() * 40;
      const fadePoint = 60 + Math.random() * 40;

      const colorIndex = Math.floor(Math.random() * beamColors.length);
      const color = beamColors[colorIndex];

      const bg = `linear-gradient(to bottom, ${color} 0%, ${color} ${fillPercentage}%, rgba(0, 0, 0, 0) ${fadePoint}%, rgba(0, 0, 0, 0) 100%)`;

      data.push({
        left: left + "%",
        width: width + "%",
        bg: bg,
        color: color
      });
    }

    return data;
  }

  function generateBeamData() {
    const numBeams = 28;
    const data = [];

    for (let i = 0; i < numBeams; i++) {
      const color = beamColors[Math.floor(Math.random() * beamColors.length)];
      const width = (0.5 + Math.random() * 2.5).toFixed(1);
      const left = (
        (i / numBeams) * 100 +
        (Math.random() * 1.5 - 0.75)
      ).toFixed(1);

      data.push({
        left: left + "%",
        width: width + "%",
        color: color
      });
    }

    return data.sort((a, b) => parseFloat(a.left) - parseFloat(b.left));
  }

  function createStrips(containerId, stripData) {
    const container = document.getElementById(containerId);
    if (!container) return;

    const fragment = document.createDocumentFragment();

    stripData.forEach((strip, index) => {
      const stripElement = document.createElement("span");
      stripElement.className = `strip-${index + 1}`;
      stripElement.style.left = strip.left;
      stripElement.style.width = strip.width;
      stripElement.style.background = strip.bg;
      stripElement.style.zIndex = index;

      fragment.appendChild(stripElement);
    });

    container.appendChild(fragment);
  }

  function createBeams(containerId, beamData) {
    const container = document.getElementById(containerId);
    if (!container) return;

    const fragment = document.createDocumentFragment();

    beamData.forEach((beam, index) => {
      const beamElement = document.createElement("span");
      beamElement.className = `beam beam-${index + 1} ${
        index % 2 === 0 ? "left-moving-beam" : "right-moving-beam"
      }`;
      beamElement.style.left = beam.left;
      beamElement.style.width = beam.width;
      beamElement.style.setProperty("--color", beam.color);

      const randomDelay = (Math.random() * 2).toFixed(2);
      beamElement.style.animationDelay = `${randomDelay}s`;

      const brightness = 1 + Math.random() * 0.8;
      beamElement.style.filter = `brightness(${brightness})`;

      fragment.appendChild(beamElement);
    });

    container.appendChild(fragment);
  }

  function resetAnimation() {
    if (animationFrame) {
      cancelAnimationFrame(animationFrame);
    }

    container.classList.remove("paused");
    isAnimationPaused = false;
    isAnimationComplete = false;

    const gradEffect = document.getElementById("grad-effect-1");
    const beamsContainer = document.getElementById("beams-1");

    gradEffect.innerHTML = "";
    beamsContainer.innerHTML = "";

    const oldSplash = splashAnimation;
    const newSplash = oldSplash.cloneNode(true);

    oldSplash.parentNode.replaceChild(newSplash, oldSplash);
    splashAnimation = document.querySelector(".splash-animation");

    setTimeout(() => {
      const stripData = generateStripData();
      const beamData = generateBeamData();

      createStrips("grad-effect-1", stripData);
      createBeams("beams-1", beamData);

      monitorAnimationProgress();
    }, 0);
  }

  function monitorAnimationProgress() {
    setTimeout(() => {
      if (!isAnimationPaused) {
        resetAnimation();
      }
    }, 4150); // Total animation duration
  }
});