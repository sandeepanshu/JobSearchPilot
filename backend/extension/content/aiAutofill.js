(async () => {
  try {
    // Get user profile & JWT from storage
    const { profile, jwt } = await chrome.storage.sync.get(['profile', 'jwt']);

    if (!profile || !jwt) return;

    // Detect job title & company from page
    const jobTitle = document.querySelector('h1, h2, .job-title')?.innerText || '';
    const companyName = document.querySelector('.company, .company-name')?.innerText || '';
    const jobDescription = document.querySelector('.job-description, .description')?.innerText || '';

    if (!jobTitle || !companyName) return;

    // Call backend to generate cover letter
    const res = await fetch('http://localhost:5000/api/ai/cover-letter', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${jwt}`
      },
      body: JSON.stringify({ jobTitle, companyName, jobDescription })
    });

    const data = await res.json();
    const coverLetter = data.coverLetter;

    // Fill textarea if present
    const textarea = document.querySelector('textarea[name*="cover"], textarea[id*="cover"]');
    if (textarea) textarea.value = coverLetter;

    console.log('✅ AI Cover Letter inserted');
  } catch (err) {
    console.error('AI Autofill Error:', err);
  }
})();
