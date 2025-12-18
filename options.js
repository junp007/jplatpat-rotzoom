const saveBtn = document.getElementById("save");

saveBtn.addEventListener("click", () => {
  const zoomDir = document.querySelector('input[name="zoomDir"]:checked').value;
  const zoomCount = Number(document.getElementById("zoomCount").value);

  const rotateDir = document.querySelector('input[name="rotateDir"]:checked').value;
  const rotateCount = Number(document.getElementById("rotateCount").value);

  chrome.storage.sync.set({
    zoomDir,
    zoomCount,
    rotateDir,
    rotateCount
  }, () => {
    window.close();
});
});

// 初期読み込み
chrome.storage.sync.get(
  ["zoomDir", "zoomCount", "rotateDir", "rotateCount"],
  cfg => {
    if (cfg.zoomDir)
      document.querySelector(`input[name="zoomDir"][value="${cfg.zoomDir}"]`).checked = true;
    if (cfg.zoomCount !== undefined)
      document.getElementById("zoomCount").value = cfg.zoomCount;

    if (cfg.rotateDir)
      document.querySelector(`input[name="rotateDir"][value="${cfg.rotateDir}"]`).checked = true;
    if (cfg.rotateCount !== undefined)
      document.getElementById("rotateCount").value = cfg.rotateCount;
  }
);