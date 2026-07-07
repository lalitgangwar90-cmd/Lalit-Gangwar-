/* ===================== DECK NAVIGATION ===================== */
(function(){
  const slides = Array.from(document.querySelectorAll('.slide'));
  const total = slides.length;
  const rail = document.getElementById('rail');
  const tapeFill = document.getElementById('tape-fill');
  const counter = document.getElementById('counter');
  let current = 0;

  // build rail dots
  slides.forEach((s,i)=>{
    const d = document.createElement('div');
    d.className = 'dot' + (i===0 ? ' active':'');
    d.title = s.dataset.title || ('Slide '+(i+1));
    d.addEventListener('click', ()=>goTo(i));
    rail.appendChild(d);
  });

  function render(){
    slides.forEach((s,i)=> s.classList.toggle('active', i===current));
    Array.from(rail.children).forEach((d,i)=> d.classList.toggle('active', i===current));
    tapeFill.style.width = (( current)/(total-1) * 100) + '%';
    counter.innerHTML = `<b>${String(current+1).padStart(2,'0')}</b> / ${String(total).padStart(2,'0')}`;
    window.scrollTo(0,0);
  }
  function goTo(i){
    current = Math.max(0, Math.min(total-1, i));
    render();
  }
  window.goTo = goTo;
  document.getElementById('nextBtn').addEventListener('click', ()=>goTo(current+1));
  document.getElementById('prevBtn').addEventListener('click', ()=>goTo(current-1));

  window.addEventListener('keydown', (e)=>{
    if(['ArrowRight','PageDown',' '].includes(e.key)){ goTo(current+1); e.preventDefault(); }
    if(['ArrowLeft','PageUp'].includes(e.key)){ goTo(current-1); e.preventDefault(); }
  });

  // touch swipe
  let touchX = null;
  window.addEventListener('touchstart', e=> touchX = e.touches[0].clientX);
  window.addEventListener('touchend', e=>{
    if(touchX===null) return;
    const dx = e.changedTouches[0].clientX - touchX;
    if(dx < -50) goTo(current+1);
    if(dx > 50) goTo(current-1);
    touchX = null;
  });

  render();
})();

/* ===================== SLIDE 4 — TIMELINE DEMO ===================== */
(function(){
  const data = [
    {y:'2013', t:'Heuritech founded', d:'Two Sorbonne machine-learning PhDs start building computer vision that can read fashion signals out of social images.', type:'circ'},
    {y:'2017', t:'Conversational commerce arrives', d:"Levi's launches \"Ask Indigo,\" an early retail chatbot that helps shoppers find the right fit through conversation.", type:'thread'},
    {y:'2019', t:'Digital humans for fashion', d:'Lalaland.ai launches in Amsterdam, building customizable AI-generated models across body types, ages and skin tones.', type:'thread'},
    {y:'2020', t:'Trend forecasting matures', d:'Heuritech is scanning millions of images a day for brands like Louis Vuitton and Dior, forecasting up to a year ahead.', type:'circ'},
    {y:'2023', t:'AI models pilot — and backlash', d:"Levi's tests Lalaland.ai avatars for product pages; the reaction teaches the industry a hard lesson about AI and representation.", type:'thread'},
    {y:'2024', t:'Generative design goes mainstream', d:'Brands start using generative AI to explore thousands of design variations against fit, fabric and sustainability constraints.', type:'circ'},
    {y:'2025', t:'GenAI style visualization', d:'Stitch Fix launches "Vision," using generative AI to show clients full outfits styled onto their own likeness.', type:'thread'},
    {y:'2026', t:'Forecasting hits ~90% accuracy', d:'Vision-based trend platforms now claim ~90% accuracy predicting color and silhouette trends up to 24 months out.', type:'circ'},
  ];
  const track = document.getElementById('tl-track');
  const labels = document.getElementById('tl-labels');
  const detail = document.getElementById('tl-detail');
  if(!track) return;
  data.forEach((pt,i)=>{
    const left = (i/(data.length-1))*100;
    const dot = document.createElement('div');
    dot.className = 'timeline-pt ' + (pt.type==='circ'?'circ':'');
    dot.style.left = left+'%';
    dot.addEventListener('click', ()=>show(i));
    track.appendChild(dot);
    const lab = document.createElement('div');
    lab.className='timeline-year';
    lab.textContent = pt.y;
    labels.appendChild(lab);
  });
  function show(i){
    const pt = data[i];
    detail.innerHTML = `<h3 class="h-sub">${pt.y} — ${pt.t}</h3><p class="body-text">${pt.d}</p>`;
  }
  show(0);
})();

