chrome.runtime.onInstalled.addListener(() => {
  console.log('JobPilot extension installed');
});

// Example: Listen for messages from content scripts or popup
chrome.runtime.onMessage.addListener((msg, sender, sendResponse) => {
  if (msg.action === 'getProfile') {
    chrome.storage.sync.get(['profile'], res => sendResponse(res.profile));
    return true; // keep message channel open for async response
  }
});
