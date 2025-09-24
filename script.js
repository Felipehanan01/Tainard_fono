// ===== Menu Responsivo =====
const menuToggle = document.getElementById('menu-toggle');
const navUl = document.querySelector('#nav ul');
menuToggle?.addEventListener('click', ()=> navUl.classList.toggle('show'));
document.querySelectorAll('#nav ul li a').forEach(a=> a.addEventListener('click', ()=> navUl.classList.remove('show')));

// Acessibilidade: clique com Enter
document.querySelectorAll('a,button').forEach(el=>{
  el.addEventListener('keydown', (e)=> { if(e.key === 'Enter') el.click() })
});
