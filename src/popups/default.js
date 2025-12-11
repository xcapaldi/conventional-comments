// Attach listeners to settings checkboxes
function attachListeners(root) {
  // Prettify option
  const prettifyToggle = root.querySelector("#prettify");

  if (prettifyToggle) {
    chrome.storage.local.get(["prettify"], (result) => {
      prettifyToggle.checked = result.prettify ?? true; // Default to true
    });

    prettifyToggle.addEventListener("change", () => {
      const isEnabled = prettifyToggle.checked;
      chrome.storage.local.set({ prettify: isEnabled });
    });
  }

  // Repository filtering options
  const allReposToggle = root.querySelector("#all-repos");
  const allowedReposTextarea = root.querySelector("#allowed-repos");
  const reposListContainer = root.querySelector("#repos-list-container");

  if (allReposToggle && allowedReposTextarea && reposListContainer) {
    // Load saved settings
    chrome.storage.local.get(["allRepos", "allowedRepos"], (result) => {
      const allRepos = result.allRepos ?? true; // Default to all repos enabled
      allReposToggle.checked = allRepos;
      reposListContainer.style.display = allRepos ? "none" : "block";

      if (result.allowedRepos) {
        allowedReposTextarea.value = result.allowedRepos.join("\n");
      }
    });

    // Toggle between all repos and specific repos
    allReposToggle.addEventListener("change", () => {
      const isAllRepos = allReposToggle.checked;
      chrome.storage.local.set({ allRepos: isAllRepos });
      reposListContainer.style.display = isAllRepos ? "none" : "block";
    });

    // Save allowed repos list
    allowedReposTextarea.addEventListener("change", () => {
      const repos = allowedReposTextarea.value
        .split("\n")
        .map((repo) => repo.trim())
        .filter((repo) => repo.length > 0);
      chrome.storage.local.set({ allowedRepos: repos });
    });
  }
}

// Exported initialization function for fallback modal
export function initialize() {
  let root = document.getElementById("cc-popup-body");
  if (root === null) {
    root = document
      .getElementById("cc-modal-container")
      ?.shadowRoot?.getElementById("cc-popup-body");
  }

  if (root) {
    attachListeners(root);
  }
}

// Auto-initialize for native popup
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initialize);
} else {
  initialize();
}
