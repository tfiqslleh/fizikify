/* FIZIKIFY experiment catalog (Fizik KSSM Tingkatan 4 & 5 / Physics KSSM Form 4 & 5).
   Each experiment: { en, ms, id?, den?, dms? }. Give an entry an id once experiments/<id>.html exists. */
window.FZ = window.FZ || {};

/* ---------- Language (shared by every page) ---------- */
FZ.getLang = function(){
  try { const q = new URLSearchParams(location.search).get('lang'); if (q === 'ms' || q === 'en') return q; } catch(e){}
  try { const v = localStorage.getItem('fizikify-lang'); if (v === 'ms' || v === 'en') return v; } catch(e){}
  return 'en';
};
FZ.setLang = function(l){ try { localStorage.setItem('fizikify-lang', l); } catch(e){} document.documentElement.lang = l === 'ms' ? 'ms' : 'en'; };
/* Fill every [data-i18n] element from a dictionary {en:{key:..}, ms:{key:..}} */
FZ.applyText = function(dict, lang){
  document.querySelectorAll('[data-i18n]').forEach(el => { const t = dict[lang][el.dataset.i18n]; if (t != null) el.innerHTML = t; });
  document.querySelectorAll('[data-i18n-aria]').forEach(el => { const t = dict[lang][el.dataset.i18nAria]; if (t != null) el.setAttribute('aria-label', t); });
};

