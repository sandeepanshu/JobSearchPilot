import { formMappings } from './formMappings.js';

(async () => {
  try {
    // Get user profile from Chrome storage
    const data = await chrome.storage.sync.get(['profile']);
    const profile = data.profile || {};

    // Detect current site
    const hostname = window.location.hostname;
    let siteKey = null;

    if (hostname.includes('linkedin.com')) siteKey = 'linkedin';
    else if (hostname.includes('indeed.com')) siteKey = 'indeed';
    else if (hostname.includes('naukri.com')) siteKey = 'naukri';

    if (!siteKey) return; // Unsupported site

    const mappings = formMappings[siteKey];

    // Autofill inputs
    if (mappings.fullName) {
      const nameInput = document.querySelector(mappings.fullName);
      if (nameInput) nameInput.value = profile.name || '';
    }

    if (mappings.email) {
      const emailInput = document.querySelector(mappings.email);
      if (emailInput) emailInput.value = profile.email || '';
    }

    if (mappings.phone) {
      const phoneInput = document.querySelector(mappings.phone);
      if (phoneInput) phoneInput.value = profile.phone || '';
    }

    if (mappings.resume) {
      const resumeInput = document.querySelector(mappings.resume);
      if (resumeInput && profile.resumeText) resumeInput.value = profile.resumeText;
    }

    console.log(`✅ JobPilot Autofill done for ${siteKey}`);
  } catch (err) {
    console.error('Extension autofill error:', err);
  }
})();
