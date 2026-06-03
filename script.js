function enterSite() {
  document.getElementById('welcome').style.display = 'none';
  document.getElementById('main-content').style.display = 'block';
}

function showContent(sectionId) {
  const sections = document.querySelectorAll('section');
  sections.forEach(sec => sec.style.display = 'none');
  document.getElementById(sectionId).style.display = 'block';
}
function showContent(id) {
  document.querySelectorAll('section').forEach(sec => sec.classList.remove('active'));
  document.getElementById(id).classList.add('active');
}
function showContent(id) {
  document.querySelectorAll('section').forEach(sec => sec.classList.remove('active'));
  document.getElementById(id).classList.add('active');
}