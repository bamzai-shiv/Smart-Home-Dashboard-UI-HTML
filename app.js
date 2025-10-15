/* ---------- Persistence ---------- */
const stored = JSON.parse(localStorage.getItem("smarthome-state") || "{}");
const defaults = {
  theme: "dark",
  activeRoom: "Livingroom",
  devices: { vinyl:false, cctv:true, tv:false, lamp:true },
  ac: { on:true, temp:20, min:16, max:32, mode:"Air Swing", timer:1 },
  energy: { today:4.2, month:124 },
  sidebarCollapsed: false,
  ...stored
};
const save = () => localStorage.setItem("smarthome-state", JSON.stringify(defaults));

/* ---------- Shortcuts ---------- */
const $ = sel => document.querySelector(sel);
const $$ = sel => Array.from(document.querySelectorAll(sel));

/* ---------- Theme handling ---------- */
function applyTheme(){
  if(defaults.theme==="dark"){
    document.documentElement.style.colorScheme = "dark";
    document.body.classList.remove("light");
  }else{
    document.documentElement.style.colorScheme = "light";
    document.body.classList.add("light");
  }
}
$("#theme-toggle").addEventListener("click", ()=>{
  defaults.theme = defaults.theme==="dark" ? "light" : "dark";
  applyTheme(); save();
});

/* ---------- Sidebar collapse ---------- */
const appRoot = document.querySelector(".app");
const collapseBtn = document.getElementById("collapse-toggle");
function applySidebar(){
  appRoot.classList.toggle("collapsed", !!defaults.sidebarCollapsed);
  collapseBtn.setAttribute("aria-expanded", String(!defaults.sidebarCollapsed));
  collapseBtn.title = defaults.sidebarCollapsed ? "Expand sidebar" : "Collapse sidebar";
  collapseBtn.innerHTML = defaults.sidebarCollapsed
    ? '<svg viewBox="0 0 24 24" width="18" height="18"><path fill="currentColor" d="M9 6l6 6-6 6"/></svg>'
    : '<svg viewBox="0 0 24 24" width="18" height="18"><path fill="currentColor" d="M15 6l-6 6 6 6"/></svg>';
}
collapseBtn.addEventListener("click", ()=>{
  defaults.sidebarCollapsed = !defaults.sidebarCollapsed;
  applySidebar(); save();
});

/* ---------- Room chips ---------- */
function setActiveRoom(room){
  defaults.activeRoom = room;
  $$(".chip").forEach(c=>c.classList.toggle("active", c.dataset.room===room));
}
$$(".chip").forEach(chip=>{
  if(chip.dataset.room) chip.addEventListener("click", ()=> setActiveRoom(chip.dataset.room));
});
$("#add-room").addEventListener("click", ()=>{
  const name = prompt("New room name");
  if(!name) return;
  const btn = document.createElement("button");
  btn.className="chip"; btn.dataset.room=name; btn.textContent=name;
  btn.addEventListener("click", ()=> setActiveRoom(name));
  $(".chips").insertBefore(btn, $("#add-room"));
});
setActiveRoom(defaults.activeRoom);

/* ---------- Weather demo ---------- */
$("#refresh-weather").addEventListener("click", ()=>{
  const base = 24 + Math.round(Math.random()*6);
  $("#w-temp").textContent = base;
});

/* ---------- CCTV ---------- */
let playing = false;
function setCctvUI(){
  const btn = $("#cctv-toggle");
  btn.className = playing ? "pause" : "play";
  btn.innerHTML = playing
    ? '<svg viewBox="0 0 24 24" width="18" height="18"><path fill="currentColor" d="M8 5h4v14H8zm4 0h4v14h-4z"/></svg>'
    : '<svg viewBox="0 0 24 24" width="18" height="18"><path fill="currentColor" d="M8 5v14l11-7z"/></svg>';
}
$("#cctv-toggle").addEventListener("click", ()=>{ playing=!playing; setCctvUI(); });
setCctvUI();

