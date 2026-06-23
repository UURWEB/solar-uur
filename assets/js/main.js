const clockEl = document.getElementById('cityClock');
function updateClock(){
  if(!clockEl) return;
  const now = new Date();
  const civic = new Date(now);
  civic.setFullYear(now.getFullYear()-100);
  const opts = {timeZone:'America/Chicago', weekday:'short', year:'numeric', month:'short', day:'2-digit', hour:'numeric', minute:'2-digit', second:'2-digit'};
  clockEl.textContent = 'Centralia Civic Time: ' + new Intl.DateTimeFormat('en-US', opts).format(civic);
}
updateClock();
setInterval(updateClock, 1000);
