// 프로젝트를 추가/수정할 때는 이 배열만 편집하세요.
// category: design, web, event, sns, editorial, archive
// 이미지를 저장소의 img 폴더에 두고 "img/파일명.jpg" 경로를 넣으면 됩니다.
const localImageRoot = window.location.hostname.endsWith('github.io') ? '/portfolio/img/' : 'img/';
const projects = [
  { category:'design', title:'웹디자인 01', detail:'웹 디자인 · 비주얼 구성', image:`${localImageRoot}home_01.jpg` },
  { category:'design', title:'웹디자인 02', detail:'웹 디자인 · 비주얼 구성', image:`${localImageRoot}home_02.jpg` },
  { category:'design', title:'웹디자인 03', detail:'웹 디자인 · 비주얼 구성', image:`${localImageRoot}home_03.jpg` },
  { category:'design', title:'웹디자인 04', detail:'웹 디자인 · 비주얼 구성', image:`${localImageRoot}home_04.jpg` },
  { category:'design', title:'웹디자인 05', detail:'웹 디자인 · 비주얼 구성', image:`${localImageRoot}home_05.jpg` },
  { category:'design', title:'웹디자인 06', detail:'웹 디자인 · 비주얼 구성', image:`${localImageRoot}home_06.jpg` },
  { category:'web', title:'홈페이지 랜딩페이지', detail:'컨텐츠 기획 · 디자인 · 퍼블리싱', image:`${localImageRoot}landing_01.jpg` },
  { category:'web', title:'성형외과 이벤트 랜딩페이지', detail:'컨텐츠 기획 · 디자인 · 퍼블리싱', image:`${localImageRoot}landing_02.jpg` },
  { category:'web', title:'성형외과 이벤트 랜딩페이지', detail:'컨텐츠 기획 · 디자인 · 퍼블리싱', image:`${localImageRoot}landing_03.jpg` },
  { category:'web', title:'성형외과 이벤트 랜딩페이지', detail:'컨텐츠 기획 · 디자인 · 퍼블리싱', image:`${localImageRoot}landing_04.jpg` },
  { category:'web', title:'성형외과 이벤트 랜딩페이지', detail:'컨텐츠 기획 · 디자인 · 퍼블리싱', image:`${localImageRoot}landing_05.jpg` },
  { category:'web', title:'성형외과 이벤트 랜딩페이지', detail:'컨텐츠 기획 · 디자인 · 퍼블리싱', image:`${localImageRoot}landing_06.jpg` },
  { category:'event', title:'성형앱 이마축소 이벤트', detail:'컨텐츠 기획 · 디자인', thumbnail:`${localImageRoot}event_forehead_th.jpg`, image:`${localImageRoot}event_forehead.jpg` },
  { category:'event', title:'성형앱 눈성형 이벤트', detail:'컨텐츠 기획 · 디자인', thumbnail:`${localImageRoot}event_eye_th.jpg`, image:`${localImageRoot}event_eye.jpg` },
  { category:'event', title:'성형앱 코성형 이벤트', detail:'컨텐츠 기획 · 디자인', thumbnail:`${localImageRoot}event_princess_th.jpg`, image:`${localImageRoot}event_princess.jpg` },
  { category:'event', title:'성형앱 안면윤곽 이벤트', detail:'컨텐츠 기획 · 디자인', thumbnail:`${localImageRoot}event_cheekbone_th.jpg`, image:`${localImageRoot}event_cheekbone.jpg` },
  { category:'event', title:'성형앱 코성형 이벤트', detail:'컨텐츠 기획 · 디자인', thumbnail:`${localImageRoot}event_examinee_nose_th.jpg`, image:`${localImageRoot}event_examinee_nose.jpg` },
  { category:'event', title:'성형앱 눈성형 이벤트', detail:'컨텐츠 기획 · 디자인', thumbnail:`${localImageRoot}event_eyewidening_th.jpg`, image:`${localImageRoot}event_eyewidening.jpg` },
  { category:'event', title:'성형앱 코성형 이벤트', detail:'컨텐츠 기획 · 디자인', thumbnail:`${localImageRoot}event_bling_th.jpg`, image:`${localImageRoot}event_bling.jpg` },
  { category:'event', title:'성형앱 안면윤곽 이벤트', detail:'컨텐츠 기획 · 디자인', thumbnail:`${localImageRoot}event_facialcontouring_th.jpg`, image:`${localImageRoot}event_facialcontouring.jpg` },
  { category:'event', title:'성형앱 피부 이벤트', detail:'컨텐츠 기획 · 디자인', thumbnail:`${localImageRoot}event_rejuran_th.jpg`, image:`${localImageRoot}event_rejuran.jpg` },
  { category:'event', title:'성형앱 안면윤곽 이벤트', detail:'컨텐츠 기획 · 디자인', thumbnail:`${localImageRoot}event_T-incision_th.jpg`, image:`${localImageRoot}event_T-incision.jpg` },
  { category:'sns', title:'SNS 콘텐츠 01', detail:'콘텐츠 기획 · 디자인', image:`${localImageRoot}insta_01.jpg` },
  { category:'sns', title:'SNS 콘텐츠 02', detail:'콘텐츠 기획 · 디자인', image:`${localImageRoot}insta_02.jpg` },
  { category:'sns', title:'SNS 콘텐츠 03', detail:'콘텐츠 기획 · 디자인', image:`${localImageRoot}insta_03.jpg` },
  { category:'sns', title:'SNS 콘텐츠 04', detail:'콘텐츠 기획 · 디자인', image:`${localImageRoot}insta_04.jpg` },
  { category:'editorial', title:'뷰티 브랜드 에디토리얼', detail:'이미지 · 타이포그래피 레이아웃', image:'https://images.unsplash.com/photo-1523726491678-bf852e717f6a?auto=format&fit=crop&w=1400&q=85' },
  { category:'editorial', title:'콘텐츠 레이아웃 모음', detail:'편집 디자인 · 비주얼 구성', image:'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1400&q=85' },
  { category:'archive', title:'Beauty visual 01', detail:'Web visual', image:'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=750&q=80' },
  { category:'archive', title:'Beauty visual 02', detail:'Campaign', image:'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=750&q=80' },
  { category:'archive', title:'Beauty visual 03', detail:'Social content', image:'https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?auto=format&fit=crop&w=750&q=80' },
  { category:'archive', title:'Beauty visual 04', detail:'Promotion', image:'https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=750&q=80' },
  { category:'archive', title:'Beauty visual 05', detail:'Web visual', image:'https://images.unsplash.com/photo-1556229010-6c3f2c9ca5f8?auto=format&fit=crop&w=750&q=80' },
  { category:'archive', title:'Beauty visual 06', detail:'Editorial', image:'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=750&q=80' },
  { category:'archive', title:'Beauty visual 07', detail:'Social content', image:'https://images.unsplash.com/photo-1611930022073-b7a4ba5fcccd?auto=format&fit=crop&w=750&q=80' },
  { category:'archive', title:'Beauty visual 08', detail:'Campaign', image:'https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?auto=format&fit=crop&w=750&q=80' }
];

