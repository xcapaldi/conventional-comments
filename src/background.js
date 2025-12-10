// Message handler
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  // Validate sender is this chrome extension
  if (sender.id !== chrome.runtime.id) {
    return false; // Ignore this message
  }

  // Assume all messages contain at least the 'type' field

  switch (request.type) {
    case "OPEN_POPUP":
      handleOpenPopup(request).then(sendResponse);
      return true;
    default:
      sendResponse({ error: "Unrecognized message" });
      return true;
  }
});

async function handleOpenPopup(request) {
  return new Promise((resolve) => {
    chrome.action.setPopup({ popup: request.path }, () => {
      try {
        chrome.action.openPopup({}, () => {
          setTimeout(() => {
            // Reset popup to default behavior after small delay, ensuring new popup has time to render
            chrome.action.setPopup({ popup: "popups/default.html" });
          }, 300);
          resolve({ success: true });
        });
      } catch {
        // Reset popup to default behavior immediately
        chrome.action.setPopup({ popup: "popups/default.html" });
        resolve({ error: "API_UNAVAILABLE" });
      }
    });
  });
}
