let timer = null;

// 設定値
let config = {
  zoomDir: "out",
  zoomCount: 2,
  rotateDir: "right",
  rotateCount: 1,
};

chrome.storage.sync.get(
  ["zoomDir", "zoomCount", "rotateDir", "rotateCount"],
  cfg => Object.assign(config, cfg)
);

chrome.storage.onChanged.addListener(changes => {
  for (const key in changes) {
    config[key] = changes[key].newValue;
  }
});

function scheduleApply() {
  clearTimeout(timer);
  timer = setTimeout(applyOnceSafe, 200);
}

function applyOnceSafe() {
  const canvas = document.querySelector("canvas");
  if (!canvas || canvas.width === 0) {
    return;
  }
  if (canvas === appliedCanvas) {
    return;
  }

  const zoomIn = document.querySelector('button[aria-label="拡大"]');
  const zoomOut = document.querySelector('button[aria-label="縮小"]');
  const rotateR =  document.querySelector('button[aria-label="右回転"]');
  const rotateL =  document.querySelector('button[aria-label="左回転"]');

  try {
    for (let i = 0; i < config.zoomCount; i++) {
      if (config.zoomDir === "in" && zoomIn) {
        zoomIn.click();
      } else if (config.zoomDir === "out" && zoomOut) {
        zoomOut.click();
      }
    }
    for (let i = 0; i < config.rotateCount; i++) {
      if (config.rotateDir === "right" && rotateR) {
        rotateR.click();
      } else if (config.rotateDir === "left" && rotateL) {
        rotateL.click();
      }
    }
    appliedCanvas = canvas;
  } catch {
    // 内部状態がまだ不安定。次の遅延実行に任せる
  }
}

let lastCanvas = null;

setInterval(() => {
  const canvas = document.querySelector("canvas");
  if (canvas && canvas !== lastCanvas) {
    lastCanvas = canvas;
    appliedCanvas = null;
    scheduleApply();
  }
}, 100);

new MutationObserver(scheduleApply).observe(document.body, {
  childList: true,
  subtree: true
});