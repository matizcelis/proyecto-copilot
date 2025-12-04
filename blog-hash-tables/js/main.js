// Pequeño script para tema (claro/oscuro) y toques dinámicos
(function(){
  const toggle = document.getElementById('theme-toggle');
  if(!toggle) return;

  // Inicializar según preferencia guardada
  const saved = localStorage.getItem('theme');
  if(saved === 'dark') document.documentElement.classList.add('dark');

  toggle.addEventListener('click', ()=>{
    const isDark = document.documentElement.classList.toggle('dark');
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
    toggle.textContent = isDark ? '☀️ Claro' : '🌙 Tema';
  });

  // Pequeña animación: añadir clase para revelar elementos al cargar
  window.addEventListener('load', ()=>{
    document.querySelectorAll('.post-card, .post-article').forEach((el,i)=>{
      el.style.transition = 'transform .36s ease, opacity .36s ease';
      el.style.transform = 'translateY(6px)';
      el.style.opacity = '0';
      setTimeout(()=>{ el.style.transform='translateY(0)'; el.style.opacity='1'; }, 80 * i);
    });
  });
})();
