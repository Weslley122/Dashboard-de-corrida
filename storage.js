const LS_USER = 'corridapp_user';
const LS_RUNS = 'corridapp_runs';

function getUser(){ try{ return JSON.parse(localStorage.getItem(LS_USER)); }catch(e){ return null; } }
function setUser(u){ localStorage.setItem(LS_USER, JSON.stringify(u)); }
function getRuns(){ try{ return JSON.parse(localStorage.getItem(LS_RUNS)) || []; }catch(e){ return []; } }
function setRuns(r){ localStorage.setItem(LS_RUNS, JSON.stringify(r)); }
