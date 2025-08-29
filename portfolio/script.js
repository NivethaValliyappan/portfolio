function toggleMenu() {
  var nav = document.querySelector('.nav-links');
  if(nav.style.display === 'block') {
    nav.style.display = 'none';
  } else {
    nav.style.display = 'block';
  }
}

document.getElementById('yr').textContent = new Date().getFullYear();
