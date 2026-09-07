const MOTIVATIONS = [
  "Bora colocar o tênis? Cada km conta.",
  "Sua cidade tá esperando mais um trajeto seu no mapa.",
  "Nem precisa ser longa hoje — só sair já é vitória.",
  "Seu eu de amanhã vai agradecer pela corrida de hoje.",
  "Consistência bate intensidade. Que tal só 20 minutos?"
];

function renderReminder(){
  const runs = getRuns();
  const banner = document.getElementById('reminder-banner');
  const text = document.getElementById('reminder-text');
  const actions = document.getElementById('reminder-actions');
  const msg = MOTIVATIONS[Math.floor(Math.random()*MOTIVATIONS.length)];

  if(runs.length === 0){
    banner.style.display = 'block';
    text.innerHTML = `Você ainda não registrou nenhuma corrida. <strong>${msg}</strong>`;
    actions.innerHTML = '';
    return;
  }
  const last = runs[runs.length - 1];
  const d = daysSince(last.date);
  if(d >= 1){
    banner.style.display = 'block';
    text.innerHTML = `Faz <strong>${d} dia${d>1?'s':''}</strong> desde sua última corrida. ${msg}`;
    if(Notification && Notification.permission === 'default'){
      actions.innerHTML = `<button class="primary" id="btn-enable-notif">Ativar lembretes</button><button id="btn-dismiss">Agora não</button>`;
      document.getElementById('btn-enable-notif').onclick = () => {
        Notification.requestPermission().then(p => {
          if(p === 'granted') new Notification('Lembretes ativados', { body: 'Vamos te lembrar por aqui quando fizer tempo que você não corre.' });
          renderReminder();
        });
      };
      document.getElementById('btn-dismiss').onclick = () => { banner.style.display = 'none'; };
    } else if(Notification && Notification.permission === 'granted'){
      actions.innerHTML = `<button id="btn-dismiss2">Ok, entendi</button>`;
      document.getElementById('btn-dismiss2').onclick = () => { banner.style.display = 'none'; };
      new Notification('Hora de correr?', { body: msg });
    } else {
      actions.innerHTML = '';
    }
  } else {
    banner.style.display = 'none';
  }
}
