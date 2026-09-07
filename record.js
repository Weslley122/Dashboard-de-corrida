let recMap = null, recPolyline = null, watchId = null, timerInterval = null;
let recRoute = [], recStartTime = null, recElapsed = 0, recKm = 0;

function fmtHMS(sec){
  const h = Math.floor(sec/3600), m = Math.floor((sec%3600)/60), s = Math.floor(sec%60);
  return `${String(h).padStart(2,'0')}:${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}`;
}

function setRecChrome(recording){
  document.getElementById('rec-back').hidden = recording;
  document.getElementById('rec-live').hidden = !recording;
  document.getElementById('rec-toggle-label').textContent = recording ? 'Stop session' : 'Iniciar sessão';
  document.getElementById('rec-toggle-icon').textContent = recording ? 'stop_circle' : 'play_circle';
  document.getElementById('rec-toggle').classList.toggle('start', !recording);
  document.getElementById('rec-toggle').classList.toggle('stop', recording);
}

function setGpsState(state, label){
  const el = document.getElementById('rec-gps');
  el.classList.remove('searching', 'error');
  if(state) el.classList.add(state);
  document.getElementById('rec-gps-label').textContent = label;
}

function initRecMap(){
  if(recMap) return;
  recMap = L.map('rec-map', { zoomControl:false, attributionControl:false });
  L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
    subdomains:'abcd',
    maxZoom:20
  }).addTo(recMap);
  const u = getUser();
  recMap.setView([u.lat||-23.55, u.lng||-46.63], u.lat ? 15 : 4);
  recPolyline = L.polyline([], { color:'#FF3B30', weight:5 }).addTo(recMap);
}

function startRun(){
  if(!navigator.geolocation){ alert('Este navegador não suporta GPS.'); return; }
  recRoute = []; recElapsed = 0; recKm = 0; recStartTime = Date.now();
  setRecChrome(true);
  setGpsState('searching', 'BUSCANDO');
  document.getElementById('rec-note').textContent = 'GPS ativo — mantenha o app aberto durante a corrida.';
  recPolyline.setLatLngs([]);

  timerInterval = setInterval(() => {
    recElapsed = (Date.now() - recStartTime) / 1000;
    document.getElementById('rec-timer').textContent = fmtHMS(recElapsed);
    document.getElementById('rec-pace').textContent = recKm>0.02 ? fmtPace(recElapsed/recKm) : '--:--';
    document.getElementById('rec-kcal').textContent = Math.round(recKm * 62);
  }, 1000);

  watchId = navigator.geolocation.watchPosition(pos => {
    const pt = [pos.coords.latitude, pos.coords.longitude];
    if(recRoute.length > 0){
      recKm += haversineKm(recRoute[recRoute.length-1], pt);
    }
    recRoute.push(pt);
    recPolyline.setLatLngs(recRoute);
    recMap.panTo(pt);
    document.getElementById('rec-km').textContent = recKm.toFixed(2);
    setGpsState('', 'GPS FIXED');
  }, err => {
    setGpsState('error', 'GPS ERRO');
    document.getElementById('rec-note').textContent = 'Não consegui acessar o GPS. Verifique a permissão de localização.';
  }, { enableHighAccuracy:true, maximumAge:1000 });
}

function stopRun(){
  navigator.geolocation.clearWatch(watchId);
  clearInterval(timerInterval);
  watchId = null;
  setRecChrome(false);
  setGpsState('searching', 'GPS');
  document.getElementById('rec-note').textContent = 'Corrida salva no seu histórico.';

  if(recKm > 0.01 || recElapsed > 10){
    const runs = getRuns();
    runs.push({ date: new Date().toISOString(), km: recKm, durationSec: Math.round(recElapsed), route: recRoute });
    setRuns(runs);
  }
  document.getElementById('rec-timer').textContent = '00:00:00';
  document.getElementById('rec-km').textContent = '0.00';
  document.getElementById('rec-pace').textContent = '--:--';
  document.getElementById('rec-kcal').textContent = '0';
  showView('home');
  renderHome();
}

document.getElementById('rec-toggle').addEventListener('click', () => {
  if(watchId === null) startRun(); else stopRun();
});

document.getElementById('rec-back').addEventListener('click', () => {
  if(watchId !== null) return;
  showView('home');
});

initRecMap();
