const IMG={
 "hand": "images/hand.jpg",
 "tools": "images/tools.jpg",
 "bench": "images/bench.jpg",
 "power": "images/power.jpg",
 "wall": "images/wall.jpg",
 "safety": "images/safety.jpg",
 "plane": "images/plane.jpg",
 "fast": "images/fast.jpg"
};
const BIZ={legal:"",reg:"",vat:"",addr:"",tel:"",email:"",officer:"",days:""};
const CATS=[
 {n:"Hand tools",img:"hand",pos:"50% 50%",alt:"Flat lay of vintage hand tools on dark wooden boards, including hammers, an axe, a tape measure, pliers and work gloves",d:"Everyday tools for site and shop.",l:[["Hammers and mallets","Claw, club, rubber"],["Wrenches and sockets","Metric and imperial sets"],["Pliers and cutters","Combination, long nose, side cutting"],["Measuring and marking","Tapes, squares, levels"]]},
 {n:"Power tools",img:"power",pos:"30% 50%",alt:"Cordless drill drivers lined up on a workbench in front of a mitre saw",d:"Corded and cordless tools for professional use.",l:[["Drills and drivers","Corded and cordless"],["Angle grinders","115 mm and 230 mm"],["Saws","Circular, jig, reciprocating"],["Batteries and chargers","Matched to tool ranges"]]},
 {n:"Cutting and abrasives",img:"tools",pos:"25% 55%",alt:"Drill bits, a cordless drill and a paintbrush on a worn timber plank",d:"Consumables that get reordered most.",l:[["Drill bits","Masonry, metal, wood"],["Saw blades","Wood, metal, multi-material"],["Cutting and grinding discs","Thin and thick profiles"],["Sandpaper and sanding discs","Assorted grits"]]},
 {n:"Fasteners",img:"fast",pos:"50% 45%",alt:"Close-up of a heap of zinc-plated and brass screws, nuts and washers",d:"Bulk hardware sold by the box or carton.",l:[["Screws","Wood, drywall, self-tapping"],["Bolts, nuts and washers","Zinc and stainless"],["Anchors and plugs","Masonry and cavity"],["Nails and staples","Common and finishing"]]},
 {n:"Safety gear",img:"safety",pos:"50% 62%",alt:"Woodworker wearing safety glasses and leather gloves using a compact router with sawdust in the air",d:"Protective equipment for crews and counters.",l:[["Gloves","General and cut-resistant"],["Eye and ear protection","Glasses, goggles, muffs"],["Head and dust protection","Hard hats, respirators"],["High-visibility workwear","Vests and jackets"]]}
];
const tabs=document.getElementById('tabs'),tp=document.getElementById('tp'),sel=document.getElementById('cat');
let cur=0,timer;
CATS.forEach((c,i)=>{
  const b=document.createElement('button');b.className='tab';b.role='tab';b.id='t'+i;b.textContent=c.n;
  b.setAttribute('aria-selected',i===0);b.setAttribute('aria-controls','tp');b.tabIndex=i===0?0:-1;
  b.onclick=()=>show(i);tabs.appendChild(b);
  sel.add(new Option(c.n,c.n));
});
sel.add(new Option("Several categories","Several categories"));
tabs.addEventListener('keydown',e=>{
  const k={ArrowRight:1,ArrowLeft:-1}[e.key];if(!k)return;
  const n=(cur+k+CATS.length)%CATS.length;show(n);document.getElementById('t'+n).focus();
});
function show(i){
  cur=i;
  [...tabs.children].forEach((b,j)=>{b.setAttribute('aria-selected',j===i);b.tabIndex=j===i?0:-1});
  tp.setAttribute('aria-labelledby','t'+i);
  tp.innerHTML='<div class="sk" style="height:176px;margin:0 0 24px"></div><div class="sk" style="width:40%;height:24px"></div><div class="sk" style="width:80%"></div><div class="sk"></div><div class="sk"></div><div class="sk"></div>';
  clearTimeout(timer);
  timer=setTimeout(()=>{
    const c=CATS[i];
    tp.innerHTML='<img class="ph tp-img" src="'+IMG[c.img]+'" alt="'+c.alt+'" style="object-position:'+c.pos+'"><h3>'+c.n+'</h3><p class="sub">'+c.d+'</p><ul class="lines">'+c.l.map(x=>'<li><span>'+x[0]+'</span><span>'+x[1]+'</span></li>').join('')+'</ul><button class="btn alt" id="req">Quote this range</button>';
    document.getElementById('req').onclick=()=>{sel.value=c.n;location.hash='quote';setTimeout(()=>document.getElementById('msg').focus({preventScroll:true}),400)};
  },350);
}
show(0);

