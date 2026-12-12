import{r as s}from"./index-DeDr4JF0.js";const l=[{vent:"a",name:"Critical Care Ventilator A",blurb:"Adult and pediatric ICU ventilator with bezel keys, a rotary knob, waveforms and loops, and the full alarm set.",tags:["Adult","Pediatric","VC / PC / PS / VC+ / VS","PAV+","BiLevel"],img:"previews/vent-a.webp",w:720,h:540},{vent:"b",name:"Critical Care Ventilator B",blurb:"Neonatal to adult ICU ventilator with a touchscreen, safety scales, loops, trends and apnea backup.",tags:["Neonatal","Pediatric","Adult","PRVC","NAVA"],img:"previews/vent-b.webp",w:720,h:540}],p=[["Pick a ventilator","Open A or B above. It runs right in your browser, so there is nothing to install or sign in to."],["Set up and ventilate","Start a new patient, set the mode and settings, and watch the waveforms respond breath by breath."],["Change the patient","Use “Patient & sim” in the top bar to switch lung conditions and see how the same settings behave."]],d=`
  * { box-sizing: border-box; }
  html, body { margin: 0; min-height: 100%; background: var(--bg); color: var(--text);
    font: 17px/1.55 var(--font-body); -webkit-text-size-adjust: 100%; }
  .wrap { max-width: 1080px; margin: 0 auto; padding: max(28px, env(safe-area-inset-top)) max(16px, env(safe-area-inset-right)) 48px max(16px, env(safe-area-inset-left)); }
  header { padding: 12px 0 4px; }
  header h1 { margin: 0; font: 700 clamp(32px, 5.5vw, 52px)/1.05 var(--font-display); letter-spacing: -0.01em; }
  header p { margin: 12px 0 0; color: var(--muted); max-width: 32em; font-size: 19px; }
  .choices { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 340px), 1fr)); gap: 24px; margin: 32px 0 0; }
  a.choice { display: flex; flex-direction: column; background: var(--panel); border: 1px solid var(--line); border-radius: 14px;
    overflow: hidden; color: inherit; text-decoration: none; transition: border-color .2s cubic-bezier(.16,1,.3,1), transform .2s cubic-bezier(.16,1,.3,1); }
  a.choice:hover { border-color: var(--accent); transform: translateY(-2px); }
  a.choice:focus-visible { outline-offset: 4px; border-color: var(--accent); }
  a.choice img { display: block; width: 100%; height: auto; aspect-ratio: 4 / 3; object-fit: cover; background: #000; }
  .body { padding: 18px 20px 20px; display: flex; flex-direction: column; gap: 10px; flex: 1; border-top: 1px solid var(--line); }
  .name { font: 700 24px/1.15 var(--font-display); }
  .blurb { color: var(--muted); }
  .tags { display: flex; flex-wrap: wrap; gap: 6px; margin: 2px 0 0; padding: 0; list-style: none; }
  .tags li { font-size: 15px; line-height: 1.35; color: var(--text); background: var(--panel-2); border: 1px solid var(--line); border-radius: 999px; padding: 2px 10px; }
  .open { margin-top: auto; padding-top: 8px; font-weight: 600; color: var(--accent); }
  .how { margin-top: 48px; display: grid; grid-template-columns: minmax(0, 1fr); gap: 8px; max-width: 36em; }
  .how h2 { margin: 0 0 6px; font: 700 24px/1.15 var(--font-display); }
  ol.steps { margin: 0; padding-left: 1.4em; display: grid; gap: 10px; }
  ol.steps li::marker { font-weight: 600; color: var(--accent); }
  ol.steps strong { font-weight: 600; }
  ol.steps span { color: var(--muted); }
  .tip { color: var(--muted); margin: 6px 0 0; }
  footer { margin-top: 48px; padding-top: 20px; border-top: 1px solid var(--line); color: var(--muted); font-size: 15px; display: grid; gap: 14px; }
  footer .notice { max-width: 40em; margin: 0; }
  footer nav { display: flex; flex-wrap: wrap; gap: 6px 20px; }
  @media (prefers-reduced-motion: reduce) { a.choice { transition: none; } a.choice:hover { transform: none; } }
`;function m(){var n;(n=document.querySelector('meta[name="viewport"]'))==null||n.setAttribute("content","width=device-width, initial-scale=1, viewport-fit=cover");const a=document.createElement("link");a.rel="stylesheet",a.href="site.css",document.head.appendChild(a);const r=document.createElement("style");r.textContent=d,document.head.appendChild(r);const i=document.getElementById("root"),t=document.createElement("main");t.className="wrap",t.innerHTML=`
    <header>
      <h1>RT Training Simulator</h1>
      <p>Practise ventilator setup, modes, alarms and waveform reading on two ICU ventilators, free in your browser.</p>
    </header>
    <section class="choices" aria-label="Choose a ventilator">
      ${l.map(e=>`<a class="choice" data-testid="choose-${e.vent}" href="?vent=${e.vent}">
          <img src="${e.img}" width="${e.w}" height="${e.h}" alt="${e.name} screen while ventilating" loading="eager" decoding="async">
          <span class="body">
            <span class="name">${e.name}</span>
            <span class="blurb">${e.blurb}</span>
            <ul class="tags">${e.tags.map(o=>`<li>${o}</li>`).join("")}</ul>
            <span class="open">Open ventilator &rarr;</span>
          </span></a>`).join("")}
    </section>
    <section class="how" aria-labelledby="how">
      <h2 id="how">How to use it</h2>
      <ol class="steps">
        ${p.map(([e,o])=>`<li><strong>${e}.</strong> <span>${o}</span></li>`).join("")}
      </ol>
      <p class="tip">Works best on a tablet or laptop. On a phone, turn it sideways.</p>
    </section>
    <footer>
      <p class="notice" data-testid="start-legal"><strong>For education only. Not a medical device.</strong>
        Never use it for patient care or clinical decisions. Not affiliated with or endorsed by any ventilator
        manufacturer. By using this simulator you agree to the <a href="legal.html">terms</a>.</p>
      <nav>
        <a href="legal.html">Terms of use</a>
        <a href="legal.html#privacy">Privacy</a>
        <a href="${s()}" target="_blank" rel="noopener">Spot an error?</a>
        <span>&copy; 2026 alvnc</span>
      </nav>
    </footer>`,i.appendChild(t)}export{m as mountStartPage};
