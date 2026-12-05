// Find the mobile menu button.
const menu = document.getElementById('menuButton');

// Find the navigation links.
const nav = document.getElementById('siteNav');

// Open or close the menu when clicked.
menu.addEventListener('click', () => {
  // Check if the menu is open.
  const isOpen = nav.classList.toggle('open');
  // Tell screen readers if it is open.
  menu.setAttribute('aria-expanded', String(isOpen));
  // Update the button label.
  menu.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
});

// Close the menu after selecting a link.
nav.querySelectorAll('a').forEach(link => {
  // Listen for a link click.
  link.addEventListener('click', () => {
    // Hide the mobile menu.
    nav.classList.remove('open');
    // Reset the button state.
    menu.setAttribute('aria-expanded', 'false');
    // Reset the button label.
    menu.setAttribute('aria-label', 'Open navigation');
  });
});
