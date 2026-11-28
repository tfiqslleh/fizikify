/* FIZIKIFY experiment catalog (Physics KSSM Form 4 & 5).
   To add a new experiment: create experiments/<id>.html, then give its entry here an id (third item). */
window.FZ = window.FZ || {};
FZ.CAT = [
  ['Form 4', [
    ['1','Measurement',[['Simple Pendulum','simple-pendulum','Length vs period, find g from a T²–l graph'],['Physical quantities & units'],['Graph analysis']]],
    ['2','Force and Motion I',[['Linear motion (ticker timer)'],['Free fall'],['Inertia'],['Momentum & collisions'],['Impulse'],['Newton’s second law, F = ma'],['Weight']]],
    ['3','Gravitation',[['Newton’s universal law of gravitation'],['Kepler’s laws'],['Satellites & escape velocity']]],
    ['4','Heat',[['Thermal equilibrium'],['Specific heat capacity'],['Specific latent heat'],['Boyle’s law'],['Charles’ law'],['Gay-Lussac’s law']]],
    ['5','Waves',[['Barton’s Pendulum','bartons-pendulum','Damping and resonance with a driver pendulum'],['Reflection of waves'],['Refraction of waves'],['Diffraction'],['Interference'],['Electromagnetic spectrum']]],
    ['6','Light and Optics',[['Refraction & Snell’s law'],['Total internal reflection'],['Thin lenses'],['Spherical mirrors']]],
  ]],
  ['Form 5', [
    ['1','Force and Motion II',[['Resultant force'],['Resolution of forces'],['Forces in equilibrium'],['Elasticity (Hooke’s law)']]],
    ['2','Pressure',[['Pressure in liquids'],['Atmospheric pressure'],['Gas pressure'],['Pascal’s principle'],['Archimedes’ principle'],['Bernoulli’s principle']]],
    ['3','Electricity',[['Electric field'],['Ohm’s law'],['Resistance of a wire'],['Series & parallel circuits'],['E.m.f. & internal resistance'],['Electrical energy & power']]],
    ['4','Electromagnetism',[['Force on a current-carrying conductor'],['Electromagnetic induction'],['Transformer']]],
    ['5','Electronics',[['Thermionic emission & CRO'],['Semiconductor diode & rectification'],['Transistor']]],
    ['6','Nuclear Physics',[['Radioactive decay & half-life'],['Nuclear energy']]],
    ['7','Quantum Physics',[['Quantum theory of light'],['Photoelectric effect']]],
  ]],
];
/* List of ready experiments: [{title,id,desc,form,ch,chTitle}] */
FZ.live = function(){
  const out = [];
  FZ.CAT.forEach(([form, chs]) => chs.forEach(([n, t, ex]) => ex.forEach(e => { if (e[1]) out.push({title:e[0], id:e[1], desc:e[2]||'', form, ch:n, chTitle:t}); })));
  return out;
};
/* Render the full syllabus into el. prefix = path back to site root ('' or '../'). current = id of open experiment. */
FZ.renderCatalog = function(el, prefix, current){
  el.innerHTML = FZ.CAT.map(([f, chs]) => `<div><p class="formhead">${f}</p>${chs.map(([n, t, ex]) =>
    `<div class="chap"><h4><span>Ch ${n}</span>${t}</h4><div class="exps">${ex.map(e => e[1]
      ? (e[1]===current ? `<span class="exp live">${e[0]} · Open now</span>` : `<a class="exp live" href="${prefix}experiments/${e[1]}.html">${e[0]}</a>`)
      : `<span class="exp" title="Coming soon">${e[0]}</span>`).join('')}</div></div>`).join('')}</div>`).join('');
};
