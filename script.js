// 프로젝트를 추가하거나 수정할 때는 아래 목록만 편집하세요.
// image 경로를 본인 이미지 파일로 바꾸면 됩니다. 예: "images/project-01.jpg"
const projects = [
  { title: 'Morrow — 라이프스타일 스토어', category: 'E-commerce', type: '디자인 · 퍼블리싱', image: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1200&q=85' },
  { title: 'Onda — 스킨케어 브랜드', category: 'Brand Website', type: '디자인 · 퍼블리싱', image: 'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=1200&q=85' },
  { title: 'Atelier N — 공간 디자인', category: 'Portfolio', type: '웹디자인', image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=85' },
  { title: 'Daily Objects — 온라인 스토어', category: 'E-commerce', type: '디자인 · 퍼블리싱', image: 'https://images.unsplash.com/photo-1490312278390-ab64016e0aa9?auto=format&fit=crop&w=1200&q=85' },
  { title: 'Serein — 카페 브랜드', category: 'Brand Website', type: '웹디자인', image: 'https://images.unsplash.com/photo-1445116572660-236099ec97a0?auto=format&fit=crop&w=1200&q=85' },
  { title: 'Form & Field — 제품 소개', category: 'Campaign', type: '디자인 · 퍼블리싱', image: 'https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?auto=format&fit=crop&w=1200&q=85' }
];

const projectGrid = document.querySelector('#projectGrid');
projectGrid.innerHTML = projects.map((project, index) => `
  <article class="project-card">
    <a class="project-image" href="#" aria-label="${project.title} 프로젝트 보기">
      <img src="${project.image}" alt="${project.title} 프로젝트 이미지" loading="lazy">
      <span class="project-index">0${index + 1} / ${project.category}</span>
    </a>
    <div class="project-info">
      <div><h3>${project.title}</h3><p>${project.category}</p></div>
      <span class="project-type">${project.type}</span>
    </div>
  </article>
`).join('');

document.querySelector('#year').textContent = new Date().getFullYear();
const menuToggle = document.querySelector('.menu-toggle');
const mainNav = document.querySelector('.main-nav');
menuToggle.addEventListener('click', () => {
  const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
  menuToggle.setAttribute('aria-expanded', String(!isOpen));
  mainNav.classList.toggle('is-open', !isOpen);
});
mainNav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  menuToggle.setAttribute('aria-expanded', 'false');
  mainNav.classList.remove('is-open');
}));
