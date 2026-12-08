(function(){
var H=document.documentElement,D=document,RM=matchMedia('(prefers-reduced-motion: reduce)').matches,FINE=matchMedia('(hover:hover) and (pointer:fine)').matches;
var $=function(s,r){return(r||D).querySelector(s)},$$=function(s,r){return Array.prototype.slice.call((r||D).querySelectorAll(s))};
var S=function(k,v){try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v)}catch(e){return null}};
var SS=function(k,v){try{if(v===undefined)return sessionStorage.getItem(k);sessionStorage.setItem(k,v)}catch(e){return null}};
H.classList.add('js');
// ===== مقدمة سينمائية (مرة واحدة في الجلسة) =====
if(!RM&&!SS('pre')){H.classList.add('hold');var pre=D.createElement('div');pre.className='pre';pre.innerHTML='<div class="pre-in"><span class="pre-s">✦</span><b>د. عائشة العازمي</b><i></i></div>';D.body.appendChild(pre);
 var done=false,go=function(){if(done)return;done=true;pre.classList.add('out');H.classList.remove('hold');SS('pre','1');setTimeout(function(){pre.remove()},1100)};
 setTimeout(go,1500);setTimeout(function(){H.classList.remove('hold')},4000)}
// ===== المظهر واللغة =====
var mq=matchMedia('(prefers-color-scheme: dark)');
function theme(t){S('theme',t);H.dataset.theme=t;H.dataset.eff=t==='auto'?(mq.matches?'dark':'light'):t;
 var b=$('#thb');if(b){var l=H.dataset.lang==='en'?'en':'ar';b.textContent={auto:{ar:'تلقائي',en:'Auto'},light:{ar:'فاتح',en:'Light'},dark:{ar:'غامق',en:'Dark'}}[t][l]}}
function lang(l){S('lang',l);H.lang=l;H.dir=l==='ar'?'rtl':'ltr';H.dataset.lang=l;
 var t=D.body.dataset['t'+l];if(t)D.title=t;
 $$('[data-ph-'+l+']').forEach(function(e){e.placeholder=e.getAttribute('data-ph-'+l)});
 var b=$('#lgb');if(b)b.textContent=l==='ar'?'EN':'عربي';if(H.dataset.theme)theme(H.dataset.theme)}
theme(S('theme')||'auto');lang(S('lang')||'ar');
mq.addEventListener&&mq.addEventListener('change',function(){if(H.dataset.theme==='auto')theme('auto')});
$('#thb').onclick=function(e){var n={auto:'light',light:'dark',dark:'auto'}[H.dataset.theme];
 if(!D.startViewTransition||RM){theme(n);return}
 var x=e.clientX,y=e.clientY,r=Math.hypot(Math.max(x,innerWidth-x),Math.max(y,innerHeight-y));H.classList.add('vt-theme');
 var vt=D.startViewTransition(function(){theme(n)});
 vt.ready.then(function(){H.animate({clipPath:['circle(0px at '+x+'px '+y+'px)','circle('+r+'px at '+x+'px '+y+'px)']},{duration:750,easing:'ease-in-out',pseudoElement:'::view-transition-new(root)'})}).catch(function(){});
 vt.finished.then(function(){H.classList.remove('vt-theme')},function(){H.classList.remove('vt-theme')})};
$('#lgb').onclick=function(){lang(H.lang==='ar'?'en':'ar')};
var m=$('#menu');$('#bg').onclick=function(){m.classList.toggle('open')};
// ===== عناوين كلمة كلمة =====
$$('.hero h1 span,.ph h1 span').forEach(function(sp){if(RM)return;var i=0,g=false,ns=Array.prototype.slice.call(sp.childNodes),hero=!!sp.closest('.hero');sp.textContent='';
 ns.forEach(function(n){if(n.nodeName==='BR'){g=hero;sp.appendChild(n);return}
  n.textContent.split(/\s+/).filter(Boolean).forEach(function(w){var a=D.createElement('span');a.className='w'+(g?' g':'');var b=D.createElement('i');b.textContent=w;b.style.setProperty('--i',i++);a.appendChild(b);sp.appendChild(a);sp.appendChild(D.createTextNode(' '))})})});
