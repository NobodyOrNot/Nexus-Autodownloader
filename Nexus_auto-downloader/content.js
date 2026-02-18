chrome.storage.local.get("enabled", ({ enabled }) => {
  if (!enabled) return;

  runScript();
});

function runScript() {
  const modComponent = document.querySelector('mod-file-download');
  const shadowRoot = modComponent.shadowRoot;
  const button = shadowRoot.querySelector('.nxm-button.nxm-button-secondary-filled-weak');
  button.click();
}

