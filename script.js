const world = document.getElementById("world");
const begin = document.getElementById("begin");
const replay = document.getElementById("replay");
const musicToggle = document.getElementById("musicToggle");
const musicLabel = document.getElementById("musicLabel");
const spotifyWrap = document.getElementById("spotifyWrap");
let sequenceTimers = [];

function clearSequence(){ sequenceTimers.forEach(clearTimeout); sequenceTimers=[]; }
function later(fn, ms){ sequenceTimers.push(setTimeout(fn, ms)); }

function startStory(){
  clearSequence();
  world.classList.remove("gifting","reveal-letter");
  world.classList.add("started");
  document.getElementById("sceneCaption").textContent = "Some things are better when they're shared.";
  window.scrollTo({top:0,behavior:"smooth"});
  later(()=>world.classList.add("gifting"), 1400);
  later(()=>{ document.getElementById("sceneCaption").textContent = "There. Now you don't have to be cold. ♡"; }, 4700);
  later(()=>{ world.classList.add("reveal-letter"); document.getElementById("letter").scrollIntoView({behavior:"smooth",block:"start"}); }, 6500);
}
begin.addEventListener("click", startStory);
replay.addEventListener("click", startStory);

musicToggle.addEventListener("click",()=>{
  const open = !spotifyWrap.classList.contains("visible");
  spotifyWrap.classList.toggle("visible",open);
  spotifyWrap.setAttribute("aria-hidden",String(!open));
  musicLabel.textContent = open ? "Hide music player" : "Play Heather";
});

// A light, layered snowfall canvas. It resizes cleanly on phones and desktops.
const canvas = document.getElementById("snow");
const ctx = canvas.getContext("2d");
let flakes=[];
let width=0,height=0,dpr=1;
function resize(){
  dpr=Math.min(window.devicePixelRatio||1,2);
  width=window.innerWidth;height=window.innerHeight;
  canvas.width=width*dpr;canvas.height=height*dpr;
  canvas.style.width=width+"px";canvas.style.height=height+"px";
  ctx.setTransform(dpr,0,0,dpr,0,0);
  const count=Math.min(170,Math.floor(width/5));
  flakes=Array.from({length:count},()=>({
    x:Math.random()*width,y:Math.random()*height,
    r:Math.random()*2.1+.35,s:Math.random()*.65+.2,
    drift:(Math.random()-.5)*.45,alpha:Math.random()*.55+.2
  }));
}
function snowfall(){
  ctx.clearRect(0,0,width,height);
  for(const f of flakes){
    ctx.beginPath();ctx.arc(f.x,f.y,f.r,0,Math.PI*2);
    ctx.fillStyle=`rgba(245,246,250,${f.alpha})`;ctx.fill();
    f.y+=f.s;f.x+=f.drift+Math.sin(f.y*.008)*.18;
    if(f.y>height+5){f.y=-5;f.x=Math.random()*width;}
    if(f.x>width+5)f.x=-5;if(f.x<-5)f.x=width+5;
  }
  requestAnimationFrame(snowfall);
}
window.addEventListener("resize",resize,{passive:true});
resize();snowfall();
