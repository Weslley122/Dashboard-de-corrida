let fullMap = null;

function renderFullMap(){
  const u = getUser();
  const runs = getRuns();
  if(!fullMap){
    fullMap = L.map('full-map');
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', { attribution:'© OpenStreetMap' }).addTo(fullMap);
  }
  fullMap.eachLayer(l => { if(l instanceof L.Polyline) fullMap.removeLayer(l); });

  const legend = document.getElementById('map-legend');
  if(runs.length === 0){
    legend.textContent = 'Nenhuma rota registrada ainda. Suas corridas vão desenhar o mapa da sua cidade aqui.';
    fullMap.setView([u.lat||-23.55, u.lng||-46.63], u.lat ? 13 : 4);
    setTimeout(()=>fullMap.invalidateSize(), 80);
    return;
  }
  let allPts = [];
  runs.forEach((r,i) => {
    if(r.route && r.route.length>1){
      L.polyline(r.route, { color:'#C7F14A', weight:3, opacity:0.75 }).addTo(fullMap);
      allPts = allPts.concat(r.route);
    }
  });
  const totalKm = runs.reduce((s,r)=>s+r.km,0);
  legend.innerHTML = `<strong style="color:#F2F1EA;">${runs.length} corrida${runs.length>1?'s':''}</strong> · ${totalKm.toFixed(1)} km explorados em ${u.city||'sua cidade'}`;
  if(allPts.length){
    fullMap.fitBounds(L.polyline(allPts).getBounds(), { padding:[24,24] });
  }
  setTimeout(()=>fullMap.invalidateSize(), 80);
}