/* ---------- Devices ---------- */
function renderDevices(){
  $$(".device-tile").forEach(t=>{
    const key = t.dataset.key;
    t.setAttribute("aria-pressed", String(defaults.devices[key]));
  });
  const activeCount = Object.values(defaults.devices).filter(Boolean).length;
  $("#device-count").textContent = activeCount>0 ? `${activeCount} Active` : "Inactive";
}
function deviceToggle(key){
  defaults.devices[key] = !defaults.devices[key];
  const deltas = { vinyl:0.2, cctv:0.15, tv:0.4, lamp:0.1 };
  const sign = defaults.devices[key] ? 1 : -1;
  defaults.energy.today = Math.max(0, +(defaults.energy.today + sign*deltas[key]).toFixed(2));
  defaults.energy.month = Math.max(0, +(defaults.energy.month + sign*deltas[key]*8).toFixed(0));
  renderDevices(); renderEnergy(); save();
}
$$(".device-tile").forEach(t=>{
  t.addEventListener("click", ()=> deviceToggle(t.dataset.key));
});
renderDevices();

/* ---------- Energy ---------- */
function animateNumber(el, to, duration=400){
  const from = +el.textContent;
  const start = performance.now();
  const step = (now)=>{
    const p = Math.min(1,(now-start)/duration);
    el.textContent = (from + (to-from)*p).toFixed(el.id==="kwh-month" ? 0 : 1);
    if(p<1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}
function renderEnergy(){
  animateNumber($("#kwh-today"), +defaults.energy.today);
  animateNumber($("#kwh-month"), +defaults.energy.month);
}
renderEnergy();

/* ---------- AC ---------- */
const ac = defaults.ac;
function acSetPower(on){
  ac.on = on;
  $(".ac").style.opacity = on ? 1 : 0.6;
}
$("#ac-power").checked = ac.on;
$("#ac-power").addEventListener("change", e=>{ acSetPower(e.target.checked); save(); });
acSetPower(ac.on);

function setGauge(temp){
  temp = Math.min(ac.max, Math.max(ac.min, temp));
  ac.temp = temp;
  $("#ac-value").textContent = temp;
  const t = (temp - ac.min) / (ac.max - ac.min); // 0..1
  const start = -120;
  const sweep = 300;
  const angle = start + sweep*t;
  const gauge = $("#ac-gauge");
  gauge.style.background = `
    radial-gradient(120px 120px at 50% 110%, #0e1319, #0b0e13 60%),
    conic-gradient(from -120deg,
      var(--accent-2) 0deg,
      var(--accent) ${angle}deg,
      #20303b ${angle}deg 300deg,
      var(--accent-2) 300deg 360deg)`;
  const R = gauge.clientWidth/2 - 22;
  const cx = gauge.clientWidth/2, cy = gauge.clientHeight/2 + 26;
  const rad = angle * Math.PI/180;
  const x = cx + R * Math.cos(rad);
  const y = cy + R * Math.sin(rad);
  const knob = $("#ac-knob");
  knob.style.transform = `translate(${x-8}px, ${y-8}px)`;
}
$("#ac-temp").addEventListener("input", e=>{ setGauge(+e.target.value); save(); });
$("#ac-minus").addEventListener("click", ()=>{ setGauge(ac.temp-1); $("#ac-temp").value=ac.temp; save(); });
$("#ac-plus").addEventListener("click", ()=>{ setGauge(ac.temp+1); $("#ac-temp").value=ac.temp; save(); });

function cycleMode(){
  const modes = ["Air Swing","Cool","Dry","Fan"];
  const idx = (modes.indexOf(ac.mode)+1) % modes.length;
  ac.mode = modes[idx];
  $("#ac-mode").textContent = ac.mode;
  save();
}
function cycleTimer(){
  ac.timer = ac.timer % 12 + 1;
  $("#ac-timer").textContent = ac.timer;
  save();
}
$("#ac-mode").addEventListener("click", cycleMode);
$("#ac-timer").parentElement.addEventListener("click", cycleTimer);
setGauge(ac.temp);

/* ---------- Household ---------- */
$("#add-person").addEventListener("click", ()=>{
  const name = prompt("Member name (1–2 letters)");
  if(!name) return;
  const tag = document.createElement("div");
  tag.className = "avatar small";
  tag.textContent = name.slice(0,2).toUpperCase();
  $("#people").insertBefore(tag, $("#add-person"));
});

/* ---------- Upgrade ---------- */
$("#upgrade-go").addEventListener("click", ()=> alert("Pro features are coming soon!") );

/* ---------- Init ---------- */
applyTheme();
applySidebar();
save();
