const checkbox = document.querySelector('#toggle input[type="checkbox"]');

chrome.storage.local.get("enabled", ({ enabled }) => {
  checkbox.checked = !!enabled;
});

checkbox.addEventListener("change", () => {
  chrome.storage.local.set({ enabled: checkbox.checked });
});