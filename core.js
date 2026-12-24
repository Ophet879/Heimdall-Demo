"use strict";
const core = (() => {
  const reduced=matchMedia("(prefers-reduced-motion: reduce)");
  let still=reduced.matches,energy=0,tint=[255,59,46];
  const canvas=document.querySelector("canvas");
  const ctx=canvas.getContext("2d",{alpha:true});
  const tau=Math.PI*2;
  let seed=501, px=0,py=0,mx=0,my=0,frame=0,last=0,time=0;
  function noise(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
  const sparks=Array.from({length:2500},()=>[noise()*tau,Math.acos(2*noise()-1),noise(),noise()]);
  const dust=Array.from({length:430},()=>[noise()*tau,165+noise()*100,noise(),noise()]);
  function ring(radius,start=0,end=tau,width=1,opacity=.5,color=tint){
    ctx.beginPath();ctx.arc(0,0,radius,start,end);ctx.lineWidth=width;ctx.strokeStyle="rgba("+color+","+opacity+")";ctx.stroke();
  }
  function halo(size,stops){
    const g=ctx.createRadialGradient(0,0,0,0,0,size);
    for(const [offset,alpha,shade] of stops)g.addColorStop(offset,"rgba("+(shade||tint)+","+alpha+")");
    ctx.fillStyle=g;ctx.fillRect(-size,-size,size*2,size*2);
  }
  function draw(ms){
    const s=canvas.width/560,t=ms*.001,pulse=1+.016*Math.sin(1.34*t)+.068*energy;
    energy*=.9;mx+=(px-mx)*.112;my+=(py-my)*.112;
    const c="rgb("+tint+")", white=[255,252,238];
    ctx.setTransform(s,0,0,s,canvas.width*.5,canvas.height*.5);
    ctx.clearRect(-284,-284,568,568);
    ctx.globalCompositeOperation="source-over";
    ctx.globalAlpha=1;
    halo(276,[[0,.047],[.5,.086],[.72,.035],[1,0]]);
    ring(239,0,tau,.65,.16);
    ring(225,0,tau,.65,.07);
    for(let i=0;i<144;i++){
      const a=i/144*tau,m=i%12===0;
      const r=m?230:235;
      ctx.strokeStyle="rgba("+tint+","+(m?.8:.32)+")";
      ctx.lineWidth=m?1.45:.72;
      ctx.beginPath();ctx.moveTo(r*Math.cos(a),r*Math.sin(a));ctx.lineTo(239*Math.cos(a),239*Math.sin(a));ctx.stroke();
    }
    for(let i=0;i<4;i++){
      let a=i*tau/4+.21+t*.045;
      ring(244,a,a+.23,1,.6);
      a=i*tau/4;
      ring(213,a-.083,a+.083,1,.38);
      ctx.fillStyle=c;ctx.fillRect(239*Math.cos(a)-1.5,239*Math.sin(a)-1.5,3,3);
    }
    ctx.save();
    ctx.translate(4*mx,4*my);ctx.scale(pulse,pulse);
    ctx.globalCompositeOperation="lighter";
    halo(221,[[0,.045],[.4,.02],[.73,.08],[.84,.22],[.94,.04],[1,0]]);
    ctx.fillStyle=c;
    for(const [a,r,k,v] of dust){
      let angle=a+t*(k-.5)*.084;
      ctx.globalAlpha=v*(.4+.27*Math.sin(a*50+t*2));
      ctx.fillRect(Math.cos(angle)*r,Math.sin(angle)*r,k*1.6+.32,k*1.6+.32);
    }
    // A rotating volume with polar folds, a recessed pupil and an uneven rim.
    ctx.save();
    ctx.rotate(.26+.12*Math.sin(.28*t)+.16*mx);
    for(let j=0;j<57;j++){
      const v=j/56, z=(v-.5)*2, rr=Math.sqrt(1-z*z),p=t*.43+v*5;
      ctx.beginPath();
      for(let i=0;i<=224;i++){
        const a=tau*i/224;
        const w=Math.sin(a*4+p+z*2)*8+Math.cos(a*7-t*.85+z)*4+Math.sin(a*11+t+z*6)*2.8;
        const r=(185+w)*rr;
        const x=Math.cos(a)*r;
        const y=Math.sin(a)*r*(.73+.04*Math.cos(.3*t))+z*123+w*rr*.48;
        if(!i)ctx.moveTo(x,y);else ctx.lineTo(x,y);
      }
      ctx.closePath();ctx.lineWidth=j%9===1?1.04:.56;
      ctx.globalAlpha=j%9===1?.4:.145;
      ctx.strokeStyle=c;ctx.stroke();
    }
    for(const [a,b,k,v] of sparks){
      const theta=a+t*.13+Math.sin(b*4+t*.6)*.22,lat=b+.022*Math.sin(a*7+t);
      const r=183+(k-.52)*13+6*Math.sin(theta*4+b*2+t*.56);
      const x=r*Math.cos(theta)*Math.sin(lat),y=r*Math.cos(lat),z=r*Math.sin(theta)*Math.sin(lat);
      const size=.47+v*1.38;
      ctx.globalAlpha=(.28+.46*v)*(.74+.22*Math.sin(t*1.83+a*133));
      ctx.fillRect(x,.777*y+.629*z,size,size);
    }
    ctx.restore();
    for(let j=0;j<16;j++){
      const v=j/16;
      ctx.beginPath();
      for(let i=0;i<=240;i++){
        const a=tau*i/240;
        const r=179+9*Math.sin(a*3+v*2+t*.49)+4*Math.cos(a*8-t+v*2)+8*v+Math.sin(a*15+t+v*4)*2;
        const x=r*Math.cos(a),y=r*Math.sin(a);
        if(i)ctx.lineTo(x,y);else ctx.moveTo(x,y);
      }
      ctx.strokeStyle=c;ctx.lineWidth=.67;ctx.globalAlpha=.26;ctx.stroke();
    }
    ctx.globalAlpha=1;ctx.globalCompositeOperation="source-over";
    ctx.translate(21*mx,21*my);
    const black=[4,3,5];
    halo(163,[[0,1,black],[.4,.95,black],[.7,.64,black],[1,0,black]]);
    ctx.globalCompositeOperation="lighter";
    if(energy>.018){
      const phase=1-energy;
      for(let k=0;k<60;k++){
        const a=tau*k/60+phase*.23;
        const start=10+phase*(125+65*(.5+.5*Math.cos(k*19)));
        const length=4+32*(.5+.5*Math.sin(k*157));
        ctx.beginPath();
        ctx.moveTo(Math.cos(a)*start,Math.sin(a)*start);
        ctx.lineTo(Math.cos(a)*(start+length),Math.sin(a)*(start+length));
        ctx.strokeStyle="rgba("+tint+","+(Math.min(.88,energy*1.38))+")";
        ctx.lineWidth=k%4===0?1.6:.75;
        ctx.stroke();
      }
      ring(55+phase*142,0,tau,1.3,energy*.9);
    }
    const blink=1+.05*Math.sin(t*1.7)+.15*energy;
    ctx.scale(blink,blink);
    for(let j=0;j<20;j++){
      const a=j*2.52+t*(j%2?.13:-.09);
      ring(69+j*3.1,a,a+.14+(j%4)*.5,j%3===0?.97:.56,.15+.15*(j%3));
    }
    halo(108,[[0,.8],[.25,.25],[.5,.12],[1,0]]);
    for(let j=0;j<10;j++){
      const a=j*tau/10+t*.1;
      ring(56,a+.052,a+.54,1.05,.75);
      ring(51,a+.02,a+.57,.55,.42);
    }
    ring(42,0,tau,1.28,.8);ring(35,0,tau,.75,.9);
    const streak=ctx.createLinearGradient(-201,0,201,0);
    for(const [v,a] of [[0,0],[.35,.17],[.5,.94],[.65,.17],[1,0]])streak.addColorStop(v,"rgba("+tint+","+a+")");
    ctx.fillStyle=streak;ctx.fillRect(-201,-.64,402,1.28);
    halo(61,[[0,1,white],[.12,1,white],[.2,.96],[.41,.63],[.72,.13],[1,0]]);
    halo(39,[[0,1,white],[.17,.92,white],[.33,.68],[1,0]]);
    ctx.restore();
  }
  // Use the untransformed size so the particle field stays sharp in transit.
  function resize(){
    if(!ctx)return;
    const pixels=Math.max(300,Math.min(1440,Math.round(canvas.clientWidth*Math.min(2,devicePixelRatio))));
    if(canvas.width!==pixels)canvas.width=canvas.height=pixels;
    draw(time);
  }
  function tick(ms){
    frame=0;
    if(document.hidden || still || !ctx)return;
    if(ms-last>=1000/30 - 1){
      time+=Math.min(65,ms-last);
      last=ms;
      draw(time);
    }
    frame=requestAnimationFrame(tick);
  }
  function motion(freeze){
    still=freeze;
    document.body.classList.toggle("still",still);
    if(frame)cancelAnimationFrame(frame);
    frame=0;
    if(still)energy=mx=my=px=py=0;
    resize();
    if(!document.hidden&&!still&&ctx)frame=requestAnimationFrame(tick);
  }
  function color(value=10){
    const stops=[[0,[255,47,42]],[15,[255,68,54]],[39,[255,160,52]],[55,[255,211,74]],[71,[57,226,189]],[100,[60,153,255]]];
    const i=stops.findIndex(([v])=>v>=value);
    if(i<=0)tint=stops[0][1];
    else{
      const [to,b]=stops[i],[from,a]=stops[i-1];
      tint=a.map((v,k)=>Math.round(v+(b[k]-v)*(value-from)/(to-from)));
    }
    document.documentElement.style.setProperty("--hot",tint.join(" "));
    if(still&&ctx)draw(time);
  }
  const target=document.getElementById("touch");
  target.addEventListener("pointermove",e=>{
    if(still)return;
    const b=canvas.getBoundingClientRect();
    px=((e.clientX-b.left)/b.width-.5)*2.6;
    py=((e.clientY-b.top)/b.height-.5)*2.6;
  });
  target.addEventListener("pointerleave",()=>{px=py=0});
  document.addEventListener("visibilitychange",()=>motion(still));
  motion(still);
  return {color,resize,motion,reduced,get still(){return still},react(){if(!still)energy=1}};
})();
