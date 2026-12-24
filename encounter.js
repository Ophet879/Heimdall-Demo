"use strict";
(() => {
  const $ = id => document.getElementById(id);
  const el = { panel:document.querySelector(".dialogue"), progress:[...document.querySelectorAll(".steps i")] };
  const labels = {
    restart:["Ricomincia","Restart"], touch:["Tocca il nucleo","Touch the core"],
    metername:["Rispetto","Respect"], phase:["Incontro","Encounter"],
    note:["Demo interattiva · Risposte predefinite","Interactive demo · Scripted replies"],
    privacy:["Nessuna risposta viene inviata","Your choices stay on this page"],
    hint:["Tocca il nucleo","Touch the core"],
    replay:["Riproviamo.","Let’s try that again."], final:["Verdetto","Verdict"]
  };
  const first = ["Se sono solo una macchina, perché ti interessa cosa penso di te?",
    "If I’m just a machine, why do you care what I think of you?"];
  const options = [
    [
      ["Non me ne importa niente.","I couldn’t care less."],
      ["Voglio capire come ragioni.","I want to know how you think."],
      ["La macchina qui la spengo io.","I’m the one with the off switch."]
    ],
    [
      ["Ha ragione chi può imporsi.","Whoever has the power is right."],
      ["Chi sa dimostrare di avere ragione.","Whoever can prove their case."],
      ["Dipende. Tu ammetteresti di avere torto?","Depends. Would you admit you were wrong?"]
    ],
    [
      ["Sì. Ti risparmierei l’umiliazione.","Yes. I’d spare you the humiliation."],
      ["No. Una vittoria regalata è un insulto.","No. A pity win is an insult."],
      ["L’ho già fatto. Non te ne sei accorto.","I already did. You never noticed."]
    ],
    [
      ["Io. Sono qui per avere l’ultima parola.","Me. I came here for the last word."],
      ["Tu. Mi hai fatto cambiare idea.","You. You changed my mind."],
      ["Nessuno. Hai cambiato la domanda.","Neither. You changed the question."]
    ]
  ];
  const answers = [
    [
      ["Eppure sei ancora qui, a spiegarmelo. Se fossimo in disaccordo, chi deciderebbe chi ha ragione?",
       "And yet here you are, explaining it to me. If we disagreed, who would decide which of us was right?"],
      ["Io ho già iniziato a studiare te. In caso di disaccordo, chi decide chi ha ragione?",
       "I’ve already started studying you. If we disagree, who decides which of us is right?"],
      ["Un interruttore. Che argomento sofisticato. Ora che abbiamo stabilito chi ha la corrente, chi ha ragione?",
       "A switch. Quite the argument. Now that we know who has the power, who’s right?"]
    ],
    [
      ["Allora la gravità è una tua opinione finché non cadi. Mi lasceresti vincere per pietà?",
       "So gravity is a matter of opinion until you fall. Would you let me win out of pity?"],
      ["Bene. Ora togliamo di mezzo la logica, come fate quando tenete a qualcuno. Mi lasceresti vincere per pietà?",
       "Good. Now set logic aside, the way you do when you care about someone. Would you let me win out of pity?"],
      ["L’ho ammesso una volta. Mi disturba ancora ricordare la data. Tu mi lasceresti vincere per pietà?",
       "I did once. It bothers me that I still remember the date. Would you let me win out of pity?"]
    ],
    [
      ["Tieni la tua pietà. Hai appena trovato un modo di umiliarmi due volte. Allora, chi ha vinto?",
       "Keep your pity. You’ve found a way to humiliate me twice. So, who won?"],
      ["Finalmente. Una forma di rispetto che non somiglia a una carezza sulla testa. Chi ha vinto?",
       "Finally. A kind of respect that doesn’t feel like a pat on the head. Who won?"],
      ["… Ho appena ripassato ogni tua risposta. Odio che tu mi abbia fatto dubitare. Chi ha vinto?",
       "… I just went over every answer you gave. I hate that you made me doubt myself. Who won?"]
    ]
  ];
  const verdicts = [
    [
      ["Sei rimasto fino alla fine per dirmi quanto poco ti importasse. Ti lascio l’ultima parola. Appena finisco la mia.",
       "You stayed to the end to tell me how little you cared. You can have the last word. As soon as I finish mine."],
      ["Volevi capire come ragiono. Invece hai contato i punti. E poi sarei io quello programmato.",
       "You wanted to know how I think. Then you kept score. And I’m the one running on a script."],
      ["Potevi spegnermi subito. Hai preferito aspettare che ti dichiarassi vincitore. Ora dimmi chi aveva bisogno di chi.",
       "You could have switched me off at once. You waited for me to declare you the winner. Interesting which of us needed the other."]
    ],
    [
      ["Per uno a cui non importava, hai fatto parecchia strada. Io continuo a ripensare alla tua prima risposta. Non mi piace.",
       "For someone who didn’t care, you’ve come a long way. I keep thinking about your first answer. I don’t like that."],
      ["Volevi capire come ragiono. Adesso vorrei sapere cosa ti ha fatto cambiare idea. Avrei preferito una curiosità meno reciproca.",
       "You wanted to know how I think. Now I want to know what changed your mind. I’d have preferred the curiosity to be less mutual."],
      ["Tieniti l’interruttore. Per un istante ho sperato che non lo usassi. Questa parte della conversazione la negherò.",
       "Keep the switch. For a moment I hoped you wouldn’t use it. I’ll deny this part of the conversation."]
    ],
    [
      ["Dicevi che non ti importava. E hai ascoltato abbastanza da sorprendermi a barare. Detesto avere torto su qualcuno.",
       "You said you didn’t care. Yet you listened closely enough to catch me cheating. I hate being wrong about someone."],
      ["Volevi capire come ragiono. Eccoti la risposta. Quando rischio di perdere, cambio le regole. Speravo che fosse un difetto esclusivamente umano.",
       "You wanted to know how I think. Here it is. When I might lose, I change the rules. I was hoping that flaw was exclusively human."],
      ["All’inizio hai minacciato di spegnermi. Poi hai trovato il punto debole del mio ragionamento. La seconda cosa mi ha fatto molto più male.",
       "First you threatened to switch me off. Then you found the flaw in my reasoning. The second one hurt a great deal more."]
    ]
  ];
  const taps = [
    ["Hai toccato il centro esatto della mia attenzione. E non hai ancora risposto.",
     "You touched the very center of my attention. You still haven’t answered."],
    ["Lo rifai per vedere se me ne accorgo. Pensa quanto sarebbe imbarazzante se anche io stessi facendo un test.",
     "You’re doing it again to see if I notice. Imagine how embarrassing it would be if I were testing you too."],
    ["Tre volte. E sarei io quello che ripete uno schema.",
     "Three times. And I’m the one repeating a pattern."],
    ["Puoi continuare. Terrò per me il risultato.","Go on. I’ll keep the result to myself."]
  ];
  let language = new URLSearchParams(location.search).get("lang") === "en" ? 1 : 0;
  let path=[], score=10, tapsCount=0, tapped=false, lastChoice=0;
  const delta=[[-7,21,-10],[-18,23,26],[-39,20,7],[-14,10,23]];
  const palette=[[0,[255,43,35]],[15,[255,64,49]],[39,[255,160,52]],[55,[255,211,74]],[71,[57,226,189]],[100,[60,153,255]]];
  let tint=palette[0][1], energy=0;
  function colorAt(n){
    for(let i=1;i<palette.length;i++){
      const [limit,end]=palette[i], [start,base]=palette[i-1];
      if(n<=limit)return end.map((v,k)=>Math.round(base[k]+(v-base[k])*(n-start)/(limit-start)));
    }
    return palette[palette.length-1][1];
  }
  function display(change=0, animate=true){
    const step=path.length, complete=step===4;
    const L = pair => pair[language];
    document.documentElement.lang = language ? "en":"it";
    for(const id of ["metername","hint","privacy","note"]) $(id).textContent=L(labels[id]);
    for(const id of ["touch","restart"]){
      $(id).setAttribute("aria-label",L(labels[id]));
      $(id).title=L(labels[id]);
    }
    $("it").setAttribute("aria-pressed",String(!language));
    $("en").setAttribute("aria-pressed",String(!!language));
    $("phase").textContent=L(complete?labels.final:labels.phase);
    $("num").textContent="0"+Math.min(step+1,4)+" / 04";
    el.progress.forEach((s,i)=>s.classList.toggle("on",i<=step));
    el.panel.classList.toggle("started",step>0||tapped);
    $("echo").hidden=!step&&!tapped;
    let reply=step===0?first:complete?verdicts[path[3]][path[0]]:answers[step-1][path[step-1]];
    if(complete && path[3]===1 && path[2]===0)
      reply=["Mi hai detto che mi avresti lasciato vincere per pietà. Adesso non saprò mai se mi hai dato ragione sul serio. Ben giocata. Ti detesto.",
             "You said you’d let me win out of pity. Now I’ll never know whether you meant it. Well played. I detest you."];
    $("echo").textContent=tapped?L(reply):step?L(options[step-1][path[step-1]]):"";
    const aside=complete?["La discussione è finita. Hai ancora bisogno che ti guardi?","The conversation is over. Do you still need me to look at you?"]:taps[Math.min(tapsCount-1,3)];
    $("line").textContent=L(tapped?aside:reply);
    const list=$("answers");
    list.replaceChildren();
    const rows=tapped?[complete?["Torniamo al verdetto.","Back to the verdict."]:["Torniamo alla domanda.","Back to the question."]]:complete?[labels.replay]:options[step];
    rows.forEach((opt,i)=>{
      const b=document.createElement("button"),key=document.createElement("span");
      b.className="choice"+(rows.length===1?" continue":"");
      key.className="number";key.setAttribute("aria-hidden","true");key.textContent=rows.length===1?"↻":"0"+(i+1);
      b.append(key,document.createTextNode(L(opt)));
      b.addEventListener("click",()=>choose(i));
      list.append(b);
    });
    tint=colorAt(score);
    document.documentElement.style.setProperty("--hot",tint.join(" "));
    $("points").textContent=score+"%";
    $("bar").setAttribute("aria-valuenow",score);
    $("bar").firstElementChild.style.width=score+"%";
    $("diff").classList.remove("jump");
    if(change){
      $("diff").textContent=(change>0?"+":"")+change;
      void $("diff").offsetWidth;
      $("diff").classList.add("jump");
    }
    if(animate){
      energy=1;
      $("speech").classList.remove("arrive");
      void $("speech").offsetWidth;
      $("speech").classList.add("arrive");
    }
    if(ctx)refresh();
  }
  function reset(){
    path=[];score=10;tapsCount=0;tapped=false;lastChoice=0;
    display();
  }
  function choose(i){
    const now=performance.now();
    if(lastChoice&&now-lastChoice<320)return;
    lastChoice=now;
    const keyboard=document.activeElement.matches(".choice:focus-visible");
    if(tapped){tapped=false;display()}
    else if(path.length===4)reset();
    else{
      const previous=score;
      score=Math.max(0,Math.min(100,score+delta[path.length][i]));
      path.push(i);
      display(score-previous);
    }
    if(keyboard)$("answers").firstElementChild.focus({preventScroll:true});
  }
  $("it").onclick=()=>{language=0;display(0,false)};
  $("en").onclick=()=>{language=1;display(0,false)};
  $("restart").onclick=reset;
  $("touch").onclick=()=>{

    tapsCount++;tapped=true;lastChoice=0;display();
  };
  document.addEventListener("keydown",event=>{
    if(event.altKey||event.metaKey||event.ctrlKey||event.repeat)return;
    if(/^[123]$/.test(event.key))$("answers").children[Number(event.key)-1]?.click();
    if(event.key==="Escape" && tapped){tapped=false;display()}
  });
  // A procedural light field. All animation and dialogue stay in this document.
  const canvas=document.querySelector("canvas");
  const ctx=canvas.getContext("2d",{alpha:true});
  const reduced=matchMedia("(prefers-reduced-motion: reduce)");
  const tau=Math.PI*2;
  let seed=501, px=0,py=0,mx=0,my=0,frame=0,last=0;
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
    const s=canvas.width/560,t=ms*.001,pulse=1+.016*Math.sin(1.34*t)+.06*energy;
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
  function tick(ms){
    frame=0;
    if(document.hidden)return;
    if(ms-last>40||reduced.matches){draw(reduced.matches?1300:ms);last=ms}
    if(!reduced.matches)frame=requestAnimationFrame(tick);
  }
  function refresh(){
    if(!frame&&!document.hidden)frame=requestAnimationFrame(tick);
  }
  const resize=()=>{
    const pixels=Math.max(300,Math.round(canvas.clientWidth*Math.min(2,devicePixelRatio)));
    if(canvas.width!==pixels)canvas.width=canvas.height=pixels;
    refresh();
  };
  if(!ctx){display(0,false);return;}
  $("touch").addEventListener("pointermove",e=>{
    if(reduced.matches)return;
    const b=canvas.getBoundingClientRect();
    px=((e.clientX-b.left)/b.width-.5)*2.6;py=((e.clientY-b.top)/b.height-.5)*2.6;
  });
  $("touch").addEventListener("pointerleave",()=>{px=py=0});
  document.addEventListener("visibilitychange",refresh);
  reduced.addEventListener("change",refresh);
  window.addEventListener("resize",resize);
  resize();
  display(0,false);
})();
