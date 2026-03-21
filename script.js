// Mobile navbar toggle
const navbarToggle = document.getElementById('navbarToggle');
const navbarMobile = document.getElementById('navbarMobile');

navbarToggle.addEventListener('click', () => {
  if (navbarMobile.style.display === 'flex') {
    navbarMobile.style.display = 'none';
  } else {
    navbarMobile.style.display = 'flex';
  }
});

// Hide mobile menu on link click
document.querySelectorAll('.navbar-mobile .nav-link').forEach(link => {
  link.addEventListener('click', () => {
    navbarMobile.style.display = 'none';
  });
});