// Mobile menu
const burger = document.querySelector('.burger');
const menu = document.querySelector('.menu');
if (burger){
  burger.addEventListener('click', ()=> menu.classList.toggle('open'));
}

// Active nav link based on data-page
const currentPage = document.body.dataset.page;
document.querySelectorAll('.menu a').forEach(a=>{
  if(a.dataset.page === currentPage){ a.classList.add('active'); }
});

// Simple reveal-on-scroll
const observer = new IntersectionObserver((entries)=>{
  entries.forEach(e=>{
    if(e.isIntersecting){ e.target.classList.add('show'); }
  });
},{ threshold:.16 });
document.querySelectorAll('.reveal').forEach(el=> observer.observe(el));

// Ticker duplicate for seamless loop
const track = document.querySelector('.ticker .track');
if (track){
  track.innerHTML = track.innerHTML + track.innerHTML;
}

// Fake search (filters cards by text)
const searchInput = document.querySelector('.search input');
if (searchInput){
  searchInput.addEventListener('input', (e)=>{
    const q = e.target.value.toLowerCase();
    document.querySelectorAll('.card').forEach(card=>{
      const text = card.innerText.toLowerCase();
      card.style.display = text.includes(q) ? '' : 'none';
    });
  });
}