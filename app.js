const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)],fmt=n=>n.toLocaleString('en-US');
const phases=[
 ['الاستقبال','R01','تعطّل استقبال البلاغات',3,5,'ما الذي يحدث إذا توقّف حفظ البلاغات الواردة عبر الهاتف والتطبيق والبوابة؟','اختبار قناة بديلة ومراجعة جاهزية استمرارية الخدمة.','مدة التعطّل الكامل شهريًا. حدّ التحمّل المقترح 30 دقيقة، ويحتاج القياس إلى سجلات توافر الخدمة.'],
 ['التسجيل','R02','خطأ في تسجيل البلاغ وفرزه',4,3,'قد يتسبب خطأ في نوع البلاغ أو موقعه في إحالته إلى الجهة الخطأ.','تطبيق قواعد تحقق للحقول ومراجعة الموقع والتصنيف قبل الحفظ.','نراجع سجل جودة البيانات إذا تجاوزت نسبة البلاغات التي تحتاج إلى تصحيح 5%.'],
 ['الإحالة','R03','إحالة البلاغ إلى فريق غير مختص',4,4,'حتى مع صحة البيانات، قد يستلم البلاغ فريق غير مختص إذا تغيّرت مسؤوليات الفرق.','تحديث توزيع الاختصاصات ومراجعة الحالات الملتبسة وتسجيل إعادة التوجيه.','نراجع سجل الإحالات وقرارات الإرجاع إذا تجاوزت نسبة الإحالات غير الصحيحة 3%.'],
 ['المتابعة','R05','تعديل خارج نطاق التفويض',2,4,'من يملك صلاحية تعديل حالة البلاغ؟ قد يؤدي تعديل غير مصرّح به إلى إضعاف الثقة في السجل.','مراجعة صلاحيات المستخدمين وتدقيق التعديلات دوريًا.','تكفي محاولة تعديل واحدة دون صلاحية لبدء المراجعة. نحتاج إلى سجلات التدقيق لرصدها.'],
 ['الإغلاق','R04','عدم موثوقية وقت الإغلاق وحالته',5,4,'تجاوزت مدة الإغلاق 75 ساعة في <bdi>11.78%</bdi> من بلاغات مارس المؤهلة، مقابل <bdi>9.94%</bdi> للربع. لماذا نراجع مارس؟','مطابقة وقت إغلاق البلاغ مع وقت إتمام العمل الفعلي، وتوثيق التغييرات في سجل التدقيق.','نسبة البلاغات التي تجاوزت 75 ساعة. هذا المؤشر قابل للقياس، لكنه لا يكشف سبب التأخير.']
];
const score=i=>phases[i][3]*phases[i][4],level=s=>s>=17?3:s>=13?2:s>=8?1:0;
const colors=['#62f0d2','#83baff','#ffbe60','#ff8189'],severity=['منخفض','متوسط','مرتفع','حرج'];
const about=$('dialog');$('#source').onclick=$('#about').onclick=()=>about.showModal();
let selected=4,timer=null;
function go(id){$(id).scrollIntoView({block:'start'});history.replaceState(null,'',id)}
const playIcon='<svg viewBox="0 0 20 20" width="17" height="17" fill="currentColor" aria-hidden="true"><path d="M4 2 18 10 4 18Z"/></svg>';
function stopTour(){clearInterval(timer);timer=null;$('#tour').innerHTML=playIcon+'ابدأ الرحلة'}
function jumpRisk(i){stopTour();selectRisk(i);go('#risks')}
phases.forEach(([title],i)=>{
 const pin=document.createElement('button');pin.className='pin';pin.innerHTML='<i>'+(i+1)+'</i>'+title;
 pin.onclick=()=>{stopTour();choose(i)};
 $('#pins').append(pin)
});
function choose(i){
 selected=i;
 const [title,id,,, ,story]=phases[i];
 all('.pin').forEach((el,j)=>{el.classList.toggle('active',j===i);el.setAttribute('aria-pressed',i===j)});
 $('#station').innerHTML='<div class="line"><strong>'+title+' · '+(i+1)+' من 5</strong><bdi>'+id+' &nbsp; '+score(i)+'/25</bdi></div><p>'+story+'</p><button class="plain">تفاصيل الخطر والمعالجة</button>';
 $('#station button').onclick=()=>jumpRisk(i);
 if(i===4){
  const link=document.createElement('button');
  link.className='plain compare';
  link.textContent='قارن الأشهر';
  link.onclick=()=>{stopTour();month(2);go('#time')};
  $('#station button').before(link)
 }
 if(window.drawCity)window.drawCity();
}
$('#tour').onclick=()=>{
 if(timer){stopTour();return}
 choose(0);
 $('#tour').textContent='إيقاف الرحلة';
 if(matchMedia('(max-width:840px)').matches) $('.city').scrollIntoView({block:'center'});
 timer=setInterval(()=>{if(selected===4){stopTour();return}choose(selected+1);if(selected===4)stopTour()},4000)
};
document.addEventListener('visibilitychange',()=>{if(document.hidden)stopTour()});
stopTour();choose(4);
const months=['يناير','فبراير','مارس'],rates=[9.18,8.47,11.78];
function month(i){
 all('.month').forEach((el,j)=>el.setAttribute('aria-pressed',i===j));
 let rate=rates[i],high=rate>10;
 $('#insight').innerHTML='<h3>'+months[i]+' 2026</h3><strong class="number" style="color:'+(high?'var(--amber)':'var(--mint)')+'">'+rate.toFixed(2)+'%</strong><p>'+(high?'تجاوزت النسبة':'جاءت النسبة دون')+' حدّ التحمّل الشهري المقترح بفارق <bdi>'+Math.abs(rate-10).toFixed(2)+'</bdi> نقطة مئوية.</p>';
}
months.forEach((name,i)=>{
 let b=document.createElement('button');b.className='month';b.innerHTML=name+'<span><i style="width:'+rates[i]*100/14+'%"></i></span><b>'+rates[i]+'%</b>';b.onclick=()=>month(i);$('#bars').append(b)
});
month(2);$('#review').onclick=()=>jumpRisk(4);
const order=[4,2,0,1,3];
for(let y=5;y>=0;y--){
 for(let x=0;x<=5;x++){
  const k=phases.findIndex(p=>p[3]===y&&p[4]===x);
  let el=document.createElement(k>=0?'button':'span');
  if(!x||!y){el.textContent=(x||y)||''}
  else{
   el.className='cell';el.style.setProperty('--hue',colors[level(x*y)]);el.textContent=x*y;
   if(k>=0){el.dataset.risk=k;el.innerHTML='<span>'+phases[k][1]+'</span>'+x*y;el.setAttribute('aria-label',phases[k][1]+'، '+phases[k][2]+'، الدرجة '+(x*y));el.onclick=()=>selectRisk(k)}
   else el.setAttribute('aria-hidden','true')
  }
  $('#matrix').append(el);
 }
}
order.forEach(i=>{
 let row=document.createElement('button');row.className='row';row.dataset.risk=i;
 row.style.setProperty('--hue',colors[level(score(i))]);row.innerHTML='<bdi>'+phases[i][1]+'</bdi><span>'+phases[i][2]+'</span><b>'+score(i)+'</b>';row.onclick=()=>selectRisk(i);$('#riskList').append(row)
});
function selectRisk(i){
 let p=phases[i],j=level(score(i));
 all('[data-risk]').forEach(b=>b.setAttribute('aria-pressed',Number(b.dataset.risk)===i));
 $('#riskInfo').innerHTML='<strong style="color:'+colors[j]+'">'+severity[j]+' · احتمالية '+p[3]+' × أثر '+p[4]+'</strong><p><b>المعالجة المقترحة</b> · '+p[6]+'</p><p><b>مؤشر المتابعة</b> · '+p[7]+'</p>'+(i===2||i===4?'<a class="plain" href="#value">جرّب أثر الضوابط</a>':'');
}
selectRisk(4);
function estimate(){
 const a=$('#c4').checked,b=$('#c3').checked;
 const loss=42000*(a?1:4)+22500*(b?2:6),avoided=303000-loss,cost=(a?25000:0)+(b?20000:0);
 const item=(label,val)=>'<div class="line"><span>'+label+'</span><b>'+fmt(val)+'</b></div>';
 $('#estimate').innerHTML=item('الخسارة السنوية قبل المعالجة',303000)+'<div class="rail before"><i></i></div>'+item('الخسارة مع الضوابط المختارة',loss)+'<div class="rail"><i style="width:'+loss/3030+'%"></i></div>'+item('الخسائر المتجنّبة',avoided)+item('تكلفة السنة الأولى',cost)+'<div class="benefit">صافي المنفعة التقديرية<strong class="number">'+fmt(avoided-cost)+'</strong><small>نسبة انخفاض الخسارة السنوية المتوقعة &nbsp; <bdi>'+(avoided/3030).toFixed(1)+'%</bdi></small></div>';
}
$('#c4').onchange=$('#c3').onchange=estimate;estimate();
function follow(){
 const current=scrollY+innerHeight>=document.documentElement.scrollHeight-10?'value':all('main section').filter(e=>e.getBoundingClientRect().top<160).pop()?.id||'journey';
 all('nav a').forEach(a=>a.classList.toggle('current',a.hash==='#'+current));
 if(current!=='journey'&&timer)stopTour()
}
addEventListener('scroll',follow,{passive:true});follow()
