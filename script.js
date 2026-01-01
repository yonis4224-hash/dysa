document.addEventListener('DOMContentLoaded', ()=> {
  const cards = document.querySelectorAll('.movie-card');
  const modal = document.getElementById('modal');
  const modalImage = document.getElementById('modalImage');
  const modalTitle = document.getElementById('modalTitle');
  const modalMeta = document.getElementById('modalMeta');
  const modalCast = document.getElementById('modalCast');
  const modalDesc = document.getElementById('modalDesc');
  const modalClose = document.getElementById('modalClose');
  const hero = document.getElementById('hero');
  const menuToggle = document.getElementById('menuToggle');
  const mainNav = document.getElementById('mainNav');
  const resetCover = document.getElementById('resetCover');

  // Menu toggle (mobile)
  menuToggle.addEventListener('click', (e)=>{
    e.stopPropagation();
    mainNav.classList.toggle('open');
  });
  // close menu when clicking outside
  document.addEventListener('click', (e)=>{
    if (!mainNav.contains(e.target) && mainNav.classList.contains('open')) {
      mainNav.classList.remove('open');
    }
  });

  // Load saved cover from localStorage (إن وُجد)
  try {
    const savedCover = localStorage.getItem('dysaflix-cover');
    if (savedCover) {
      hero.style.setProperty('--hero-bg', `url("${savedCover}")`);
      hero.classList.add('with-bg');
    }
  } catch (e) {
    console.warn('LocalStorage unavailable:', e);
  }

  function setSiteCover(imgSrc){
    // ضع الصورة كخلفية للـ hero مع تأثير شفاف مظلم
    hero.style.setProperty('--hero-bg', `url("${imgSrc}")`);
    hero.classList.add('with-bg');
    // خزّن المصغّر في التخزين ليبقى بعد إعادة التحميل
    try {
      localStorage.setItem('dysaflix-cover', imgSrc);
    } catch (e) {
      console.warn('LocalStorage not available:', e);
    }
  }

  function clearSiteCover(){
    hero.style.setProperty('--hero-bg', `none`);
    hero.classList.remove('with-bg');
    try {
      localStorage.removeItem('dysaflix-cover');
    } catch (e) {
      console.warn('LocalStorage not available:', e);
    }
  }

  resetCover.addEventListener('click', (e)=>{
    e.stopPropagation();
    clearSiteCover();
  });

  cards.forEach(card => {
    const imgEl = card.querySelector('img');

    // عند النقر على زر "استخدام كغلاف للموقع"
    const setCoverBtn = card.querySelector('.set-cover-btn');
    setCoverBtn.addEventListener('click', (e)=>{
      e.stopPropagation();
      const img = imgEl.src;
      setSiteCover(img);
    });

    // عند النقر على زر التفاصيل افتح المودال
    card.querySelector('.details-btn').addEventListener('click', (e)=>{
      e.stopPropagation();
      const img = imgEl.src;
      const title = card.dataset.title || card.querySelector('h3').innerText;
      const cast = card.dataset.cast || '';
      const desc = card.dataset.desc || '';
      const meta = card.querySelector('.meta') ? card.querySelector('.meta').innerText : '';

      modalImage.src = img;
      modalImage.alt = `غلاف ${title}`;
      modalTitle.innerText = title;
      modalMeta.innerText = meta;
      modalCast.innerText = `الممثلون: ${cast}`;
      modalDesc.innerText = desc;

      modal.classList.remove('hidden');
      modal.setAttribute('aria-hidden','false');
    });

    // إذا نقر المستخدم على الصورة نفسها (اختيار سريع) اجعلها غلافاً
    imgEl.addEventListener('click', (e)=>{
      e.stopPropagation();
      setSiteCover(imgEl.src);
    });

    // أيضاً إذا نقر المستخدم على البطاقة نفسها بزر الفأرة نفتح التفاصيل
    card.addEventListener('click', ()=>{
      card.querySelector('.details-btn').click();
    });
  });

  modalClose.addEventListener('click', ()=> {
    modal.classList.add('hidden');
    modal.setAttribute('aria-hidden','true');
  });

  // إغلاق بالنقر خارج النافذة
  modal.addEventListener('click', (e)=>{
    if(e.target === modal){
      modal.classList.add('hidden');
      modal.setAttribute('aria-hidden','true');
    }
  });
});