// ===== ظهور تدريجي =====
var SEL='.sh,.card,.pub,.ep,.tl li,.gal figure,.quote,.note,.split img,.split>div:last-child,.vids video,.mini img,.soc a,#cf,.stat';
var els=$$(SEL);
if(RM||!('IntersectionObserver' in window)){els.forEach(function(e){e.classList.add('in')})}else{
 var ro=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;ro.unobserve(e.target);var t=e.target._rv||e.target;t.classList.add('in');setTimeout(function(){t.classList.remove('rv')},1900)})},{threshold:.12,rootMargin:'0px 0px -6% 0px'});
 els.forEach(function(e){var sib=Array.prototype.indexOf.call(e.parentNode.children,e);e.style.setProperty('--d',Math.min(sib,6));e.classList.add('rv');var o=e;if(e.matches('.split img')){o=e.parentNode;o._rv=e}ro.observe(o)})}
// ===== كروت: ضوء + ميل =====
$$('.card').forEach(function(c){
 c.addEventListener('mousemove',function(e){var r=c.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;c.style.setProperty('--mx',x+'px');c.style.setProperty('--my',y+'px');
  if(c.tagName==='A'&&!RM){c.style.transform='perspective(900px) rotateX('+(((y/r.height)-.5)*-8)+'deg) rotateY('+(((x/r.width)-.5)*8)+'deg) translateY(-6px)'}});
 c.addEventListener('mouseleave',function(){c.style.transform=''})});
// ===== الهيرو: إضاءة تتبع الماوس + ميل ثلاثي الأبعاد + فقاعات =====
var hero=$('.hero');
if(hero&&!RM&&FINE){var arch=$('.arch',hero),ch=$$('.fchip',hero),dp=[22,-30,26];
 hero.addEventListener('mousemove',function(e){var r=hero.getBoundingClientRect();hero.style.setProperty('--sx',(e.clientX-r.left)+'px');hero.style.setProperty('--sy',(e.clientY-r.top)+'px');
  var x=e.clientX/innerWidth-.5,y=e.clientY/innerHeight-.5;
  if(arch)arch.style.transform='perspective(1000px) rotateY('+(x*-12)+'deg) rotateX('+(y*9)+'deg)';
  ch.forEach(function(c,i){c.style.transform='translate('+x*dp[i%3]*2+'px,'+y*dp[i%3]*2+'px)'})});
 hero.addEventListener('mouseleave',function(){if(arch)arch.style.transform=''})}
if(hero){var sc=D.createElement('div');sc.className='scrl';sc.innerHTML='<i></i>';sc.onclick=function(){var n=hero.nextElementSibling;if(n)n.scrollIntoView({behavior:'smooth'})};hero.appendChild(sc)}
// ===== نجوم متحركة =====
var cv=$('#fx');
if(cv&&!RM){var c=cv.getContext('2d'),W,Hh,P=[],run=true;
 var size=function(){W=cv.width=cv.offsetWidth;Hh=cv.height=cv.offsetHeight};size();addEventListener('resize',size);
 for(var k=0;k<52;k++)P.push({x:Math.random()*W,y:Math.random()*Hh,r:Math.random()*2+.8,v:Math.random()*.4+.12,a:Math.random()*.6+.25,s:Math.random()>.72,t:Math.random()*6});
 new IntersectionObserver(function(es){run=es[0].isIntersecting}).observe(cv.parentNode);
 (function loop(){if(run){c.clearRect(0,0,W,Hh);P.forEach(function(p){p.y-=p.v;p.t+=.02;p.x+=Math.sin(p.t)*.3;if(p.y<-12){p.y=Hh+12;p.x=Math.random()*W}
  c.globalAlpha=p.a*(.6+.4*Math.sin(p.t*2));c.fillStyle=p.s?'#f6d98e':'#fff';c.beginPath();
  if(p.s){var r=p.r*3.2;c.moveTo(p.x,p.y-r);c.lineTo(p.x+r*.28,p.y-r*.28);c.lineTo(p.x+r,p.y);c.lineTo(p.x+r*.28,p.y+r*.28);c.lineTo(p.x,p.y+r);c.lineTo(p.x-r*.28,p.y+r*.28);c.lineTo(p.x-r,p.y);c.lineTo(p.x-r*.28,p.y-r*.28);c.closePath()}else c.arc(p.x,p.y,p.r,0,6.3);c.fill()})}requestAnimationFrame(loop)})()}
