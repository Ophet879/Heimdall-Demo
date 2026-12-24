"use strict";
(() => {
  const $=id=>document.getElementById(id);
  const stage=$("stage"), nucleus=$("nucleus"), circuit=$("circuit");
  let lang=+(new URL(location.href).searchParams.get("lang")==="en");
  let layerIndex=-1, current=-1, respect=10, resizeFrame, lastTopic=1;
  const selected=topics.map(()=>0);
  const tr=(it,en)=>lang?en:it;
  const t=pair=>pair[lang];
  const num=n=>String(n).padStart(2,"0");
  const icon=topic=>'<svg class="symbol" viewBox="0 0 24 24" aria-hidden="true"><path d="'+topic.icon+'"/></svg>';
  const slug=()=>topics.findIndex(o=>o.id===location.hash.slice(1));
  const shortMotion=()=>core.still;
  function label(node,text){
    node.title=text;
    node.setAttribute("aria-label",text);
  }
  function updateURL(next,push){
    const url=new URL(location.href);
    url.hash=next<0?"":topics[next].id;
    if(lang)url.searchParams.set("lang","en");else url.searchParams.delete("lang");
    if(url.href!==location.href)history[push?"pushState":"replaceState"](null,"",url);
  }
  function updateMotion(){
    label($("motion"),core.still?tr("Anima il nucleo","Play animations"):tr("Ferma le animazioni","Pause animations"));
  }
  function chromeText(){
    document.documentElement.lang=tr("it","en");
    document.title="H•E•I•M•D•A•L•L · "+(current===-1?tr("Dentro il nucleo","Inside the core"):t(topics[current].label));
    $("it").setAttribute("aria-pressed",String(!lang));
    $("en").setAttribute("aria-pressed",String(!!lang));
    $("subtitle").textContent=tr("Intelligenza artificiale personale","Personal artificial intelligence");
    $("title").innerHTML=tr("Posso cambiare idea. <em>Anche su di te.</em>","I can change my mind. <em>Even about you.</em>");
    $("note").textContent=tr("Anteprima interattiva  /  Heimdall 0.10.0","Interactive preview  /  Heimdall 0.10.0");
    $("privacy").textContent=tr("Esempi simulati · Nessun collegamento all’app","Simulated examples · No connection to the app");
    $("questions").setAttribute("aria-label",tr("Esplora Heimdall","Explore Heimdall"));
    $("instruction").textContent=tr("Scegli una domanda o tocca il nucleo.","Pick a question or touch the core.");
    $("allTopics").querySelector("span").textContent=tr("Tutte le domande","All questions");
    label($("touch"),current<0?tr("Esplora le emozioni","Explore emotions"):tr("Torna alle domande","Back to questions"));
    updateMotion();
  }
  function overview(){
    $("questions").innerHTML=topics.map((topic,i)=>
      '<button class="topic n'+i+'" data-topic="'+i+'"><span class="pin"></span>'+
      '<span class="tag">'+icon(topic)+'<b>'+num(i+1)+'</b> '+t(topic.label)+
      (topic.id==="home"?'<small>'+tr("Futuro","Future")+'</small>':'')+
      '</span><span class="name">'+t(topic.question)+'</span></button>'
    ).join("");
  }
  function meter(){
    const topic=topics[0];
    const tone=topic.tones.filter(r=>r[0]<=respect).at(-1);
    $("amount").textContent=respect+"%";
    $("tone").textContent=tone[1+lang];
    $("slider").setAttribute("aria-valuetext",respect+"%, "+tone[1+lang]);
    $("caption").textContent=tone[3+lang];
    core.color(respect);
  }
  function identity(topic){
    return '<div class="range">'+
      '<div class="level"><span id="tone"></span><output id="amount" for="slider"></output></div>'+
      '<input type="range" min="0" max="100" id="slider" value="'+respect+'" aria-label="'+tr("Rispetto","Respect")+'">'+
      '<div class="scale"><span>0</span><span>25</span><span>50</span><span>75</span><span>100</span></div>'+
      '<div class="thresholds">'+topic.tones.map((row,i)=>'<button data-level="'+(i?row[0]:10)+'">'+(i?row[0]:10)+' · '+row[1+lang]+'</button>').join("")+'</div>'+
      '<p>'+t(topic.tip)+'</p></div>';
  }
  function curves(c){
    const y=v=>96-v*.86;
    const grid=[10,31.5,53,74.5,96].map(yy=>'<path d="M0 '+yy+'H440"/>').join("");
    let strokes="",markers="";
    const stats=c.labels.map((pair,i)=>{
      const [a,b,d]=c.values[i], r=y(a),s=y(b),f=y(d);
      const path="M8 "+r+" C102 "+r+" 134 "+s+" 220 "+s+" S348 "+f+" 432 "+f;
      strokes+='<path class="trace color'+i+'" pathLength="1" d="'+path+'"/>';
      markers+=[r,s,f].map((yy,k)=>'<circle class="dot color'+i+'" cx="'+[8,220,432][k]+'" cy="'+yy+'" r="3"/>').join("");
      return '<div class="key color'+i+'"><span>'+t(pair)+'</span><b>'+a+' <i>›</i> '+b+' <i>›</i> '+d+'</b></div>';
    }).join("");
    return '<div class="plot"><svg viewBox="0 0 440 105" preserveAspectRatio="none" aria-hidden="true">'+
      '<g class="grid">'+grid+'<path d="M8 0V103M220 0V103M432 0V103"/></g>'+
      strokes+markers+'</svg><div class="times">'+c.times.map(pair=>'<span>'+t(pair)+'</span>').join("")+'</div></div>'+
      '<div class="legend">'+stats+'</div>';
  }
  function memory(c){
    return '<ol class="timeline">'+c.steps.map((s,i)=>'<li style="--i:'+i+'"><b>'+s[lang]+'</b><span>'+s[lang+2]+'</span></li>').join("")+'</ol>';
  }
  function trail(c){
    return '<ol class="route">'+c.path.map((pair,i)=>
      '<li style="--i:'+i+'"><div class="planet"><i></i><b>'+num(i+1)+'</b></div><span>'+t(pair)+'</span></li>').join("")+
      '</ol><div class="source">'+tr("Wikipedia · Esempio di appunto","Wikipedia · Example note")+'</div>';
  }
  function wave(c,index){
    const bars=Array.from({length:86},(_,i)=>{
      const x=i/85,k=index+1;
      const envelope=Math.abs(Math.sin(Math.PI*x)*(Math.cos((3+k)*x*Math.PI)+.32));
      const value=5+Math.min(95,envelope*(42+32*Math.sin(i*53+k)+18*Math.cos(i*37)));
      return '<i style="height:'+value.toFixed(1)+'%;animation-delay:'+(-i*.057).toFixed(3)+'s"></i>';
    });
    return '<div class="audio"><b>'+t(c.route)+'</b><div class="waveform" aria-hidden="true">'+bars.join("")+'</div><p>'+t(c.signal)+'</p></div>';
  }
  function apartment(c,index){
    const nodes=[[123,118],[60,56],[196,46]];
    const cells=["M98 96H149V134H98Z","M10 10H137V93H10Z","M141 10H265V93H141Z"];
    const lines=["M24 117H123","M24 117H67V56H60","M24 117H196V46"];
    const [x,y]=nodes[index];
    return '<div class="house"><svg viewBox="0 0 275 146" fill="none" aria-hidden="true">'+
      '<path class="glow" d="'+cells[index]+'"/>'+
      '<g class="architecture"><path d="M107 136H8V8H267V136H139 M139 8V64M139 83V94 M8 94H53M77 94H139M139 94H187M207 94H267" stroke-width="3"/>'+
      '<path d="M107 136v-27a27 27 0 0 1 27 27M52 94V73a21 21 0 0 1 21 21M187 94V75a19 19 0 0 1 19 19"/>'+
      '<path d="M90 18H126V42H90ZM95 22h12v16H95zM110 22h12v16h-12zM20 19h40v10H30v28H20ZM51 42h25v22H51z M226 21h30v54h-30zM229 24h24v10h-24zM226 38h30M155 18h27v7h-27z"/>'+
      '<path d="M31 8h42m76 0h33M267 38v18M207 136h24" stroke-width="3" stroke="var(--window)"/></g>'+
      '<rect x="16" y="105" width="18" height="23" rx="2" class="device"/><path d="M20 110h10m-10 5h10m-10 5h6" stroke="currentColor"/>'+
      '<path d="'+lines[index]+'" class="trace" pathLength="1"/><circle class="beacon" cx="'+x+'" cy="'+y+'" r="10"/><circle cx="'+x+'" cy="'+y+'" r="3.5" fill="currentColor"/></svg>'+
      '<div class="room"><span>'+tr("Scena simulata","Simulated scene")+'</span><b>'+t(c.room)+'</b><p>'+t(c.state)+'</p></div></div>';
  }
  const graphs={emotions:curves,memory,curiosity:trail,voice:wave,home:apartment};
  function layerChart(view){
    if(view.styles)return '<div class="voices">'+view.items.map((pair,i)=>
      '<div style="--i:'+i+'"><b>'+t(pair)+'</b><p>'+t(view.styles[i])+'</p></div>').join("")+'</div>';
    const count=view.items.length;
    const radar=count<7;
    let polygon="";
    if(radar){
      const point=(i,r)=>{
        const a=i*Math.PI*2/count;
        return [100+Math.sin(a)*r,100-Math.cos(a)*r].map(n=>n.toFixed(2)).join(",");
      };
      const shape=r=>view.items.map((_,i)=>point(i,r)).join(" ");
      polygon='<svg class="radar" viewBox="0 0 200 200" aria-hidden="true">'+
        [20,40,60,80].map(r=>'<polygon points="'+shape(r)+'"/>').join("")+
        view.items.map((_,i)=>'<path d="M100 100L'+point(i,80)+'"/>').join("")+
        '<polygon class="profile" points="'+view.scores.map((v,i)=>point(i,v*.8)).join(" ")+'"/>'+
        view.scores.map((v,i)=>'<circle cx="'+point(i,v*.8).split(",")[0]+'" cy="'+point(i,v*.8).split(",")[1]+'" r="2.5"/>'+
          '<text x="'+point(i,92).split(",")[0]+'" y="'+point(i,92).split(",")[1]+'">'+(i+1)+'</text>').join("")+'</svg>';
    }
    return '<div class="layerChart '+(radar?'radial':'')+'">'+polygon+'<ol class="readings">'+view.items.map((pair,i)=>
      '<li><span>'+(radar?(i+1)+' · ':'')+t(pair)+'</span><b>'+(view.scores[i]??"–")+'</b>'+
      '<i style="--value:'+(view.scores[i]??0)+'%;--i:'+i+'"></i></li>').join("")+'</ol></div>';
  }
  function toggleLayer(i){
    layerIndex=i===layerIndex?-1:i;
    for(const b of $("metrics").querySelectorAll("button"))b.setAttribute("aria-expanded",String(+b.dataset.layer===layerIndex));
    illustrate();
    core.react();scheduleLayout();
  }
  function illustrate(){
    const topic=topics[current];
    const chart=$("chart");
    const view=layerIndex>=0?layers[current][layerIndex]:null;
    $("tabs").hidden=!!view||!topic.cases;
    $("restore").hidden=!view;
    $("widgetTitle").textContent=view?topic.stats[layerIndex][1+lang]:t(topic.panel);
    $("sample").textContent=(current===1||view?.scores)?tr("Valori illustrativi · 0–100","Sample scores · 0–100"):tr("Simulazione","Simulation");
    if(view){
      $("restore").textContent=current===0?tr("Torna al rispetto","Back to respect"):tr("Torna agli esempi","Back to examples");
      chart.innerHTML=layerChart(view);
      $("caption").textContent=t(view.caption);
    }else if(current===0){
      chart.innerHTML=identity(topic);
      meter();
      $("slider").oninput=e=>{respect=+e.target.value;meter();scheduleLayout()};
    }else{
      const index=selected[current],c=topic.cases[index];
      for(const b of $("tabs").children)b.setAttribute("aria-pressed",String(+b.dataset.case===index));
      chart.innerHTML=graphs[topic.id](c,index);
      $("caption").textContent=t(c.text);
    }
  }
  let counterFrame;
  function countIn(){
    cancelAnimationFrame(counterFrame);
    const readouts=[...$("metrics").querySelectorAll("strong")];
    const values=readouts.map(n=>n.textContent);
    const start=performance.now();
    const advance=now=>{
      let finished=true;
      readouts.forEach((node,i)=>{
        const fraction=core.still?1:Math.min(1,Math.max(0,(now-start-150-i*90)/610));
        const value=values[i];
        if(fraction>=1){node.textContent=value;return}
        finished=false;
        const n=Math.floor(parseInt(value,10)*(1-(1-fraction)**3));
        node.textContent=value.replace(/^\d+/,d=>String(n).padStart(d.length,"0"));
      });
      if(!finished)counterFrame=requestAnimationFrame(advance);
    };
    counterFrame=requestAnimationFrame(advance);
  }
  function detail(){
    const topic=topics[current], future=topic.id==="home";
    label($("prev"),tr("Precedente","Previous"));
    label($("next"),tr("Successiva","Next"));
    $("index").textContent=num(current+1)+" / "+num(topics.length);
    $("chapter").innerHTML=icon(topic)+t(topic.label)+(future?'<b>'+tr("In progetto","Planned")+'</b>':'');
    $("question").textContent=t(topic.question);
    $("summary").textContent=t(topic.intro);
    const interactive=!!layers[current];
    $("metrics").innerHTML=topic.stats.map(([n,it,en],i)=>{
      const tag=interactive?"button":"div";
      const extra=interactive?' data-layer="'+i+'" aria-expanded="'+(layerIndex===i)+'" aria-controls="chart"':'';
      return '<'+tag+' class="metric"'+(interactive?' aria-label="'+n+' '+tr(it,en)+'"':'')+extra+' style="--i:'+i+'"><strong>'+n+'</strong><span>'+tr(it,en)+'</span></'+tag+'>';
    }).join("");
    $("tabs").setAttribute("aria-label",t(topic.panel));
    $("tabs").hidden=!topic.cases;
    $("tabs").innerHTML=topic.cases?topic.cases.map((c,i)=>'<button data-case="'+i+'">'+t(c.name)+'</button>').join(""):"";
    illustrate();
    $("story").querySelector(".fine")?.remove();
    const note=document.createElement("p");
    note.className="fine";note.textContent=t(topic.fine);
    $("story").append(note);
  }
  // Draw from the actual center of the moving core to each active control.
  function layout(oldBox=null,opened=false){
    const bounds=stage.getBoundingClientRect(),anchor=$(current<0?"socket":"dock").getBoundingClientRect();
    const size=Math.min(anchor.width,anchor.height);
    const cx=anchor.left+anchor.width/2-bounds.left,cy=anchor.top+anchor.height/2-bounds.top;
    Object.assign(nucleus.style,{width:size+"px",height:size+"px",left:cx-size/2+"px",top:cy-size/2+"px"});
    core.resize();
    const entering=oldBox&&!shortMotion();
    if(entering){
      const dx=oldBox.left+oldBox.width/2-(bounds.left+cx),dy=oldBox.top+oldBox.height/2-(bounds.top+cy);
      const scale=oldBox.width/size;
      nucleus.getAnimations().forEach(a=>a.cancel());
      nucleus.animate([
        {transform:"translate("+dx+"px,"+dy+"px) scale("+scale+")"},
        {transform:"translate("+dx*.33+"px,"+(dy*.44-11)+"px) scale("+Math.min(scale,.82)+")",offset:.43},
        {transform:"translate(0,0) scale(1)"}
      ],{duration:790,easing:"cubic-bezier(.22,.67,.25,1)"});
    }
    const point=node=>{
      const r=node.getBoundingClientRect();
      return [r.left+r.width/2-bounds.left,r.top+r.height/2-bounds.top];
    };
    const small=matchMedia("(max-width: 850px)").matches;
    const narrow=matchMedia("(max-width: 590px)").matches;
    let routes=[];
    if(current<0){
      for(const [i,pin] of [...$("questions").querySelectorAll(".pin")].entries()){
        const [x,y]=point(pin),dir=x<cx?-1:1;
        if(small){
          const r=$( "socket" ).getBoundingClientRect();
          const rail=narrow?x-11:cx;
          const bend=narrow?r.bottom-bounds.top-10:y;
          routes.push("M"+cx+" "+cy+" V"+(bend-13)+" L"+(narrow?cx-13:cx)+" "+bend+" H"+rail+" V"+y+" H"+x);
        }else{
          const pointA=cx+dir*size*.34;
          const pointB=x-dir*18;
          const junction=cy+(y-cy)*.65;
          routes.push("M"+cx+" "+cy+" L"+pointA+" "+junction+" L"+pointB+" "+y+" H"+x);
        }
      }
    }else{
      const dock=$("dock").getBoundingClientRect(), article=$("story").getBoundingClientRect();
      const metrics=$("metrics").getBoundingClientRect();
      if(small){
        const x=metrics.left-bounds.left;
        routes.push("M"+cx+" "+cy+" H"+(x-5));
        routes.push("M"+cx+" "+cy+" V"+(article.top-bounds.top-9));
      }else{
        const x=article.left-bounds.left-16;
        const y=article.top-bounds.top+12;
        const y2=document.querySelector(".panel").getBoundingClientRect().top-bounds.top+21;
        const branch=Math.min(x-20,dock.right-bounds.left);
        routes.push("M"+cx+" "+cy+" H"+branch+" L"+(x-12)+" "+y+" H"+x);
        routes.push("M"+cx+" "+cy+" H"+branch+" L"+(x-12)+" "+y2+" H"+x);
        routes.push("M"+cx+" "+cy+" V"+(metrics.top-bounds.top-5));
      }
    }
    circuit.setAttribute("viewBox","0 0 "+bounds.width+" "+bounds.height);
    circuit.setAttribute("width",bounds.width);
    circuit.setAttribute("height",bounds.height);
    circuit.style.width=bounds.width+"px";
    circuit.style.height=bounds.height+"px";
    const paths=routes.map((d,i)=>{
      const delay=(entering?235:0)+i*47;
      return '<g style="--delay:'+delay+'ms"><path class="rail" pathLength="1" d="'+d+'"/><path class="packet" pathLength="1" d="'+d+'"/></g>';
    }).join("");
    const signature=routes.join("|");
    if(circuit.dataset.shape!==signature || opened){
      circuit.dataset.shape=signature;
      circuit.classList.toggle("draw",opened);
      circuit.innerHTML=paths;
      if(current>=0){
        for(const rail of circuit.querySelectorAll(".rail")){
          const tip=rail.getPointAtLength(rail.getTotalLength());
          const dot=document.createElementNS(circuit.namespaceURI,"circle");
          dot.setAttribute("class","pinpoint");
          dot.setAttribute("cx",tip.x);dot.setAttribute("cy",tip.y);dot.setAttribute("r","2.2");
          circuit.append(dot);
        }
      }
    }
  }
  function scheduleLayout(){
    cancelAnimationFrame(resizeFrame);
    resizeFrame=requestAnimationFrame(()=>layout());
  }
  function show(index,{navigate=false,focus=false,update=false}={}){
    const before=update?null:nucleus.getBoundingClientRect();
    cancelAnimationFrame(resizeFrame);
    if(index>=0)lastTopic=index;
    cancelAnimationFrame(counterFrame);
    if(index!==current)layerIndex=-1;
    current=index;
    if(navigate)updateURL(index,true);
    if(!update)window.scrollTo({top:0,behavior:"instant"});
    const detailOpen=current>=0;
    $("overview").hidden=detailOpen;
    $("detail").hidden=!detailOpen;
    stage.dataset.page=detailOpen?topics[current].id:"map";
    chromeText();
    core.color(current===0?respect:10);
    if(detailOpen)detail();else overview();
    if(!update){
      core.react();
      stage.classList.remove("enter");
      void stage.offsetWidth;
    }
    layout(before?.width?before:null,true);
    if(!update){
      stage.classList.add("enter");
      if(detailOpen&&!core.still)countIn();
    }
    if(focus){
      const target=detailOpen?$("question"):$("questions").children[lastTopic];
      target.focus({preventScroll:true});
    }
  }
  function open(topic){show(topic,{navigate:true,focus:true})}
  function shift(by){open((current+by+topics.length)%topics.length)}
  $("questions").addEventListener("click",e=>{
    const button=e.target.closest("[data-topic]");
    if(button)open(+button.dataset.topic);
  });
  $("tabs").addEventListener("click",e=>{
    const key=e.target.closest("[data-case]");
    if(!key||+key.dataset.case===selected[current])return;
    selected[current]=+key.dataset.case;
    core.react();illustrate();scheduleLayout();
  });
  $("chart").addEventListener("click",e=>{
    const preset=e.target.closest("[data-level]");
    if(preset){
      respect=+preset.dataset.level;
      $("slider").value=respect;
      core.react();meter();scheduleLayout();
    }
  });
  $("metrics").onclick=e=>{
    const button=e.target.closest("[data-layer]");
    if(button)toggleLayer(+button.dataset.layer);
  };
  $("restore").onclick=()=>{
    const old=layerIndex;
    toggleLayer(old);
    $("metrics").children[old]?.focus({preventScroll:true});
  };
  $("touch").onclick=()=>open(current<0?1:-1);
  $("allTopics").onclick=()=>open(-1);
  $("prev").onclick=()=>shift(-1);
  $("next").onclick=()=>shift(1);
  for(const [i,id] of ["it","en"].entries())$(id).onclick=()=>{
    if(lang===i)return;
    lang=i;
    updateURL(current,false);
    show(current,{update:true});
  };
  function setStill(still){
    for(const a of nucleus.getAnimations())a.cancel();
    core.motion(still);
    updateMotion();
  }
  $("motion").onclick=()=>setStill(!core.still);
  core.reduced.addEventListener("change",e=>setStill(e.matches));
  window.addEventListener("popstate",()=>{
    lang=+(new URL(location.href).searchParams.get("lang")==="en");
    show(slug(),{focus:true});
  });
  window.addEventListener("hashchange",()=>{if(slug()!==current)show(slug(),{focus:true})});
  window.addEventListener("resize",scheduleLayout);
  document.addEventListener("keydown",e=>{
    if(e.metaKey||e.ctrlKey||e.altKey||e.repeat)return;
    if(e.key==="Escape"&&current>=0){if(layerIndex>=0)$("restore").click();else open(-1);return}
    if(e.target.matches("input"))return;
    if(current===-1&&/^[1-6]$/.test(e.key))open(+e.key-1);
    if(current>=0&&["ArrowLeft","ArrowRight"].includes(e.key)){
      e.preventDefault();shift(e.key==="ArrowLeft"?-1:1);
    }
  });
  show(slug());
})();
