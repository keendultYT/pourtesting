/* 더블블룸 — 제작: 킨덜트 (Keendult) · © 2026 · 에스프레소 기록·레시피 공유 페이지 /s/코드 (404.html = r.html 이 불러 줌) */
(function(){
  const API='https://pour-community.keendult.workers.dev',code=window.__cup,m=document.getElementById('m');document.title='프리머스 추출 기록';{const i=document.querySelector('link[rel=icon]');if(i)i.href='bloom.svg'}
  const LOGO='<img class="mark" src="primus.svg" alt="PRIMUS" width="545" height="216">'; // POUR 웹과 따로 가는 더블블룸 앱의 화면: POUR 이름과 링크를 넣지 않음
 
  const css=document.createElement('style');css.textContent=':root{--flow:#0f766e}@media(prefers-color-scheme:dark){:root{--flow:#3cc4b4}}main.wide{max-width:760px}.six{display:grid;grid-template-columns:repeat(3,1fr);gap:12px 8px;text-align:center}@media(min-width:600px){.six{grid-template-columns:repeat(6,1fr)}}.six b{display:block;font-size:19px;font-weight:600;font-variant-numeric:tabular-nums;line-height:1.3}.six span{font-size:12px;color:var(--sub)}.six.four{grid-template-columns:repeat(4,1fr)}h2{font-size:17px;font-weight:600;margin:0 0 2px}.p{font-size:14px;color:var(--t2);margin:0}ol{margin:12px 0 0;padding:0;list-style:none;font-size:14px}li{display:flex;gap:12px;padding:7px 0;border-top:1px solid var(--line)}li i{font-style:normal;color:var(--acc);font-weight:600}.top{align-items:center}.mark{width:116px;height:auto;margin-left:-3px}.code{font-size:26px;font-weight:700;letter-spacing:.1em;color:var(--acc);margin:10px 0 0}.leg{flex-wrap:wrap}.leg i.p1{border-color:var(--acc)}.leg i.f1{border-color:var(--flow)}.leg i.d1{border-top:2px dotted var(--t1)}svg text{font:500 11px Pretendard,sans-serif;fill:var(--sub)}';document.head.append(css);m.className='wide';
  const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])),n1=v=>(+v).toFixed(1),sh=v=>String(+(+v).toFixed(1));
  const fail=t=>{document.title='없는 기록 · 더블블룸';m.innerHTML=`<div class="top">${LOGO}</div><p class="msg">${esc(t)}</p>`;};
  fetch(`${API}/cup?c=${code}`).then(r=>r.json()).then(o=>o&&o.doc?draw(o.doc):fail(o&&o.message||'내려갔거나 없는 기록이에요')).catch(()=>fail('기록을 불러오지 못했어요 · 인터넷 연결을 봐 주세요'));
  const row=(a,b)=>b?`<div><span>${a}</span><b>${esc(b)}</b></div>`:'';
  /* 프로파일을 [초, 값] 선으로. 유량 유지(-1)는 내려 봐야 정해져서 선이 없음 */
  function plan(p){let t=0,v=0;const L=[];p[4].forEach(s=>{const[sec,from,to,by]=s;if(by===2){t+=sec;return}if(to<0){t+=Math.min(sec,15);return}const a=from<0?v:from,e=s[6]===1?0:s[7]>0?Math.min(s[7],sec):sec;L.push({by,q:[[t,a],[t+e,to],[t+sec,to]]});t+=sec;v=to});return{L,t}}
  function chart(d,w){
    const S=d.curve||[],pl=d.prof?plan(d.prof):null,H=w>560?300:220,l=26,r=S.length?32:10,T=20,B=22,end=Math.max(36,S.length?S[S.length-1][0]:0,!S.length&&pl?pl.t:0),span=Math.ceil(end/5)*5===end?end:end>120?Math.ceil(end/10)*10:Math.max(36,Math.ceil(end/5)*5);
    const top=Math.max(15,Math.ceil(Math.max(0,...S.map(q=>q[4]))/20)*5),X=t=>l+(w-l-r)*t/span,Y=v=>T+(H-T-B)*(1-Math.min(12,Math.max(0,v))/12),G=v=>T+(H-T-B)*(1-Math.min(top*4,v)/(top*4));let o='';
    const g=span>120?20:5,k=span>120?60:span>60||w<460?10*(span>60?2:1):5;for(let t=0;t<=span;t+=g)o+=`<path d="M${X(t)} ${T}V${H-B}" stroke="var(--line)" opacity=".6"/>`;
    for(let i=0;i<5;i++)o+=`<path d="M${l} ${Y(i*3)}H${w-r}" stroke="var(--line)"/><text x="${l-7}" y="${Y(i*3)+4}" text-anchor="end">${i*3}</text>${S.length?`<text x="${w-r+7}" y="${Y(i*3)+4}" style="fill:var(--blue)">${top*i}</text>`:''}`;
    for(let t=0;t<=span;t+=k)o+=`<text x="${t?X(t):l}" y="${H-4}" text-anchor="${t?'middle':'start'}">${t||'0초'}</text>`;o+=`<text x="0" y="10">${d.drip?'mL/s':'bar · mL/s'}</text>${S.length?`<text x="${w}" y="10" text-anchor="end" style="fill:var(--blue)">g</text>`:''}`;
    const path=(a,f,c,x='')=>a.length>1?`<path d="${a.map((q,i)=>(i?'L':'M')+X(q[0]).toFixed(1)+' '+f(q).toFixed(1)).join('')}" fill="none" stroke="${c}" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round" ${x}/>`:'';
    if(S.length){const tg=S.filter(q=>q[6]!=null);if(!d.drip)o+=path(tg,q=>Y(q[6]),'var(--t1)','stroke-dasharray=".1 6"');if(S.some(q=>q[4]>.5))o+=path(S,q=>G(q[4]),'var(--blue)');o+=path(S,q=>Y(q[2]),'var(--flow)');if(!d.drip)o+=path(S,q=>Y(q[1]),'var(--acc)');if(d.took)o+=`<path d="M${X(d.took)} ${T}V${H-B}" stroke="var(--sub)" stroke-width="1.5"/><text x="${X(d.took)+5}" y="${T+11}">레버</text>`}
    else pl.L.forEach(s=>o+=path(s.q,q=>Y(q[1]),s.by===1?'var(--flow)':'var(--t1)','stroke-dasharray=".1 6"'));
    return`<svg viewBox="0 0 ${w} ${H}" role="img" aria-label="${S.length?'추출 곡선':'프로파일 곡선'}">${o}</svg>`}
  function tell(p){let v=0;return p[4].map(s=>{const[sec,from,to,by]=s,u=by===1?'mL/s':'bar';let x;if(by===2)x=`${sh(s[8])}g 붓기, ${sh(to)}mL/s`;else if(to<0)x=`도달한 유량 유지, ${sh(sec)}초`;else{const a=from<0?v:from;x=(a===to?`${sh(to)}${u} 유지`:`${sh(a)} → ${sh(to)}${u}`)+`, ${sh(sec)}초`;v=to}
    const c=by===2?[]:[[5,'추출량','g 이상'],[8,'넣은 물','mL 이상'],[9,'압력','bar 이상'],[10,'압력','bar 이하'],[11,'유량','mL/s 이상'],[12,'유량','mL/s 이하']].filter(c=>s[c[0]]>0).map(c=>`${c[1]} ${sh(s[c[0]])}${c[2]}`);return x+(c.length?`. ${c.join(' 또는 ')}이면 다음`:'')})}
  function draw(d){
    const p=d.prof,shot=d.kind==='shot',title=d.took?`${d.name} · ${Math.round(d.took)}초부터 레버`:d.name,g=d.grams>.5?d.grams:0,day=d.day?d.day.split('-').map(Number):0;document.title=`${title} · 더블블룸`;
    const six=shot?[[n1(d.dose),'원두(g)'],[g?n1(g):'–',d.drip?'부은 물(g)':'추출량(g)'],[g?'1:'+n1(g/d.dose):'–','비율'],[Math.round(d.sec),'시간(초)'],...(d.tds?[[n1(d.tds),'TDS(%)'],...(g&&!d.drip?[[n1(g*d.tds/d.dose),'수율(%)']]:[])]:[])]:[[sh(p[1]),'원두(g)'],[p[3]>0?sh(p[3]):'–',p[4].some(s=>s[3]===2)?'물(g)':'추출량(g)'],[sh(p[2])+'°','온도'],[p[4].length,'단계']];
    if(!shot&&p[4].some(s=>s[3]===2))six[1][0]=sh(p[4].reduce((a,s)=>a+s[8],0));
    const put=()=>{const el=document.getElementById('g');if(el)el.innerHTML=chart(d,Math.max(280,el.clientWidth))};
    m.innerHTML=`<div class="top">${LOGO}<span class="when">${day?`${day[0]}.${day[1]}.${day[2]}`:'레시피'}</span></div><h1>${esc(title)}</h1><p class="by">${shot?esc(d.bean||'에스프레소 기록'):'프리머스 레시피'}</p>
      <div class="card"><div class="six${six.length===4?' four':''}">${six.map(a=>`<div><b>${esc(a[0])}</b><span>${a[1]}</span></div>`).join('')}</div></div>
      ${!shot&&p[4].every(s=>s[3]===2)?'':`<div class="card"><div id="g"></div><div class="leg">${shot?`${d.drip?'':'<span><i class="p1"></i>압력(bar)</span>'}<span><i></i>${d.drip?'부은 물(g)':'추출량(g)'}</span><span><i class="f1"></i>유량(mL/s)</span>`:'<span><i class="d1"></i>계획</span>'}</div></div>`}
      ${shot?`<div class="card rows">${row('머신','프리머스 KD360X')}${row('분쇄도',d.grind)}${row('온도',sh(d.temp)+'°')}${row('최고 압력',d.drip?'':n1(d.peak)+'bar')}${row('맛',d.star?'★'.repeat(d.star)+'☆'.repeat(5-d.star):'')}${row('메모',d.memo)}</div>`:''}
      ${p?`<div class="card"><h2>프리머스에서 똑같이 내리기</h2><p class="p">더블블룸의 프리머스 화면, 프로파일에서 '코드로 가져오기'에 넣으세요.</p><p class="code">${esc(code)}</p><ol>${tell(p).map((t,i)=>`<li><i>${i+1}</i>${esc(t)}</li>`).join('')}</ol></div>`:''}
      <p class="foot">더블블룸으로 남긴 ${shot?'추출 기록':'레시피'}</p>`;put();addEventListener('resize',put)}
})();