// ===== شريط الكلمات: سرعته تتأثر بالتمرير =====
var tr=$('.track'),vel=0,lastY=window.pageYOffset;
if(tr&&!RM){tr.style.animation='none';var x=0,w=0,hv=false,mw=tr.parentNode;var mm=function(){w=tr.scrollWidth/2};mm();addEventListener('load',mm);addEventListener('resize',mm);
 mw.onmouseenter=function(){hv=true};mw.onmouseleave=function(){hv=false};
 (function mq2(){var sp=hv?0:.7+Math.min(Math.abs(vel)*.12,12);x-=sp;if(w&&x<=-w)x+=w;tr.style.transform='translateX('+x+'px)';vel*=.9;requestAnimationFrame(mq2)})()}
// ===== زر الرجوع للأعلى بحلقة تقدم =====
var top=D.createElement('div');top.className='top';top.setAttribute('role','button');top.setAttribute('aria-label','Top');
top.innerHTML='<svg viewBox="0 0 54 54" width="54" height="54"><defs><linearGradient id="tg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e7bd6a"/><stop offset="1" stop-color="#9b6ad8"/></linearGradient></defs><circle class="bgc" cx="27" cy="27" r="24"/><circle class="fg" cx="27" cy="27" r="24"/></svg>↑';
D.body.appendChild(top);top.onclick=function(){scrollTo({top:0,behavior:'smooth'})};var fg=$('.fg',top);
// ===== تمرير: شريط التقدم، الهيدر، الخط الزمني، بارالاكس =====
var prog=$('#prog'),tls=$$('.tl'),pars=$$('.split img,.mini img'),hw=hero&&$('.wrap',hero),tick=false;
function onS(){tick=false;var y=window.pageYOffset,h=H.scrollHeight-innerHeight,p=h>0?Math.min(1,y/h):0;
 D.body.classList.toggle('sc',y>30);if(prog)prog.style.transform='scaleX('+p+')';
 top.classList.toggle('on',y>700);fg.style.strokeDashoffset=150.8*(1-p);
 vel+=y-lastY;lastY=y;
 tls.forEach(function(t){var r=t.getBoundingClientRect();t.style.setProperty('--p',Math.max(0,Math.min(1,(innerHeight*.75-r.top)/r.height)))});
 if(!RM){pars.forEach(function(el){var r=el.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight)return;el.style.translate='0 '+((r.top+r.height/2-innerHeight/2)*-.06)+'px'});
  if(hw&&y<innerHeight){hw.style.translate='0 '+(y*.2)+'px';hw.style.opacity=Math.max(0,1-y/innerHeight*1.15)}}}
addEventListener('scroll',function(){if(!tick){tick=true;requestAnimationFrame(onS)}},{passive:true});onS();
// ===== عدّادات =====
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;io.unobserve(e.target);var t=+e.target.dataset.n,c=0,s=Math.ceil(t/50),p=e.target.dataset.p||'';
 var iv=setInterval(function(){c=Math.min(t,c+s);e.target.textContent=c+p;if(c>=t)clearInterval(iv)},30)})});
$$('[data-n]').forEach(function(n){io.observe(n)});
// ===== معرض صور متطور =====
var lb=$('#lb'),imgs=$$('img.z'),ci=0,tx=0;
lb.innerHTML='<img alt=""><div class="lb-cap"></div><div class="lb-c"></div><button class="lb-x" aria-label="Close">✕</button><button class="lb-p" aria-label="Prev"></button><button class="lb-n" aria-label="Next"></button>';
var li=$('img',lb),lc=$('.lb-cap',lb),ln=$('.lb-c',lb);
function show(i){ci=(i+imgs.length)%imgs.length;var s=imgs[ci];li.style.animation='none';li.offsetWidth;li.style.animation='';li.src=s.src;lc.textContent=s.alt||'';ln.textContent=(ci+1)+' / '+imgs.length;lb.classList.add('on');lb.style.display='flex'}
function hide(){lb.classList.remove('on');lb.style.display=''}
imgs.forEach(function(im,i){im.onclick=function(){show(i)}});
lb.onclick=function(e){if(e.target===lb)hide()};$('.lb-x',lb).onclick=hide;
$('.lb-n',lb).onclick=function(e){e.stopPropagation();show(ci+1)};$('.lb-p',lb).onclick=function(e){e.stopPropagation();show(ci-1)};
lb.addEventListener('touchstart',function(e){tx=e.touches[0].clientX},{passive:true});
lb.addEventListener('touchend',function(e){var d=e.changedTouches[0].clientX-tx;if(Math.abs(d)>50)show(ci+((d<0)===(H.dir==='rtl')?-1:1)*(1))},{passive:true});
D.addEventListener('keydown',function(e){if(!lb.classList.contains('on'))return;if(e.key==='Escape')hide();
 if(e.key==='ArrowLeft'||e.key==='ArrowRight'){var left=e.key==='ArrowLeft',rtl=H.dir==='rtl';show(ci+((left===rtl)?1:-1))}});
