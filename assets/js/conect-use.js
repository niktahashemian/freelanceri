
    function setupToggle(tId, pId){
  const t=document.getElementById(tId), p=document.getElementById(pId);
  t.addEventListener('click',()=>{
    const open=p.classList.contains('open');
    document.querySelectorAll('.panel').forEach(x=>x.classList.remove('open'));
    document.querySelectorAll('.toggle').forEach(x=>x.setAttribute('aria-expanded','false'));
    if(!open){p.classList.add('open');t.setAttribute('aria-expanded','true');}
  });
}
document.addEventListener('click',e=>{
  if(!e.target.closest('.panel')&&!e.target.closest('.toggle')){
    document.querySelectorAll('.panel').forEach(x=>x.classList.remove('open'));
    document.querySelectorAll('.toggle').forEach(x=>x.setAttribute('aria-expanded','false'));
  }
});
document.addEventListener('keydown',e=>{
  if(e.key==="Escape"){
    document.querySelectorAll('.panel').forEach(x=>x.classList.remove('open'));
    document.querySelectorAll('.toggle').forEach(x=>x.setAttribute('aria-expanded','false'));
  }
});
setupToggle('tFreelancer','pFreelancer');
setupToggle('tEmployer','pEmployer');
const slider = document.querySelector('.slider');
const slides = document.querySelectorAll('.slide');
const prevBtn = document.querySelector('.slider-arrow-left');
const nextBtn = document.querySelector('.slider-arrow-right');

let index = 0;

function showSlide() {
  const slideWidth = slides[0].clientWidth;
  slider.style.transform = `translateX(${-index * slideWidth}px)`;
}

nextBtn.addEventListener('click', () => {
  if (index < slides.length - 1) {
    index++;
  } else {
    index = 0; // برگرد به اول
  }
  showSlide();
});

prevBtn.addEventListener('click', () => {
  if (index > 0) {
    index--;
  } else {
    index = slides.length - 1; // برو آخر
  }
  showSlide();
});

window.addEventListener('resize', showSlide);

setupToggle('tFreelancer','pFreelancer');
setupToggle('tEmployer','pEmployer');
    // Minimal client-side validation + demo submit (replace with your endpoint)
    const f = document.getElementById('contactForm');
    const toast = document.getElementById('toast');

    function showToast(msg, ok=true){
      toast.textContent = msg;
      toast.className = 'toast ' + (ok ? 'ok' : 'err');
      toast.style.display = 'block';
      setTimeout(()=> toast.style.display = 'none', 4000);
    }

    f.addEventListener('submit', async (e)=>{
      e.preventDefault();
      // honeypot
      if(document.getElementById('website').value){ return; }
      const data = Object.fromEntries(new FormData(f).entries());
      // basic checks
      if(!data.name || !data.email || !data.topic || !data.message){
        showToast('لطفاً موارد ستاره‌دار را کامل کنید.', false); return;
      }
      if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)){
        showToast('ایمیل معتبر نیست.', false); return;
      }
      try{
        // Replace URL with your backend endpoint
        // const res = await fetch('/api/contact', {method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify(data)});
        // if(!res.ok) throw new Error('شبکه در دسترس نیست');
        // const json = await res.json();
        await new Promise(r=>setTimeout(r, 600)); // demo
        showToast('پیام شما با موفقیت ارسال شد. متشکریم!');
        f.reset();
      }catch(err){
        showToast('ارسال ناموفق بود. لطفاً دوباره تلاش کنید.', false);
      }
    });
