// Before first paint: saved light/dark choice (else the browser's setting), and a background for the upcoming prayer (refined once prayer times load).
document.documentElement.dataset.tab='home'; // phones: which bottom tab is open
try{let t=localStorage.getItem('qadaa-theme');if(t!=='light'&&t!=='dark')t=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';document.documentElement.dataset.theme=t;
  const h=new Date().getHours()+new Date().getMinutes()/60;document.documentElement.dataset.period=h<4.5||h>=19?'isha':h<12?'fajr':h<15.3?'dhuhr':h<17.5?'asr':'maghrib'}catch(e){}
