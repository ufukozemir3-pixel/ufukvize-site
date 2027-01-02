window.formGonder=async(url,d)=>{if(!url)throw 0;const c=new AbortController(),t=setTimeout(()=>c.abort(),25000);try{const r=await fetch(url,{method:'POST',body:JSON.stringify(d),signal:c.signal});if(!(await r.json()).ok)throw 0}finally{clearTimeout(t)}};
window.telOk=s=>{const n=s.replace(/\D/g,'');return n.length>=10&&n.length<=15};
{const HATA='Gönderilemedi. Yazdıklarınız formda duruyor, biraz sonra yeniden deneyin ya da Instagram\'dan @ufukvizedanismanlik hesabına yazın.',$=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const nav=$('.nav'),mb=$('.mb'),menu=a=>{nav.classList.toggle('open',a);mb.setAttribute('aria-expanded',a);mb.textContent=a?'Kapat':'Menü'};
if(mb){mb.addEventListener('click',()=>menu(!nav.classList.contains('open')));document.addEventListener('click',e=>{if(nav.classList.contains('open')&&(e.target.closest('.lk')||!e.target.closest('.nav')))menu(false)});document.addEventListener('keydown',e=>{if(e.key=='Escape')menu(false)})}
/* ülke pencereleri */
const p=$$('.pen a');p.forEach(a=>{const f=()=>p.forEach(b=>b.classList.toggle('on',b==a));a.addEventListener('pointerenter',e=>{if(e.pointerType=='mouse')f()});a.addEventListener('focus',f)});
/* ay seçici */
const av=$('#ayv');if(av){const d=JSON.parse(av.textContent),g=$$('.ays button'),o=$('#ayo');g.forEach(b=>b.addEventListener('click',()=>{g.forEach(x=>x.setAttribute('aria-pressed',x==b));o.innerHTML=d[b.dataset.ay]}))}
/* süreç çizgisi */
const yol=$('#yol');if(yol){const u=$('#ucak'),iz=$('#iz'),rm=matchMedia('(prefers-reduced-motion:reduce)').matches;let q=0;const f=()=>{q=0;const r=yol.getBoundingClientRect(),dik=innerWidth<=620,x=rm?1:Math.max(0,Math.min(1,dik?(innerHeight*.6-r.top)/r.height:(innerHeight*.95-r.top)/(innerHeight*.6)))*100+'%';iz.style.cssText=dik?'height:'+x:'width:'+x;u.style.cssText=dik?'top:'+x:'left:min('+x+',100% - 26px)'};if(rm)iz.style.width='100%';addEventListener('scroll',()=>{q||=requestAnimationFrame(f)},{passive:true});addEventListener('resize',f);f()}
const fr=$('#iform');if(fr){const q=new URLSearchParams(location.search),u=q.get('ulke');if(q.get('hizmet')=='rapor')$('#fhi').value='Dosya Risk Raporu';if(u)[...$('#ful').options].forEach(o=>{if(o.text==u)o.selected=true});
$('#ftel').addEventListener('input',e=>e.target.setCustomValidity(telOk(e.target.value)?'':'Alan koduyla birlikte telefon numaranızı yazın.'));
fr.addEventListener('submit',async e=>{e.preventDefault();const v=i=>$('#'+i).value.trim(),b=fr.querySelector('button'),m=$('#fok');if(!telOk(v('ftel')))return;const d={ad:v('fad'),tel:v('ftel'),ulke:v('ful'),zaman:v('fta'),ara:v('far'),mesaj:['İstediği hizmet: '+v('fhi'),v('fme')].filter(Boolean).join('\n\n'),web:v('fweb')};b.disabled=true;b.textContent='Gönderiliyor';m.hidden=true;
try{await formGonder(fr.dataset.url,d);m.textContent='Bilgileriniz bize ulaştı. En kısa sürede sizi arayacağız.';fr.reset()}catch{m.textContent=HATA}
m.hidden=false;b.disabled=false;b.textContent='Beni arayın'})}
/* KVKK talebi */
const kf=$('#kform');if(kf){const v=i=>$('#'+i).value.trim(),t=$('#ktel');t.addEventListener('input',()=>t.setCustomValidity(telOk(t.value)?'':'Alan koduyla birlikte telefon numaranızı yazın.'));
kf.addEventListener('submit',async e=>{e.preventDefault();if(!telOk(v('ktel')))return;const b=kf.querySelector('button'),m=$('#kok');b.disabled=true;b.textContent='Gönderiliyor';m.hidden=true;
try{await formGonder(kf.dataset.url,{ad:v('kad'),tel:v('ktel'),ulke:'KVKK talebi',zaman:'',ara:v('kko'),mesaj:v('kme'),web:v('kweb')});m.textContent='Talebiniz bize ulaştı. En geç 30 gün içinde yanıtlarız.';kf.reset()}catch{m.textContent=HATA}
m.hidden=false;b.disabled=false;b.textContent='Talebimi gönder'})}}
