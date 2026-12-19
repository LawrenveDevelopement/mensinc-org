(function(){var b=document.getElementById('moreBtn'),p=document.getElementById('morePanel');if(!b||!p)return;
// Utility rows (WMATA Search/SmartTrip style, adapted): Intake + Donate.
if(!p.querySelector('.menu-utility')){var u=document.createElement('div');u.className='menu-utility';
u.innerHTML='<a href="/intake/">Start Intake</a><a href="/donate/">Donate</a>';p.appendChild(u);}
function setIcon(open){b.textContent=open?'\u2715':'\u2630';b.setAttribute('aria-label',open?'Close menu':'Menu');}
setIcon(false);
function close(){p.classList.remove('open');b.setAttribute('aria-expanded','false');setIcon(false);}
b.addEventListener('click',function(e){e.stopPropagation();var open=p.classList.toggle('open');b.setAttribute('aria-expanded',String(open));setIcon(open);});
document.addEventListener('click',function(e){if(!p.contains(e.target)&&e.target!==b)close();});
document.addEventListener('keydown',function(e){if(e.key==='Escape'){close();b.focus();}});
p.addEventListener('click',function(e){if(e.target.closest('a'))close();});
if(location.hash==='#menu-open'){p.classList.add('open');b.setAttribute('aria-expanded','true');setIcon(true);}
})();
