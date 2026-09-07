function daysSince(dateStr){
  const d1 = new Date(dateStr), d2 = new Date();
  return Math.floor((d2 - d1) / 86400000);
}

function fmtDuration(sec){
  const h = Math.floor(sec/3600), m = Math.floor((sec%3600)/60), s = Math.floor(sec%60);
  if(h>0) return `${h}:${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}`;
  return `${m}:${String(s).padStart(2,'0')}`;
}

function fmtPace(secPerKm){
  if(!isFinite(secPerKm) || secPerKm<=0) return '--:--';
  const m = Math.floor(secPerKm/60), s = Math.round(secPerKm%60).toString().padStart(2,'0');
  return `${m}:${s}`;
}

function haversineKm(a, b){
  const R = 6371;
  const dLat = (b[0]-a[0]) * Math.PI/180;
  const dLng = (b[1]-a[1]) * Math.PI/180;
  const la1 = a[0]*Math.PI/180, la2 = b[0]*Math.PI/180;
  const h = Math.sin(dLat/2)**2 + Math.cos(la1)*Math.cos(la2)*Math.sin(dLng/2)**2;
  return R * 2 * Math.atan2(Math.sqrt(h), Math.sqrt(1-h));
}
