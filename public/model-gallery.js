/* AZAR V22: reliable 3D gallery, retry handling, full character selector and looping clips. */
(() => {
  'use strict';
  const faNames = {
    amir:'امیر', hamed:'حامد', ali:'علی', yekta:'یکتا', maryam:'مریم', mahmoud:'محمود',
    javad:'جواد', kazem:'کاظم', naser:'ناصر', behrooz:'بهروز', kamal:'کمال', zeynab:'زینب',
    davood:'داوود', farhad:'فرهاد', mojtaba:'مجتبی', uncle:'عمو', hamid:'حمید', shamian:'شامیان',
    pedram:'پدرام', masoud:'مسعود', reza:'رضا', yaser:'یاسر'
  };
  const modelKeys = Object.keys(faNames);
  const viewer = document.getElementById('azarModelViewer');
  const selector = viewer?.parentElement?.querySelector('.model-controls');
  if (viewer && selector) {
    selector.innerHTML = '';
    modelKeys.forEach((key, index) => {
      const button = document.createElement('button');
      button.type = 'button'; button.className = 'v6-chip' + (index===0?' active':'');
      button.dataset.model = key; button.textContent = faNames[key];
      button.setAttribute('aria-pressed', String(index===0));
      selector.append(button);
    });
    selector.addEventListener('click', event => {
      const button = event.target.closest('[data-model]');
      if (!button) return;
      const key = button.dataset.model;
      viewer.pause?.();
      viewer.src = `assets/models/characters/${key}_full.glb`;
      viewer.setAttribute('animation-loop','');
      selector.querySelectorAll('[data-model]').forEach(b => {
        const active = b === button; b.classList.toggle('active',active); b.setAttribute('aria-pressed',String(active));
      });
    });
  }

  const viewers = [...document.querySelectorAll('model-viewer')];
  viewers.forEach((el, index) => {
    if (el.matches('[src*="/characters/"]') || el.getAttribute('src')?.includes('models/characters/')) {
      el.setAttribute('animation-loop','');
    }
    // Avoid a large burst of GPU work on mobile: first few models load eagerly, the rest on demand.
    if (index > 3 && !el.hasAttribute('loading')) el.setAttribute('loading','lazy');
    el.addEventListener('load', () => {
      const note = el.parentElement?.querySelector('.model-load-note');
      if (note) note.remove();
      const retry = el.parentElement?.querySelector('.model-retry');
      if (retry) retry.remove();
    });
    el.addEventListener('error', () => {
      const parent = el.parentElement;
      if (!parent || parent.querySelector('.model-load-note')) return;
      const note = document.createElement('div'); note.className='model-load-note';
      note.textContent='مدل بارگذاری نشد. می‌توانی دوباره تلاش کنی.';
      const retry=document.createElement('button'); retry.type='button'; retry.className='model-retry'; retry.textContent='تلاش دوباره';
      retry.addEventListener('click',()=>{
        note.remove(); retry.remove();
        const src=el.getAttribute('src'); if(!src)return;
        el.removeAttribute('src'); requestAnimationFrame(()=>{el.setAttribute('src',src);});
      });
      parent.append(note,retry);
    });
  });

  // Use the exact animation names embedded in each character GLB; loop so clips can be replayed.
  document.querySelectorAll('.character-3d').forEach(card => {
    const el=card.querySelector('model-viewer');
    const buttons=card.querySelectorAll('[data-animation]');
    if(!el || !buttons.length)return;
    el.setAttribute('animation-loop','');
    const selectClip = name => {
      const available=el.availableAnimations || [];
      const actual=available.find(a=>a.toLowerCase()===name.toLowerCase()) || available.find(a=>a.toLowerCase().startsWith(name.toLowerCase()));
      if(!actual)return;
      el.animationName=actual; el.currentTime=0; el.play();
      buttons.forEach(b=>b.classList.toggle('active',b.dataset.animation===name));
    };
    buttons.forEach(b=>b.addEventListener('click',()=>selectClip(b.dataset.animation)));
    el.addEventListener('load',()=>{ if(el.availableAnimations?.length) selectClip('idle'); });
  });
})();
