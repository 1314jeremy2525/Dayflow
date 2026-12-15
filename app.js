const $=id=>document.getElementById(id);
const KEY='dayflow-v1';
let data=JSON.parse(localStorage.getItem(KEY)||'{"tasks":[],"events":[],"birthdays":[]}');
const save=()=>{localStorage.setItem(KEY,JSON.stringify(data));render()};
const fmtDate=d=>new Date(d+'T12:00:00').toLocaleDateString(undefined,{day:'numeric',month:'short'});
function render(){
 const now=new Date(); $('today').textContent=now.toLocaleDateString(undefined,{weekday:'long',day:'numeric',month:'long',year:'numeric'});
 const open=data.tasks.filter(t=>!t.done).length,done=data.tasks.length-open;
 $('remaining').textContent=open;$('completed').textContent=done+' completed';$('eventCount').textContent=data.events.length;
 ['do','design','delegate','delete'].forEach(q=>{
  const el=$('list-'+q),items=data.tasks.filter(t=>t.q===q);
  el.innerHTML=items.length?'':'<div class="empty">Nothing here yet</div>';
  items.forEach(t=>{const row=document.createElement('div');row.className='task';const cb=document.createElement('input');cb.type='checkbox';cb.checked=t.done;cb.addEventListener('change',()=>{t.done=cb.checked;save()});const span=document.createElement('span');span.textContent=t.name;if(t.done)span.className='done';const del=document.createElement('button');del.textContent='×';del.title='Delete task';del.className='secondary';del.style.cssText='margin-left:auto;padding:0 7px';del.onclick=()=>{data.tasks=data.tasks.filter(x=>x.id!==t.id);save()};row.append(cb,span,del);el.append(row)});
 });
 const events=$('events');events.querySelectorAll('.event,.empty').forEach(x=>x.remove());
 const sorted=[...data.events].sort((a,b)=>a.date.localeCompare(b.date));
 if(!sorted.length){const e=document.createElement('div');e.className='empty';e.textContent='No events added yet. Add birthdays, appointments or reminders.';events.prepend(e)}
 sorted.forEach(e=>{const row=document.createElement('div');row.className='event';const dt=document.createElement('div');dt.className='event-date';dt.textContent=fmtDate(e.date);const info=document.createElement('div');info.style.flex='1';const strong=document.createElement('strong');strong.textContent=e.name;const small=document.createElement('small');small.textContent=e.time||'All day';info.append(strong,small);const del=document.createElement('button');del.className='secondary';del.textContent='×';del.onclick=()=>{data.events=data.events.filter(x=>x.id!==e.id);save()};row.append(dt,info,del);events.insertBefore(row,events.querySelector('.actions'))});
 const b=$('birthdays');b.querySelectorAll('.birthday,.empty').forEach(x=>x.remove());
 if(!data.birthdays.length){const e=document.createElement('div');e.className='empty';e.textContent='Keep important dates here so they are easy to find.';b.prepend(e)}
 data.birthdays.forEach(x=>{const row=document.createElement('div');row.className='birthday';const n=document.createElement('span');n.textContent='🎂 '+x.name;const d=document.createElement('small');d.textContent=fmtDate(x.date);const del=document.createElement('button');del.className='secondary';del.textContent='×';del.onclick=()=>{data.birthdays=data.birthdays.filter(y=>y.id!==x.id);save()};row.append(n,d,del);b.insertBefore(row,b.querySelector('.actions'))});
}
function openTask(q='do'){$('taskQuadrant').value=q;$('taskName').value='';$('taskDialog').showModal();$('taskName').focus()}
document.querySelectorAll('.addQ').forEach(b=>b.onclick=()=>openTask(b.dataset.q));$('addTop').onclick=()=>openTask();
$('taskForm').addEventListener('submit',e=>{if(e.submitter?.id==='saveTask'){e.preventDefault();const name=$('taskName').value.trim();if(name){data.tasks.push({id:crypto.randomUUID(),name,q:$('taskQuadrant').value,done:false});$('taskDialog').close();save()}}});
$('addEvent').onclick=()=>{$('eventName').value='';$('eventDate').value=new Date().toISOString().slice(0,10);$('eventTime').value='';$('eventDialog').showModal()};
$('eventForm').addEventListener('submit',e=>{if(e.submitter?.id==='saveEvent'){e.preventDefault();data.events.push({id:crypto.randomUUID(),name:$('eventName').value.trim(),date:$('eventDate').value,time:$('eventTime').value});$('eventDialog').close();save()}});
$('addBirthday').onclick=()=>{$('birthdayName').value='';$('birthdayDate').value='';$('birthdayDialog').showModal()};
$('birthdayForm').addEventListener('submit',e=>{if(e.submitter?.id==='saveBirthday'){e.preventDefault();data.birthdays.push({id:crypto.randomUUID(),name:$('birthdayName').value.trim(),date:$('birthdayDate').value});$('birthdayDialog').close();save()}});
if('serviceWorker'in navigator)window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(console.error));
render();