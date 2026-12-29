/* phone menu, shared by every page */
{
const nav=document.getElementById('nav'),burger=document.getElementById('burger');
const set=o=>{nav.classList.toggle('open',o);burger.setAttribute('aria-expanded',o);burger.setAttribute('aria-label',o?'Close menu':'Open menu')};
burger.addEventListener('click',()=>set(!nav.classList.contains('open')));
document.addEventListener('click',e=>{if(e.target.closest('.menu a')||!e.target.closest('#nav'))set(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){set(false);burger.focus()}});
}