const categoryNames = { design:'DESIGN', web:'WEB', event:'EVENT', sns:'SNS', editorial:'EDITORIAL', archive:'ARCHIVE' };
Object.keys(categoryNames).forEach(category => {
  const list = projects.filter(project => project.category === category);
  const target = document.querySelector(`[data-projects="${category}"]`);
  if (!target) return;
  target.innerHTML = list.map((project,index) => `
    <article class="project-card" tabindex="0" role="button" aria-label="${project.title} 크게 보기" data-title="${project.title}" data-category="${category}" data-image="${project.image}">
      <div class="project-image"><img src="${project.thumbnail || project.image}" alt="${project.title}" loading="lazy"></div>
      <div class="project-caption"><div><h3>${project.title}</h3><p>${project.detail}</p></div><span class="project-no">${categoryNames[category]} / ${String(index+1).padStart(2,'0')}</span></div>
    </article>`).join('');
  const count = document.querySelector(`[data-count="${category}"]`);
  if (count) count.textContent = `${String(list.length).padStart(2,'0')} ${category === 'archive' ? 'CUTS' : 'PROJECTS'}`;
});

document.querySelector('#year').textContent = new Date().getFullYear();
document.addEventListener('contextmenu', event => event.preventDefault());
document.addEventListener('dragstart', event => {
  if (event.target instanceof HTMLImageElement) event.preventDefault();
});
const menuButton = document.querySelector('.menu-btn');
const nav = document.querySelector('.nav');
menuButton.addEventListener('click',()=>{const open=menuButton.getAttribute('aria-expanded')==='true';menuButton.setAttribute('aria-expanded',String(!open));nav.classList.toggle('open',!open)});
nav.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{menuButton.setAttribute('aria-expanded','false');nav.classList.remove('open')}));
const lightbox=document.querySelector('.lightbox');
const lightboxImage=lightbox.querySelector('img');
function openProject(card){
  lightbox.classList.toggle('is-scrollable',card.dataset.category==='event');
  lightboxImage.onload=()=>{lightbox.scrollTop=0};
  lightboxImage.src=card.dataset.image;
  lightboxImage.alt=card.dataset.title;
  lightbox.showModal();
  lightbox.focus({preventScroll:true});
  lightbox.scrollTop=0;
  requestAnimationFrame(()=>{lightbox.scrollTop=0});
}
document.querySelectorAll('.project-card').forEach(card=>{card.addEventListener('click',()=>openProject(card));card.addEventListener('keydown',event=>{if(event.key==='Enter'||event.key===' '){event.preventDefault();openProject(card)}})});
lightbox.querySelector('.lightbox-close').addEventListener('click',()=>lightbox.close());
lightbox.addEventListener('click',event=>{if(event.target===lightbox)lightbox.close()});
