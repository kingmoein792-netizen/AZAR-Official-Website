(() => {
  const button=document.getElementById('subLangBtn');if(!button)return;
  let lang='fa';try{const saved=localStorage.getItem('azar_language_v14');if(saved==='en'||saved==='fa')lang=saved;}catch(_){}
  function apply(next){lang=next;document.documentElement.lang=next;document.documentElement.dir=next==='fa'?'rtl':'ltr';document.querySelectorAll('[data-fa][data-en]').forEach(el=>{const value=el.dataset[next],node=Array.from(el.childNodes).find(n=>n.nodeType===3);if(el.children.length&&node)node.nodeValue=value;else if(!el.children.length)el.textContent=value;});button.textContent=next==='fa'?'EN':'فا';try{localStorage.setItem('azar_language_v14',next);}catch(_){}}
  button.addEventListener('click',()=>apply(lang==='fa'?'en':'fa'));apply(lang);
})();
