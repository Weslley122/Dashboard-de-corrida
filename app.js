function bootApp(){
  document.getElementById('navbar').style.display = 'flex';
  showView('home');
  renderHome();
}

(function init(){
  const u = getUser();
  if(u && u.name){ bootApp(); }
})();
