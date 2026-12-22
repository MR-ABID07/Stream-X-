document.querySelectorAll('.menu-toggle').forEach(btn=>btn.addEventListener('click',()=>document.querySelector('.topbar nav')?.classList.toggle('nav-open')));
document.querySelectorAll('.reveal').forEach((el,i)=>{el.style.setProperty('--reveal-delay',`${Math.min(i,5)*90}ms`);});
const year=document.getElementById('year');if(year)year.textContent=new Date().getFullYear();
