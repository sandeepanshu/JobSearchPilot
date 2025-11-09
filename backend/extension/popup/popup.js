document.getElementById('login').addEventListener('click', async () => {
  // Open frontend login page
  chrome.tabs.create({ url: 'http://localhost:5173/login' });

  // Optionally fetch backend profile and save in storage
  const token = await chrome.storage.sync.get('jwt');
  if (token.jwt) {
    fetch('http://localhost:5000/api/auth/me', {
      headers: { Authorization: `Bearer ${token.jwt}` }
    })
      .then(res => res.json())
      .then(data => chrome.storage.sync.set({ profile: data.user }));
  }
});
