(() => {
  'use strict';
  const $ = (s, root=document) => root.querySelector(s);
  const lang = () => document.documentElement.lang === 'en' ? 'en' : 'fa';
  const message = (fa,en) => lang()==='en' ? en : fa;
  async function post(path,payload){
    const r=await fetch(path,{method:'POST',headers:{'Content-Type':'application/json'},credentials:'same-origin',body:JSON.stringify(payload)});
    const d=await r.json().catch(()=>({})); if(!r.ok) throw new Error(d.error || 'Request failed'); return d;
  }
  function bindForm(id, build, feedbackId, successFa, successEn){
    const form=$('#'+id), feedback=$('#'+feedbackId); if(!form||!feedback)return;
    form.addEventListener('submit',async e=>{e.preventDefault(); if(!form.reportValidity())return;
      const button=$('button[type="submit"]',form); button.disabled=true; feedback.textContent=message('در حال ارسال…','Submitting…');
      try{const fd=new FormData(form);const data=build(fd);await post(data.path,data.payload);feedback.textContent=message(successFa,successEn);form.reset();}
      catch(err){feedback.textContent=message('ارسال انجام نشد: '+err.message,'Submission failed: '+err.message);}
      finally{button.disabled=false;}
    });
  }
  bindForm('collabForm',fd=>({path:'/api/feedback',payload:{kind:'collaboration',category:fd.get('role'),name:fd.get('name'),message:fd.get('message')}}),'collabFeedback','درخواست همکاری به‌صورت خصوصی ثبت شد.','Your collaboration application was received privately.');
  const ticketForm=$('#ticketForm'); if(ticketForm){
    const dedicated=async e=>{e.preventDefault();if(!ticketForm.reportValidity())return;const b=$('button[type="submit"]',ticketForm),f=$('#ticketFeedback'),fd=new FormData(ticketForm);b.disabled=true;try{const d=await post('/api/tickets',{category:fd.get('category'),name:fd.get('name'),message:fd.get('message')});f.textContent=message('تیکت ثبت شد؛ کد پیگیری را نگه دار: ','Ticket created. Save this tracking code: ')+d.code;ticketForm.reset();}catch(err){f.textContent=message('خطا: ','Error: ')+err.message;}finally{b.disabled=false;}};
    ticketForm.addEventListener('submit',dedicated);
  }
  const track=$('#ticketTrackForm'); if(track)track.addEventListener('submit',async e=>{e.preventDefault();if(!track.reportValidity())return;const code=new FormData(track).get('code').trim().toUpperCase(),out=$('#ticketTrackResult');out.textContent=message('در حال بررسی…','Checking…');try{const r=await fetch('/api/tickets/track?code='+encodeURIComponent(code),{cache:'no-store'}),d=await r.json();if(!r.ok)throw Error(d.error||'Not found');const labels={open:['باز','Open'],in_progress:['در حال بررسی','In progress'],resolved:['حل‌شده','Resolved'],closed:['بسته','Closed']};out.textContent=message('کد: '+d.ticket.code+' · وضعیت: '+(labels[d.ticket.status]?.[0]||d.ticket.status),'Code: '+d.ticket.code+' · Status: '+(labels[d.ticket.status]?.[1]||d.ticket.status));if(Array.isArray(d.messages)){const thread=document.createElement('div');thread.className='ticket-thread';d.messages.forEach(m=>{const item=document.createElement('p');item.textContent=(m.sender==='admin'?'پاسخ مدیر: ':'پیام شما: ')+m.message;thread.appendChild(item);});out.appendChild(thread);if(d.ticket.status!=='closed'){const form=document.createElement('form');form.innerHTML='<label>ارسال پیام تکمیلی<textarea name="message" required maxlength=1200></textarea></label><button type="submit">ارسال پیام</button>';form.addEventListener('submit',async ev=>{ev.preventDefault();const msg=new FormData(form).get('message');try{await post('/api/tickets/reply',{code,message:msg});form.remove();track.requestSubmit();}catch(err){const note=document.createElement('p');note.textContent='خطا: '+err.message;form.appendChild(note);}});out.appendChild(form);}}}catch(err){out.textContent=message('خطا: '+err.message,'Error: '+err.message);}});
  // Optional admin-managed homepage notice; text is inserted as textContent, never as HTML.
  fetch('/api/site-content',{cache:'no-store'}).then(r=>r.ok?r.json():null).then(d=>{const n=d?.content;if(!n||(!n.notice_title&&!n.notice_body))return;const box=$('#siteNotice');if(!box)return;$('#siteNoticeTitle').textContent=n.notice_title||'';$('#siteNoticeBody').textContent=n.notice_body||'';box.hidden=false;}).catch(()=>{});
  // Use one server-side route for the poll only if it is later enabled; current poll is explicitly device-local.
  const pollNote=$('#pollOptions'); if(pollNote){const p=pollNote.parentElement?.querySelector('p');if(p)p.textContent=message('رأی آزمایشی — فقط روی همین دستگاه ذخیره می‌شود.','Demo poll — saved on this device only.');}
  // Remember language selection across page visits while preserving V13's default Persian behavior.
  const langButton=$('#langBtn'); if(langButton){try{const saved=localStorage.getItem('azar_language_v14');if(saved==='en'||saved==='fa')langButton.dataset.restoreLang=saved;}catch(_){} }
})();
