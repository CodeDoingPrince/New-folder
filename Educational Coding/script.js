const darkModeToggle = document.getElementById('dark-mode-toggle');

// Check for saved user preference
const isDarkMode = localStorage.getItem('darkMode') === 'enabled';

if (isDarkMode) {
  document.body.classList.add('light-mode');
  darkModeToggle.textContent = '☀️';
}

darkModeToggle.addEventListener('click', () => {
  document.body.classList.toggle('light-mode');
  const darkModeEnabled = document.body.classList.contains('light-mode');
  localStorage.setItem('darkMode', darkModeEnabled ? 'enabled' : 'disabled');
  darkModeToggle.textContent = darkModeEnabled ? '☀️' : '🌙';
});
