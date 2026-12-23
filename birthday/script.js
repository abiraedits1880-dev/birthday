const intro = document.getElementById('intro');
const birthday = document.getElementById('birthday');
const startBtn = document.getElementById('start-btn');
const countBox = document.getElementById('count-number');
const cakeModal = document.getElementById('cake-modal');
const cakeArt = document.getElementById('cake-art');
const cakeNote = document.getElementById('cake-note');
const popper = document.getElementById('popper');
let cakeTimer;
let muted = false;

function playBirthdayTune() {
  if (muted) return;
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return;
  const ctx = new AC();
  const notes = [[392,.28],[392,.28],[440,.55],[392,.55],[523,.55],[494,.85],
    [392,.28],[392,.28],[440,.55],[392,.55],[587,.55],[523,.85]];
  let t = ctx.currentTime + .08;
  notes.forEach(([hz,d]) => {
    const osc=ctx.createOscillator(), gain=ctx.createGain();
    osc.type='sine'; osc.frequency.value=hz;
    gain.gain.setValueAtTime(.0001,t);
    gain.gain.exponentialRampToValueAtTime(.09,t+.025);
    gain.gain.exponentialRampToValueAtTime(.0001,t+d*.85);
    osc.connect(gain); gain.connect(ctx.destination);
    osc.start(t); osc.stop(t+d); t+=d;
  });
  setTimeout(()=>ctx.close(),10000);
}

startBtn.addEventListener('click', () => {
  startBtn.disabled = true;
  let n=1;
  countBox.textContent='1';
  const timer=setInterval(()=>{
    n++;
    if(n<=3){countBox.textContent=String(n);}
    else{
      clearInterval(timer);
      countBox.textContent='HAPPY BIRTHDAY!';
      playBirthdayTune();
      setTimeout(()=>{
        intro.hidden=true;
        birthday.hidden=false;
        document.body.classList.add('birthday-active');
      },850);
    }
  },750);
});

document.getElementById('sound-btn').addEventListener('click', e=>{
  muted=!muted;
  e.currentTarget.textContent=muted?'♫̸':'♫';
  e.currentTarget.setAttribute('aria-label', muted?'Sound muted':'Sound on');
});

function openCake(){
  cakeModal.hidden=false;
  cakeArt.classList.remove('candles-out');
  cakeNote.textContent='Ab jaldi se ek wish maango…';
  popper.hidden=true;
  clearTimeout(cakeTimer);
  cakeTimer=setTimeout(()=>{
    cakeArt.classList.add('candles-out');
    cakeNote.textContent='Phuuuu! Candles bujh gayin! 🎉';
    popper.hidden=false;
  },5000);
}
function closeCake(){
  cakeModal.hidden=true;
  clearTimeout(cakeTimer);
}
document.getElementById('wish-btn').addEventListener('click',openCake);
document.getElementById('close-cake').addEventListener('click',closeCake);
document.getElementById('back-btn').addEventListener('click',closeCake);
cakeModal.addEventListener('click',e=>{if(e.target===cakeModal)closeCake();});
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeCake();});

const floatLayer=document.querySelector('.float-layer');
for(let i=0;i<18;i++){
  const el=document.createElement('span');
  el.textContent=['♡','✦','♥'][i%3];
  el.style.left=((i*37+7)%96)+'%';
  el.style.animationDelay=(-(i%7)*1.8)+'s';
  el.style.fontSize=(12+(i%4)*7)+'px';
  el.style.setProperty('--dur',(9+(i%6)*2)+'s');
  floatLayer.appendChild(el);
}
