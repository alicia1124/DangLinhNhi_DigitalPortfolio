// Nội dung rõ dần theo tốc độ cuộn trang
const items=[...document.querySelectorAll('.reveal')];
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
function paint(){
  const h=innerHeight, end=scrollY+h>=document.documentElement.scrollHeight-4;
  const tops=items.map(e=>e.getBoundingClientRect().top-(e._y||0));
  items.forEach((e,i)=>{
    const p=end?1:Math.min(1,Math.max(0,(h-tops[i])/(h*.3)));
    e._y=(1-p)*36;e.style.filter=p<1&&e.offsetHeight<900?`blur(${(1-p)*4}px)`:''; e.style.opacity=.08+.92*p; e.style.transform=p<1?`translateY(${e._y}px)`:'';
  });
}
if(!calm){let wait=false;const ask=()=>{if(!wait){wait=true;requestAnimationFrame(()=>{wait=false;paint()})}};
  addEventListener('scroll',ask,{passive:true});addEventListener('resize',ask);addEventListener('load',ask);paint();}
// Mở danh sách dự án bằng cách chạm (điện thoại)
const drop=document.querySelector('.drop'), btn=drop.querySelector('button');
btn.onclick=()=>btn.setAttribute('aria-expanded',drop.classList.toggle('open'));
addEventListener('click',e=>{if(!drop.contains(e.target)){drop.classList.remove('open');btn.setAttribute('aria-expanded',false)}});
// Bấm vào ảnh để phóng to
document.querySelectorAll('.sheet img').forEach(img=>img.onclick=()=>{
  const z=document.createElement('div');z.className='zoom';z.innerHTML=`<img src="${img.getAttribute('src')}" alt="">`;
  z.onclick=()=>z.remove();document.body.append(z);
});
addEventListener('keydown',e=>{if(e.key==='Escape'){document.querySelector('.zoom')?.remove();drop.classList.remove('open')}});
// Tuyết rơi nhẹ
const snow=document.querySelector('.snow');
for(let i=0;i<18;i++){const f=document.createElement('i');f.textContent=i%3?'♡':'✿';
  f.style.cssText=`left:${Math.random()*96}%;font-size:${8+Math.random()*9}px;animation-duration:${14+Math.random()*16}s;animation-delay:-${Math.random()*30}s`;snow.append(f);}

// Thanh tiến độ cuộn
const bar=document.querySelector('.progress');
const prog=()=>bar.style.transform=`scaleX(${scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight)})`;
addEventListener('scroll',prog,{passive:true});prog();
// Số đếm tăng dần, biểu đồ và thanh kỹ năng chạy khi cuộn tới
if(!calm&&'IntersectionObserver' in window){
  document.documentElement.classList.add('js');
  const io=new IntersectionObserver(es=>es.forEach(x=>{
    if(!x.isIntersecting)return; io.unobserve(x.target); x.target.classList.add('on');
    const n=x.target.querySelector('[data-count]'); if(!n)return;
    const end=+n.dataset.count, t0=performance.now();
    const step=t=>{const p=Math.max(0,Math.min(1,(t-t0)/1200));n.textContent=Math.round(end*p);if(p<1)requestAnimationFrame(step)};
    n.textContent=0;requestAnimationFrame(step);
  }),{threshold:.25});
  document.querySelectorAll('.anim,.stat').forEach(e=>io.observe(e));
}

// Dấu chân mèo theo con trỏ
let last=0;
if(!calm)addEventListener('pointermove',e=>{if(e.pointerType!=='mouse'||e.timeStamp-last<140)return;last=e.timeStamp;
  const s=document.createElement('span');s.className='spark';s.textContent='🐾';s.style.left=e.clientX+10+'px';s.style.top=e.clientY+10+'px';document.body.append(s);setTimeout(()=>s.remove(),1000);});
document.querySelector('.peek').onclick=()=>scrollTo({top:0,behavior:calm?'auto':'smooth'});
// Màn hình hẹp: thu cả cảnh để thấy đủ cây thông
if(innerWidth<600)document.querySelector('.scene')?.setAttribute('preserveAspectRatio','xMidYMax meet');
