function showView(id){
  document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
  document.getElementById('view-' + id).classList.add('active');
  document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
  const nav = document.getElementById('navbar');
  const onboarded = getUser() && getUser().name;
  if(nav && onboarded) nav.style.display = id === 'record' ? 'none' : 'flex';
  const navItems = document.querySelectorAll('.nav-item');
  if(id === 'home' && navItems[0]) navItems[0].classList.add('active');
  if(id === 'map' && navItems[1]) navItems[1].classList.add('active');
  if(id === 'history' && navItems[2]) navItems[2].classList.add('active');
  if(id === 'home' || id === 'map' || id === 'record'){
    setTimeout(() => {
      if(id==='map' && fullMap) fullMap.invalidateSize();
      if(id==='home' && lrMap) lrMap.invalidateSize();
      if(id==='record' && recMap) recMap.invalidateSize();
    }, 80);
  }
}

document.querySelectorAll('.nav-item[data-view]').forEach(btn => {
  btn.addEventListener('click', () => {
    const v = btn.dataset.view === 'home2' ? 'home' : btn.dataset.view;
    showView(v);
    if(btn.dataset.view === 'history') renderHistoryFull();
    if(btn.dataset.view === 'map') renderFullMap();
  });
});

document.getElementById('nav-record').addEventListener('click', () => {
  showView('record');
  setTimeout(()=>{ if(recMap) recMap.invalidateSize(); },80);
});

document.getElementById('btn-logout').addEventListener('click', () => {
  if(confirm('Trocar de conta? Suas corridas continuam salvas neste navegador.')){
    localStorage.removeItem(LS_USER);
    location.reload();
  }
});
