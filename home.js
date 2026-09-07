let lrMap = null;

function renderHome(){
  const u = getUser();
  document.getElementById('home-avatar').textContent = (u.name||'?').slice(0,2).toUpperCase();
  document.getElementById('home-name').textContent = u.name;

  const runs = getRuns();
  if(runs.length === 0){
    document.getElementById('lr-title').textContent = 'Nenhuma corrida ainda';
    document.getElementById('lr-km').textContent = '—';
    document.getElementById('lr-time').textContent = '—';
    document.getElementById('lr-pace').textContent = '—';
  } else {
    const last = runs[runs.length - 1];
    document.getElementById('lr-title').textContent = new Date(last.date).toLocaleDateString('pt-BR', { day:'2-digit', month:'long', hour:'2-digit', minute:'2-digit' });
    document.getElementById('lr-km').textContent = last.km.toFixed(2);
    document.getElementById('lr-time').textContent = fmtDuration(last.durationSec);
    document.getElementById('lr-pace').textContent = last.km > 0 ? fmtPace(last.durationSec / last.km) : '--:--';

    if(!lrMap){
      lrMap = L.map('lr-map', { zoomControl:false, attributionControl:false, dragging:false, scrollWheelZoom:false, doubleClickZoom:false, tap:false });
      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png').addTo(lrMap);
    }
    if(last.route && last.route.length > 1){
      const poly = L.polyline(last.route, { color:'#C7F14A', weight:4 }).addTo(lrMap);
      lrMap.fitBounds(poly.getBounds(), { padding:[16,16] });
    } else if(u.lat){
      lrMap.setView([u.lat, u.lng], 14);
    }
  }

  renderHistoryList('history-list', 'history-empty', 4);
  renderReminder();
}

function renderHistoryList(listId, emptyId, limit){
  const runs = getRuns().slice().reverse();
  const list = document.getElementById(listId);
  const empty = document.getElementById(emptyId);
  const shown = limit ? runs.slice(0, limit) : runs;
  if(shown.length === 0){ list.innerHTML=''; if(empty) empty.style.display='block'; return; }
  if(empty) empty.style.display = 'none';
  list.innerHTML = shown.map(r => {
    const d = new Date(r.date);
    const dd = d.toLocaleDateString('pt-BR',{day:'2-digit',month:'short'}).replace('.','');
    return `
    <div class="hist-row">
      <div class="badge">${dd}</div>
      <div class="mid">
        <p class="t1">${r.km.toFixed(2)} km</p>
        <p class="t2">${fmtDuration(r.durationSec)}</p>
      </div>
      <div class="pace">${r.km>0 ? fmtPace(r.durationSec/r.km) : '--:--'}<br><span style="color:#7C8683; font-size:10px;">/km</span></div>
    </div>`;
  }).join('');
}

function renderHistoryFull(){ renderHistoryList('history-list-full', 'history-empty-full', null); }
