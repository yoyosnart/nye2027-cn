(()=>{
 const sky=$("lasers"), bg=sky.getContext("2d");
 const led=$("led"), screen=led.getContext("2d");
 const reduce=matchMedia("(prefers-reduced-motion:reduce)");
 let enabled=storage.get("light")!=="off"&&!reduce.matches, frame=0, last=0;
 const tau=2*Math.PI;
 const rand=n=>Math.abs(Math.sin(n*267.11+3)*15903.67)%1;
 function backdrop(t){
  const w=sky.width,h=sky.height;
  bg.clearRect(0,0,w,h);
  if(!enabled)return;
  bg.globalCompositeOperation="lighter";
  for(let i=0;i<48;i++){
   bg.globalAlpha=.09+.14*rand(i);
   bg.fillStyle=colors[i%6];
   bg.beginPath();bg.ellipse(((rand(i)+t*.009)%1)*w,rand(i+123)*h,5+rand(i+92)*12,3+rand(i+18)*6,0,0,tau);bg.fill();
  }
  for(let j=0;j<3;j++){
   const x=w*[.04,.5,.96][j];
   for(let i=0;i<7;i++){
    const x2=x+h*(Math.sin(t*.31+j*2)*.59+(i-3)*.18);
    const grad=bg.createLinearGradient(x,0,x2,h);
    grad.addColorStop(0,colors[(j*2+i)%6]);grad.addColorStop(1,"#0000");
    bg.strokeStyle=grad;
    bg.beginPath();bg.moveTo(x,-2);bg.lineTo(x2,h);
    for(const [alpha,thickness] of [[.05,17],[.12,5],[.54,1.3]]){
     bg.globalAlpha=alpha;bg.lineWidth=thickness;bg.stroke();
    }
   }
  }
  if(Date.now()>=midnight&&Date.now()<midnight+3600000){
   bg.globalAlpha=.8;
   for(let i=0;i<90;i++){
    bg.fillStyle=colors[i%6];
    bg.fillRect((rand(i)+.02*Math.sin(i+t))*w,((rand(i*3)+t*(.05+.07*rand(i)))%1)*h,8,4);
   }
  }
 }
 function stage(t){
  if(playing)return;
  const compact=led.clientHeight<160;
  const W=led.width,H=led.height,c=current.color;
  const cx=W/2,cy=compact?H*.39:H*.356,r=compact?H*.29:H*.178;
  const dot=(x,y,color,a=1,size=.414)=>{
   screen.fillStyle=color;screen.globalAlpha=a;screen.beginPath();
   screen.arc(x,y,size,0,tau);screen.fill();
  };
  screen.setTransform(1,0,0,1,0,0);
  screen.globalAlpha=1;screen.fillStyle="#040207";screen.fillRect(0,0,W,H);
  const pitch=compact?Math.max(5,W/114):W/119;
  screen.scale(pitch,pitch);
  const nx=Math.ceil(W/pitch),ny=Math.ceil(H/pitch);
  const X=cx/pitch,Y=cy/pitch,R=r/pitch;
  const hand=[];
  for(let i=0;i<nx/6+1;i++)hand.push(ny-8-Math.round(Math.sin(i*2+t*3)*1.4+rand(i)*4));
  for(let x=0;x<nx;x++){
   const k=Math.floor(x/4);
   const amp=ny*(.12+.28*Math.abs(Math.cos(k*.78+t*1.48)*Math.sin(k*2.71+t*.79)));
   for(let y=0;y<ny;y++){
    const dx=x+.5-X,dy=y+.5-Y,d=Math.hypot(dx,dy),z=d/R;
    if(z<=1){
     const side=Math.sqrt(1-z*z);
     const col=Math.floor(Math.atan2(dx/R,side)*5+t*1.2);
     const row=Math.floor(Math.asin(dy/R)*5);
     const lum=rand(110*col+row)+.33*Math.cos(t+col*.63);
     const spec=Math.max(0,1-Math.hypot(dx/R+.37,dy/R+.42)*2.3);
     const hue=z>.92||spec>.22||lum>.7?"#fff":lum>.46?"#e1cdfd":lum>.18?c:"#655080";
     dot(x+.5,y+.5,hue,1,.455);continue;
    }
    const beam=(Math.atan2(dy,dx)+Math.PI+t*.12)*10/Math.PI;
    const ray=Math.floor(beam), edge=beam-ray;
    const light=edge<.5?.1+.35*Math.sin(edge*Math.PI*2):.009;
    const hue=ray%2===0?c:colors[(ray+current.num)%6];
    if(!compact){
     const v=x%6,top=hand[Math.floor(x/6)];
     if((v>=1&&v<=4&&y>=top)||(y>=top+4)||(v===0&&y>=top-5&&k%3===0)||(v===5&&y>=top-6&&k%3===2))continue;
    }
    const height=ny-5-y;
    if(x%4!==3&&height>=0&&height<amp&&height%3!==2){
     dot(x+.5,y+.5,height>amp-3?"#fff":c,1,.445);
    }else dot(x+.5,y+.5,hue,.035+light*(.66+rand(ray)*.66)+Math.max(0,1.36-z)*.38);
   }
  }
  for(let j=0;j<10;j++){
   const x=rand(j+1)*nx,y=rand(j+66)*ny*.56;
   const a=Math.max(0,Math.sin(1.7*t+j*4))**8;
   if(a>.1)for(let p=-2;p<=2;p++){
    dot(x+p,y,"white",a*(1-Math.abs(p)/3),.32);dot(x,y+p,"white",a*(1-Math.abs(p)/3),.32);
   }
  }
 }
 function resize(){
  sky.width=innerWidth;sky.height=innerHeight;
  if(!playing){
   const ratio=Math.min(devicePixelRatio,2);
   led.width=Math.max(1,Math.round(led.clientWidth*ratio));led.height=Math.max(1,Math.round(led.clientHeight*ratio));
  }
  stage(2);backdrop(2);
 }
 function loop(ts){
  if(ts-last>50){
   backdrop(ts/1000);stage(ts/1000);last=ts;
  }
  frame=requestAnimationFrame(loop);
 }
 function update(){
  cancelAnimationFrame(frame);
  $("light").textContent=enabled?"關燈光":"開燈光";
  $("light").setAttribute("aria-pressed",enabled);
  document.body.classList.toggle("motion",enabled);
  resize();if(enabled&&!reduce.matches)frame=requestAnimationFrame(loop);
 }
 $("light").onclick=()=>{enabled=!enabled;storage.put("light",enabled?"on":"off");update()};
 window.redrawLights=resize;
 addEventListener("resize",resize);reduce.addEventListener("change",update);update();

 // Optional metronome, with one short percussive tick per half second.
 let ctx, timer;
 function tickSound(){
  const pulse=ctx.createOscillator(),gain=ctx.createGain(),start=ctx.currentTime;
  pulse.frequency.setValueAtTime(185,start);pulse.frequency.exponentialRampToValueAtTime(52,start+.09);
  gain.gain.setValueAtTime(.24,start);gain.gain.exponentialRampToValueAtTime(.0001,start+.15);
  pulse.connect(gain).connect(ctx.destination);pulse.start();pulse.stop(start+.16);
 }
 $("beat").onclick=()=>{
  if(timer){clearInterval(timer);timer=null;ctx.suspend()}
  else{
   try{ctx??=new AudioContext();ctx.resume();tickSound();timer=setInterval(tickSound,500)}
   catch{$("beat").textContent="無法播放";return}
  }
  $("beat").textContent=timer?"停節拍":"放節拍";
  $("beat").setAttribute("aria-pressed",!!timer);
 };
})();
