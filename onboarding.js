document.getElementById('ob-submit').addEventListener('click', () => {
  const name = document.getElementById('ob-name').value.trim();
  const city = document.getElementById('ob-city').value.trim();
  if(!name){ alert('Digite seu nome pra continuar.'); return; }
  setUser({ name, city, lat:null, lng:null });
  if(navigator.geolocation){
    navigator.geolocation.getCurrentPosition(pos => {
      const u = getUser();
      u.lat = pos.coords.latitude; u.lng = pos.coords.longitude;
      setUser(u);
      bootApp();
    }, () => bootApp(), { timeout: 6000 });
  } else {
    bootApp();
  }
});
