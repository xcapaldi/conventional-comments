// Popup initialization
// Currently no interactive settings needed - the extension works automatically

// Exported initialization function for fallback modal
export function initialize() {
  // No settings to initialize currently
}

// Auto-initialize for native popup
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initialize);
} else {
  initialize();
}
