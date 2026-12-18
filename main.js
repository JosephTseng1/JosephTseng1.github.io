const toggle=document.querySelector('.menu-toggle');
const links=document.querySelector('#nav-links');
toggle.addEventListener('click',()=>{
 const expanded=toggle.getAttribute('aria-expanded')==='true';
 toggle.setAttribute('aria-expanded', String(!expanded));
 links.classList.toggle('open',!expanded);
});
links.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{
 toggle.setAttribute('aria-expanded','false');
 links.classList.remove('open');
}));
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&links.classList.contains('open')){
  toggle.setAttribute('aria-expanded','false');
  links.classList.remove('open');toggle.focus();
 }
});
