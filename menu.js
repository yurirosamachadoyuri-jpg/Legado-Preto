// menu.js — controla o menu responsivo e acessibilidade
(function(){
  const header = document.querySelector('header');
  const menu = header.querySelector('.menu');
  const burger = header.querySelector('.hamburger');

  // Overlay para mobile
  let overlay = document.querySelector('.menu-overlay');
  if(!overlay){
    overlay = document.createElement('div');
    overlay.className = 'menu-overlay';
    document.body.appendChild(overlay);
  }

  function closeMenu(){
    menu.classList.remove('active');
    burger.classList.remove('open');
    burger.setAttribute('aria-expanded','false');
    overlay.classList.remove('active');
    document.body.style.overflow='auto';
  }
  function openMenu(){
    menu.classList.add('active');
    burger.classList.add('open');
    burger.setAttribute('aria-expanded','true');
    overlay.classList.add('active');
    document.body.style.overflow='hidden';
  }

  burger.addEventListener('click', ()=>{
    const isOpen = menu.classList.contains('active');
    isOpen ? closeMenu() : openMenu();
  });

  // Fecha ao clicar fora
  overlay.addEventListener('click', closeMenu);

  // Fecha com Esc
  document.addEventListener('keydown', (e)=>{
    if(e.key === 'Escape') closeMenu();
  });

  // Garante layout ao redimensionar: desktop mostra menu sem overlay/hamburger aberto
  const mq = window.matchMedia('(min-width: 901px)');
  function handleResize(){
    if(mq.matches){
      // desktop/tablet grande
      menu.classList.remove('active');
      overlay.classList.remove('active');
      document.body.style.overflow='auto';
    }
  }
  mq.addEventListener('change', handleResize);
  handleResize();
})();
