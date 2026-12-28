'use strict';
const search=document.querySelector('#query'), clearQuery=document.querySelector('#clear');
const filters=[...document.querySelectorAll('.options button')], entries=[...document.querySelectorAll('details')];
const normalize=s=>s.normalize('NFKC').toLowerCase().replace(/[\s’'，。？！、！？]/g,'');
const index=entries.map(item=>normalize(item.textContent));
let selected=0;
function showTopics(){
  const words=search.value.toLowerCase().trim().split(/\s+/).map(normalize);
  clearQuery.hidden=!search.value;
  let count=0;
  entries.forEach((item,i)=>{
    const show=(!selected||+item.dataset.group===selected)&&words.every(w=>index[i].includes(w));
    item.hidden=!show;item.classList.toggle('shown',show);
    if(show)count++;
  });
  document.querySelector('#nothing').hidden=count!==0;
  filters.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===selected)));
}
search.addEventListener('input',showTopics);
filters.forEach((b,i)=>b.onclick=()=>{selected=i;showTopics()});
clearQuery.onclick=()=>{search.value='';showTopics();search.focus()};
const zoom=document.querySelector('dialog'), img=zoom.querySelector('img');
document.querySelectorAll('.example').forEach(link=>link.onclick=e=>{
  if(typeof zoom.showModal!=='function')return;
  e.preventDefault();img.src=link.href;img.alt=link.textContent.trim();zoom.showModal();
});
zoom.querySelector('button').onclick=()=>zoom.close();
zoom.onclick=e=>{if(e.target===zoom)zoom.close()};
showTopics();