// ===== مؤشر مخصص + أزرار مغناطيسية + تموّج =====
if(FINE&&!RM){var ring=D.createElement('div'),dot=D.createElement('div');ring.className='cur';dot.className='cur-dot';D.body.appendChild(ring);D.body.appendChild(dot);
 var mx=-100,my=-100,rx=-100,ry=-100;D.body.classList.add('has-cur');
 addEventListener('mousemove',function(e){mx=e.clientX;my=e.clientY;dot.style.transform='translate('+mx+'px,'+my+'px)';var t=e.target,z=t.closest&&t.closest('img.z'),h=t.closest&&t.closest('a,button,summary,.btn,input,select,textarea,label,.top,.scrl');
  ring.classList.toggle('hov',!!h||!!z);ring.classList.toggle('lbl',!!z&&!lb.classList.contains('on'));if(z)ring.dataset.t=H.lang==='ar'?'تكبير':'Zoom'});
 D.addEventListener('mouseleave',function(){ring.style.opacity=0;dot.style.opacity=0});D.addEventListener('mouseenter',function(){ring.style.opacity='';dot.style.opacity=''});
 (function lp(){rx+=(mx-rx)*.17;ry+=(my-ry)*.17;ring.style.transform='translate('+rx+'px,'+ry+'px)';requestAnimationFrame(lp)})();
 $$('.btn,.fab,.soc a').forEach(function(el){el.addEventListener('mousemove',function(e){var r=el.getBoundingClientRect();el.style.translate=((e.clientX-r.left-r.width/2)*.22)+'px '+((e.clientY-r.top-r.height/2)*.32)+'px'});el.addEventListener('mouseleave',function(){el.style.translate=''})})}
$$('.btn').forEach(function(b){b.addEventListener('click',function(e){var r=b.getBoundingClientRect(),s=D.createElement('span');s.className='rip';s.style.left=(e.clientX-r.left)+'px';s.style.top=(e.clientY-r.top)+'px';b.appendChild(s);setTimeout(function(){s.remove()},750)})});
// ===== فتح الحلقة من الرابط (articles.html#ep2) =====
if(location.hash){var hd=D.querySelector(location.hash);if(hd&&hd.tagName==='DETAILS'){hd.open=true;setTimeout(function(){hd.scrollIntoView({behavior:'smooth',block:'start'})},900)}}
// ===== فيديو واحد في المرة =====
var vs=$$('video');vs.forEach(function(v){v.addEventListener('play',function(){vs.forEach(function(o){if(o!==v)o.pause()})})});
// ===== النماذج -> بريد =====
var MAIL='adraisha@gmail.com';
var f=$('#cf');if(f)f.onsubmit=function(e){e.preventDefault();var d=new FormData(f);
 location.href='mailto:'+MAIL+'?subject='+encodeURIComponent(d.get('t')+' - '+d.get('n'))+'&body='+encodeURIComponent(d.get('m')+'\n\n'+d.get('n')+'\n'+d.get('e'))};
var sf=$('#sf');if(sf)sf.onsubmit=function(e){e.preventDefault();location.href='mailto:'+MAIL+'?subject='+encodeURIComponent('Newsletter / النشرة التربوية')+'&body='+encodeURIComponent(sf.elements[0].value)};
})();