/* ===================== SLIDE 8 — GENERATIVE PATTERN DEMO ===================== */
(function(){
  const canvas = document.getElementById('gen-canvas');
  if(!canvas) return;
  const ctx = canvas.getContext('2d');
  const palette = [
    ['#D6314A','#0E0D0C','#F3EFE6'],
    ['#2FBEA6','#0E0D0C','#C9A24B'],
    ['#C9A24B','#181614','#F3EFE6'],
    ['#6B6560','#D6314A','#F3EFE6'],
    ['#0E0D0C','#2FBEA6','#C9A24B'],
  ];
  const shapes = ['stripe','check','dot','panel'];
  function draw(){
    const W = canvas.width = canvas.clientWidth*2;
    const H = canvas.height = canvas.clientHeight*2;
    const cols = palette[Math.floor(Math.random()*palette.length)];
    const shape = shapes[Math.floor(Math.random()*shapes.length)];
    ctx.fillStyle = cols[1]; ctx.fillRect(0,0,W,H);
    if(shape==='stripe'){
      const n = 6+Math.floor(Math.random()*8);
      for(let i=0;i<n;i++){
        ctx.fillStyle = i%2? cols[0]:cols[2];
        ctx.fillRect(0, i*(H/n), W, H/n);
      }
    } else if(shape==='check'){
      const g = 24+Math.random()*30;
      for(let x=0;x<W;x+=g) for(let y=0;y<H;y+=g){
        ctx.fillStyle = ((x/g+y/g)%2===0)? cols[0]:cols[2];
        ctx.fillRect(x,y,g,g);
      }
    } else if(shape==='dot'){
      const g = 30+Math.random()*30;
      for(let x=g/2;x<W;x+=g) for(let y=g/2;y<H;y+=g){
        ctx.fillStyle = Math.random()>0.5? cols[0]:cols[2];
        ctx.beginPath(); ctx.arc(x,y,g/3,0,Math.PI*2); ctx.fill();
      }
    } else {
      const n = 4+Math.floor(Math.random()*4);
      for(let i=0;i<n;i++){
        ctx.fillStyle = i%2? cols[0]:cols[2];
        const w = W/n;
        ctx.fillRect(i*w,0,w*0.86,H);
      }
    }
    document.getElementById('gen-caption').textContent =
      `seed variant · palette [${cols.join(', ')}] · motif: ${shape}`;
  }
  document.getElementById('gen-btn').addEventListener('click', draw);
  draw();
})();

/* ===================== SLIDE 12 — TREND CHART DEMO ===================== */
(function(){
  const el = document.getElementById('trendChart');
  if(!el || !window.Chart) return;
  const months = ['Now','+3mo','+6mo','+9mo','+12mo','+15mo','+18mo','+21mo','+24mo'];
  const series = {
    'Cinnamon Brown': [100,104,108,111,113,115,117,118,120],
    'Tan / Neutral':  [100,106,111,113,115,116,116,115,114],
    'Powder Pink':    [100,111,118,121,119,114,108,102,97],
  };
  const colors = { 'Cinnamon Brown':'#C9A24B', 'Tan / Neutral':'#2FBEA6', 'Powder Pink':'#D6314A' };
  let active = 'Cinnamon Brown';
  const chart = new Chart(el, {
    type:'line',
    data:{
      labels: months,
      datasets: Object.keys(series).map(k=>({
        label:k, data:series[k], borderColor:colors[k],
        backgroundColor:colors[k]+'22', borderWidth: k===active?3:1.5,
        pointRadius:3, tension:.35, hidden:false,
      }))
    },
    options:{
      responsive:true, maintainAspectRatio:false,
      plugins:{ legend:{ labels:{ color:'#F3EFE6', font:{family:'Space Mono', size:11} } } },
      scales:{
        x:{ ticks:{color:'#8a857c', font:{family:'Space Mono', size:10}}, grid:{color:'rgba(243,239,230,0.06)'} },
        y:{ ticks:{color:'#8a857c', font:{family:'Space Mono', size:10}}, grid:{color:'rgba(243,239,230,0.06)'}, title:{display:true,text:'Relative visibility index (start=100)',color:'#8a857c',font:{family:'Space Mono',size:10}} }
      }
    }
  });
  document.querySelectorAll('.trend-btn').forEach(btn=>{
    btn.addEventListener('click', ()=>{
      document.querySelectorAll('.trend-btn').forEach(b=>b.classList.remove('active'));
      btn.classList.add('active');
      const k = btn.dataset.trend;
      chart.data.datasets.forEach(ds=> ds.borderWidth = ds.label===k?3:1);
      chart.update();
    });
  });
})();

/* ===================== SLIDE 18 — VIRTUAL FITTING DEMO ===================== */
(function(){
  const slider = document.getElementById('fit-slider');
  if(!slider) return;
  const svg = document.getElementById('fit-svg');
  const body = document.getElementById('fit-body');
  const garment = document.getElementById('fit-garment');
  const readout = document.getElementById('fit-readout');
  function update(){
    const v = Number(slider.value); // 0-100 -> body width scale
    const scale = 0.75 + (v/100)*0.7;
    body.setAttribute('transform', `translate(160,40) scale(${scale},1) translate(-160,-40)`);
    garment.setAttribute('transform', `translate(160,40) scale(${scale*1.04},1.02) translate(-160,-40)`);
    readout.textContent = `simulated body width index: ${Math.round(60+v*0.8)} — garment silhouette auto-adjusts`;
  }
  slider.addEventListener('input', update);
  update();
})();

/* ===================== SLIDE 24 — SUPPLY CHAIN DEMO ===================== */
(function(){
  const wrap = document.getElementById('sc-demo');
  if(!wrap) return;
  const bars = { made: document.getElementById('sc-made'), sold: document.getElementById('sc-sold'), waste: document.getElementById('sc-waste') };
  const label = document.getElementById('sc-label');
  const scenarios = {
    trad: { made:100, sold:68, waste:32, note:'Traditional buying: units are ordered on seasonal intuition, months ahead of demand.' },
    ai:   { made:100, sold:88, waste:12, note:'AI-assisted forecasting: production is tuned closer to the demand signal AI already detected.' },
  };
  function set(key){
    const s = scenarios[key];
    bars.made.style.height = '100%';
    bars.sold.style.height = s.sold+'%';
    bars.waste.style.height = s.waste+'%';
    label.textContent = s.note;
    document.querySelectorAll('.sc-btn').forEach(b=>b.classList.toggle('active', b.dataset.sc===key));
  }
  document.querySelectorAll('.sc-btn').forEach(b=> b.addEventListener('click', ()=>set(b.dataset.sc)));
  set('trad');
})();