const X = (en, ms, id, den, dms) => ({en, ms, id, den, dms});
FZ.CAT = [
  { en:'Form 4', ms:'Tingkatan 4', chapters:[
    { n:1, en:'Measurement', ms:'Pengukuran', ex:[
      X('Simple Pendulum','Bandul Ringkas','simple-pendulum','Length vs period. Find g from a T²–l graph.','Panjang melawan tempoh. Tentukan g daripada graf T² melawan l.'),
      X('Physical quantities & units','Kuantiti fizik dan unit'), X('Scientific investigation','Penyiasatan saintifik')]},
    { n:2, en:'Force and Motion I', ms:'Daya dan Gerakan I', ex:[
      X('Linear motion (ticker timer)','Gerakan linear (jangka masa detik)','ticker-timer','Dots on a 50 Hz tape, tape charts, velocity and acceleration.','Titik pada pita detik 50 Hz, carta pita, halaju dan pecutan.'), X('Graphs of linear motion','Graf gerakan linear','linear-motion-graphs','Displacement–time, velocity–time and acceleration–time graphs with a car, motorcycle or lorry.','Graf sesaran–masa, halaju–masa dan pecutan–masa dengan kereta, motosikal atau lori.'), X('Free fall','Gerakan jatuh bebas'),
      X('Inertia','Inersia','inertia','Inertia balance (T² against m), the tablecloth trick and a braking bus with a seat belt.','Imbangan inersia (T² melawan m), helah alas meja dan bas yang membrek dengan tali pinggang keledar.'), X('Momentum & collisions','Momentum dan perlanggaran','momentum-collisions','Conservation of momentum with elastic collisions, sticking collisions and spring explosions.','Keabadian momentum dengan perlanggaran kenyal, perlanggaran tak kenyal dan letupan.'), X('Force, F = ma','Daya, F = ma'), X('Impulse & impulsive force','Impuls dan daya impuls'), X('Weight','Berat')]},
    { n:3, en:'Gravitation', ms:'Kegravitian', ex:[
      X('Newton’s Universal Law of Gravitation','Hukum Kegravitian Semesta Newton'), X('Kepler’s Laws','Hukum Kepler'), X('Man-made satellites & escape velocity','Satelit buatan manusia dan halaju lepas')]},
    { n:4, en:'Heat', ms:'Haba', ex:[
      X('Thermal equilibrium','Keseimbangan terma'), X('Specific heat capacity','Muatan haba tentu'), X('Specific latent heat','Haba pendam tentu'),
      X('Boyle’s Law','Hukum Boyle'), X('Charles’ Law','Hukum Charles'), X('Gay-Lussac’s Law','Hukum Gay-Lussac')]},
    { n:5, en:'Waves', ms:'Gelombang', ex:[
      X('Barton’s Pendulum','Bandul Barton','bartons-pendulum','Damping and resonance with a driver pendulum.','Pelembapan dan resonans dengan bandul pemacu.'),
      X('Reflection of waves','Pantulan gelombang'), X('Refraction of waves','Pembiasan gelombang'), X('Diffraction of waves','Pembelauan gelombang'),
      X('Interference of waves','Interferens gelombang'), X('Electromagnetic waves','Gelombang elektromagnet')]},
    { n:6, en:'Light and Optics', ms:'Cahaya dan Optik', ex:[
      X('Refraction of light & Snell’s Law','Pembiasan cahaya dan Hukum Snell'), X('Total internal reflection','Pantulan dalam penuh'), X('Thin lenses','Kanta nipis'), X('Spherical mirrors','Cermin sfera')]},
  ]},
  { en:'Form 5', ms:'Tingkatan 5', chapters:[
    { n:1, en:'Force and Motion II', ms:'Daya dan Gerakan II', ex:[
      X('Resultant force','Daya paduan'), X('Resolution of forces','Leraian daya'), X('Forces in equilibrium','Keseimbangan daya'), X('Elasticity (Hooke’s Law)','Kekenyalan (Hukum Hooke)')]},
    { n:2, en:'Pressure', ms:'Tekanan', ex:[
      X('Pressure in liquids','Tekanan dalam cecair'), X('Atmospheric pressure','Tekanan atmosfera'), X('Gas pressure','Tekanan gas'),
      X('Pascal’s Principle','Prinsip Pascal'), X('Archimedes’ Principle','Prinsip Archimedes'), X('Bernoulli’s Principle','Prinsip Bernoulli')]},
    { n:3, en:'Electricity', ms:'Elektrik', ex:[
      X('Electric field','Medan elektrik'), X('Ohm’s Law','Hukum Ohm'), X('Resistance of a wire','Rintangan dawai'), X('Series & parallel circuits','Litar bersiri dan selari'),
      X('E.m.f. & internal resistance','D.g.e. dan rintangan dalam'), X('Electrical energy & power','Tenaga dan kuasa elektrik')]},
    { n:4, en:'Electromagnetism', ms:'Keelektromagnetan', ex:[
      X('Force on a current-carrying conductor','Daya ke atas konduktor pembawa arus'), X('Electromagnetic induction','Aruhan elektromagnet'), X('Transformer','Transformer')]},
    { n:5, en:'Electronics', ms:'Elektronik', ex:[
      X('Thermionic emission & cathode ray oscilloscope','Pancaran termion dan osiloskop sinar katod'), X('Semiconductor diode & rectification','Diod semikonduktor dan rektifikasi'), X('Transistor','Transistor')]},
    { n:6, en:'Nuclear Physics', ms:'Fizik Nuklear', ex:[ X('Radioactive decay & half-life','Reputan radioaktif dan separuh hayat'), X('Nuclear energy','Tenaga nuklear')]},
    { n:7, en:'Quantum Physics', ms:'Fizik Kuantum', ex:[ X('Quantum theory of light','Teori kuantum cahaya'), X('Photoelectric effect','Kesan fotoelektrik')]},
  ]},
];
FZ.T = {
  en:{ch:'Ch', soon:'Coming soon', open:'Open now', ready:'Ready'},
  ms:{ch:'Bab', soon:'Akan datang', open:'Sedang dibuka', ready:'Sedia'}
};
/* Ready experiments: [{title, id, desc, form, ch, chTitle}] in the chosen language */
FZ.live = function(lang){
  lang = lang || FZ.getLang(); const out = [];
  FZ.CAT.forEach(F => F.chapters.forEach(C => C.ex.forEach(e => { if (e.id) out.push({title:e[lang], id:e.id, desc:(lang==='ms'?e.dms:e.den)||'', form:F[lang], ch:C.n, chTitle:C[lang]}); })));
  return out;
};
FZ.count = function(){ let all=0, ready=0; FZ.CAT.forEach(F=>F.chapters.forEach(C=>C.ex.forEach(e=>{ all++; if (e.id) ready++; }))); return {all, ready}; };
/* Render the syllabus list into el. prefix = path back to the site root ('' or '../'). current = id of the open experiment. */
FZ.renderCatalog = function(el, prefix, current, lang){
  lang = lang || FZ.getLang(); const T = FZ.T[lang];
  el.innerHTML = FZ.CAT.map(F => `<div><p class="formhead">${F[lang]}</p>${F.chapters.map(C =>
    `<div class="chap"><h4><span>${T.ch} ${C.n}</span>${C[lang]}</h4><div class="exps">${C.ex.map(e => e.id
      ? (e.id===current ? `<span class="exp live">${e[lang]} · ${T.open}</span>` : `<a class="exp live" href="${prefix}experiments/${e.id}.html">${e[lang]}</a>`)
      : `<span class="exp" title="${T.soon}">${e[lang]}</span>`).join('')}</div></div>`).join('')}</div>`).join('');
};
