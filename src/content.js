import Platform from "./content/platform.js";
import {
  processCommentAreas,
  checkAndInitializeAddedTextareas,
} from "./content/badges.js";

// Enhanced initialization with multiple strategies
let isProcessing = false;

// Check if the current page is in an allowed repository
function isAllowedRepo() {
  const allRepos = Platform.settings.get("allRepos", true);
  if (allRepos) {
    return true;
  }

  const allowedRepos = Platform.settings.get("allowedRepos", []);
  if (!allowedRepos || allowedRepos.length === 0) {
    return true; // If no repos specified, allow all
  }

  const currentPath = window.location.hostname + window.location.pathname;

  return allowedRepos.some((repo) => {
    // Normalize the repo pattern (remove leading/trailing slashes and https://)
    const normalizedRepo = repo
      .replace(/^https?:\/\//, "")
      .replace(/^\/+|\/+$/g, "");
    return currentPath.startsWith(normalizedRepo);
  });
}

function processUiElements() {
  if (!isAllowedRepo()) {
    return;
  }
  Platform.recheck();
  processCommentAreas();
}

function handleUrlChange() {
  // Process
  isProcessing = false;
  processUiElements();
  setTimeout(processUiElements, 500);
  setTimeout(processUiElements, 1000);
  setTimeout(processUiElements, 2000);
}

// Listen for History API changes
window.addEventListener("popstate", handleUrlChange);
window.addEventListener("pushstate", handleUrlChange);
window.addEventListener("replacestate", handleUrlChange);

// Intercept History API methods
const originalPushState = history.pushState;
const originalReplaceState = history.replaceState;

history.pushState = function () {
  originalPushState.apply(this, arguments);
  handleUrlChange();
};

history.replaceState = function () {
  originalReplaceState.apply(this, arguments);
  handleUrlChange();
};

function main() {
  // Initial load
  processUiElements();

  // Periodic check for new elements
  setInterval(() => {
    if (!isProcessing && isAllowedRepo()) {
      const textareas = document.querySelectorAll(
        Platform.strategy.getUnprocessedTextareaQuery()
      );
      if (textareas.length > 0) {
        processCommentAreas();
      }
    }
  }, 500);

  // Mutation observer
  const observer = new MutationObserver((mutationsList) => {
    if (isProcessing || !isAllowedRepo()) return;

    isProcessing = true;

    setTimeout(() => {
      try {
        Platform.recheck();

        for (const mutation of mutationsList) {
          if (mutation.type === "childList") {
            for (const node of mutation.addedNodes) {
              if (node.nodeType === Node.ELEMENT_NODE) {
                checkAndInitializeAddedTextareas(node);
              }
            }
          }
        }
      } catch (error) {
        console.error(
          "[Conventional Comments] Error processing DOM mutations:",
          error
        );
      } finally {
        isProcessing = false;
      }
    }, 100);
  });

  observer.observe(document.body, {
    childList: true,
    subtree: true,
    attributes: true,
    attributeFilter: ["class", "id"],
  });

  document.addEventListener("visibilitychange", () => {
    if (!document.hidden) {
      processUiElements();
    }
  });
}

Platform.ready().then(main);
