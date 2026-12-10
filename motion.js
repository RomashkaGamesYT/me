(()=>{'use strict';
const reduce=matchMedia('(prefers-reduced-motion: reduce)'),small=matchMedia('(max-width:600px)');
const nodes=[...document.querySelectorAll('.about h2,.project-year,.project-details,.project-links,.contact-actions,.mobile-contact,.number,.page-hero .intro,.price-row h2,.price-row p,.price-value,.price-note,.case-grid h3,.preview-tools,.preview-caption,.preview-original,.page-contact .intro,footer > span')];
const rules=[...document.querySelectorAll('.project,.case-section,.price-row')];
const all=[...new Set([...nodes,...rules])];let active=new Set(),raf=0;
const clamp=x=>Math.max(0,Math.min(1,x)),ease=x=>{x=clamp(x);return x*x*(3-2*x)};
function schedule(){if(!raf&&!reduce.matches)raf=requestAnimationFrame(draw)}
function draw(){raf=0;const h=innerHeight,m=small.matches;const measurements=[...active].map(el=>[el,el.getBoundingClientRect()]);for(const [el,r] of measurements){const p=ease((h*.98-r.top)/(h*.48));if(el.classList.contains('editorial-rule'))el.style.setProperty('--rule-progress',p.toFixed(3));if(el.classList.contains('editorial-motion')){const distance=m?10:22;el.style.setProperty('--editorial-y',((1-p)*distance).toFixed(2)+'px');el.style.setProperty('--editorial-alpha',(.76+.24*p).toFixed(3));if(el.matches('.price-value'))el.style.setProperty('--editorial-x',((1-p)*(m?4:18)).toFixed(2)+'px')}}}
const observer=new IntersectionObserver(entries=>{for(const e of entries){if(e.isIntersecting)active.add(e.target);else{active.delete(e.target);e.target.style.setProperty('--editorial-y','0px');e.target.style.setProperty('--editorial-x','0px');e.target.style.setProperty('--editorial-alpha','1');e.target.style.setProperty('--rule-progress','1')}}schedule()},{rootMargin:'100px 0px'});
function configure(){document.documentElement.classList.toggle('editorial-enabled',!reduce.matches);if(reduce.matches){observer.disconnect();active.clear();if(raf)cancelAnimationFrame(raf);raf=0;return}nodes.forEach(el=>el.classList.add('editorial-motion'));rules.forEach(el=>el.classList.add('editorial-rule'));all.forEach(el=>observer.observe(el));schedule()}
if(!('IntersectionObserver' in window))return;
addEventListener('scroll',schedule,{passive:true});addEventListener('resize',schedule,{passive:true});reduce.addEventListener('change',configure);configure();
})();