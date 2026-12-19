/* ACCELION Homepage V2 — navigation and motion */
const toggle=document.querySelector('.menu');
const nav=document.querySelector('#nav');
const dropdowns=[...document.querySelectorAll('.nav-dropdown')];
const mobile=()=>window.matchMedia('(max-width:950px)').matches;
const header=document.querySelector('.header');
const setPointer=dropdown=>{const trigger=dropdown.querySelector('.nav-link');const mega=dropdown.querySelector('.mega');if(!trigger||!mega||mobile())return;const box=trigger.getBoundingClientRect();const menu=mega.getBoundingClientRect();mega.style.setProperty('--menu-pointer',Math.max(24,Math.min(menu.width-24,box.left+box.width/2-menu.left))+'px')};
dropdowns.forEach(d=>{d.addEventListener('mouseenter',()=>setPointer(d));d.addEventListener('focusin',()=>setPointer(d))});
const closeMenu=()=>{nav.classList.remove('open');toggle.setAttribute('aria-expanded','false');dropdowns.forEach(d=>d.classList.remove('is-open'))};
toggle.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open))});
nav.querySelectorAll('a').forEach(link=>link.addEventListener('click',event=>{
 const dropdown=link.parentElement.closest('.nav-dropdown');
 if(mobile()&&link.classList.contains('nav-link')&&dropdown){event.preventDefault();dropdowns.forEach(d=>{if(d!==dropdown)d.classList.remove('is-open')});dropdown.classList.toggle('is-open');return;}
 closeMenu();
}));
document.addEventListener('keydown',event=>{if(event.key==='Escape')closeMenu()});
document.addEventListener('click',event=>{if(!event.target.closest('.header'))closeMenu()});
const reduceMotion=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const animated=[...document.querySelectorAll('.section .card,.section .step,.section h2')];
if(!reduceMotion&&window.gsap&&window.ScrollTrigger){
 gsap.registerPlugin(ScrollTrigger);
 animated.forEach((el,index)=>gsap.from(el,{y:32,opacity:0,duration:.75,ease:'power2.out',scrollTrigger:{trigger:el,start:'top 92%',once:true},delay:(index%3)*.055}));
 gsap.from('.hero h1,.hero .eyebrow,.hero p,.hero .actions',{y:25,opacity:0,duration:.85,stagger:.12,ease:'power2.out',clearProps:'all'});
}else if(!reduceMotion&&'IntersectionObserver' in window){
 const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('is-visible');observer.unobserve(entry.target)}}),{threshold:.08});
 animated.forEach(el=>{el.classList.add('reveal-v3');observer.observe(el)});
}