const menu=document.getElementById('menu'),links=document.getElementById('links');
menu.onclick=()=>{const o=links.classList.toggle('open');menu.setAttribute('aria-expanded',o)};
links.onclick=e=>{if(e.target.tagName==='A'){links.classList.remove('open');menu.setAttribute('aria-expanded',false)}};

const form=document.getElementById('form'),send=document.getElementById('send'),ok=document.getElementById('ok'),sl=document.getElementById('sl');
form.addEventListener('submit',e=>{
  e.preventDefault();
  const bad=[...form.querySelectorAll('[required]')].find(f=>f.type==='checkbox'?!f.checked:(!f.value.trim()||(f.type==='email'&&!/^\S+@\S+\.\S+$/.test(f.value))));
  form.querySelectorAll('[aria-invalid]').forEach(f=>f.removeAttribute('aria-invalid'));
  if(bad){bad.setAttribute('aria-invalid','true');ok.className='ok show';ok.textContent=bad.type==='checkbox'?'Tick the consent box so we can reply to your request.':bad.type==='email'?'Enter a valid work email address.':'Complete the '+form.querySelector('label[for='+bad.id+']').textContent.toLowerCase()+' field.';bad.focus();return}
  send.disabled=true;send.classList.add('loading');sl.textContent='Sending';ok.className='ok';
  setTimeout(()=>{
    send.disabled=false;send.classList.remove('loading');sl.textContent='Send request';
    const v=n=>form.elements[n].value;
    ok.className='ok show';
    if(BIZ.email){location.href='mailto:'+BIZ.email+'?subject='+encodeURIComponent('Trade quote request')+'&body='+encodeURIComponent('Name: '+v('name')+'\nBusiness: '+v('biz')+'\nEmail: '+v('email')+'\nCategory: '+v('cat')+'\n\n'+v('msg'));ok.textContent='Your email app should open with this request ready to send. Nothing is sent until you send it from there.';form.reset()}
    else{ok.textContent='This form is not connected to an email address yet, so nothing was sent.'}
  },1200);
});
document.querySelectorAll('[data-img]').forEach(e=>{e.src=IMG[e.dataset.img]});
const bgm=(s,g,k)=>{document.querySelector(s).style.backgroundImage='linear-gradient('+g+'),url("'+IMG[k]+'")'};
bgm('.hero','90deg,rgba(26,20,14,.93),rgba(26,20,14,.8)','wall');
bgm('#quote','90deg,rgba(26,20,14,.92),rgba(26,20,14,.74)','bench');
bgm('.feature','0deg,rgba(26,20,14,.9),rgba(26,20,14,.35)','plane');
document.querySelectorAll('[data-b]').forEach(e=>{const x=BIZ[e.dataset.b];if(x){e.textContent=x}else{e.textContent='['+e.dataset.ph+']';e.className='todo'}});
const V={privacy:'Privacy policy',terms:'Terms and conditions',cookies:'Cookie policy',returns:'Returns and refunds'},T0=document.title;
function route(){
  const h=location.hash.slice(1),v=V[h]?h:'home';
  document.getElementById('v-home').hidden=v!=='home';
  Object.keys(V).forEach(k=>document.getElementById('v-'+k).hidden=k!==v);
  document.title=v==='home'?T0:V[v]+' | Cutting Edge Tools';
  const t=v==='home'&&h&&document.getElementById(h);
  if(t){t.scrollIntoView()}else{window.scrollTo(0,0);if(v!=='home')document.getElementById('top').focus({preventScroll:true})}
}
addEventListener('hashchange',route);route();
