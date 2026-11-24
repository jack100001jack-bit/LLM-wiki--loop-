'use strict';
(() => {
const slides=Array.from(document.querySelectorAll('.slide'));
const select=document.querySelector('#page-select');
const previous=document.querySelector('#previous'),next=document.querySelector('#next');
const panel=document.querySelector('#notes-panel'),notesToggle=document.querySelector('#notes-toggle');
const records=JSON.parse(document.querySelector('#speaker-data').textContent);
let current=0;
function readHash(){const m=location.hash.match(/^#slide-(\d+)$/);return m?Math.min(slides.length-1,Math.max(0,Number(m[1])-1)):0;}
function fit(){if(innerWidth<=720)return;const host=document.querySelector('#viewport');document.documentElement.style.setProperty('--scale',Math.max(.1,Math.min((host.clientWidth-28)/1600,(host.clientHeight-28)/900)));}
function render(index,updateHash=true){
 current=Math.max(0,Math.min(slides.length-1,index));
 slides.forEach((slide,i)=>{slide.hidden=i!==current;slide.classList.toggle('active',i===current);slide.setAttribute('aria-hidden',String(i!==current));});
 select.value=String(current);previous.disabled=current===0;next.disabled=current===slides.length-1;
 document.querySelector('#progress').style.width=((current+1)/slides.length*100)+'%';
 document.querySelector('#status').textContent='第 '+(current+1)+' 頁，共 '+slides.length+' 頁：'+slides[current].querySelector('h1,h2').textContent.trim();
 const record=records[current]||{};
 document.querySelector('#notes-title').textContent=record.title||'';
 document.querySelector('#notes-text').textContent=(record.notes||'')+'\n\n互動與節奏\n'+(record.timing||'')+'\n\n來源對照\n'+(record.sources||'')+(record.bibliography?'\n\n完整書目\n'+record.bibliography:'');
 if(updateHash){try{history.replaceState(null,'','#slide-'+(current+1));}catch(e){location.hash='slide-'+(current+1);}}
 document.querySelector('#viewport').scrollTop=0;fit();
}
function setNotes(open){panel.hidden=!open;notesToggle.setAttribute('aria-expanded',String(open));if(open)document.querySelector('#notes-close').focus();else notesToggle.focus();}
async function toggleFullscreen(){
 try{if(document.fullscreenElement){await document.exitFullscreen();}else if(document.documentElement.requestFullscreen){await document.documentElement.requestFullscreen();}else{document.querySelector('#status').textContent='此瀏覽器不支援全螢幕，請使用瀏覽器的全螢幕功能。';}}
 catch(error){document.querySelector('#status').textContent='無法切換全螢幕，請使用瀏覽器的全螢幕功能。';}
}
previous.addEventListener('click',()=>render(current-1));next.addEventListener('click',()=>render(current+1));
select.addEventListener('change',()=>render(Number(select.value)));
notesToggle.addEventListener('click',()=>setNotes(panel.hidden));document.querySelector('#notes-close').addEventListener('click',()=>setNotes(false));
document.querySelector('#fullscreen').addEventListener('click',toggleFullscreen);
document.querySelector('#print').addEventListener('click',()=>window.print());
document.addEventListener('keydown',event=>{
 if(event.altKey||event.ctrlKey||event.metaKey||event.isComposing)return;
 if(event.key==='Escape'&&!panel.hidden){event.preventDefault();setNotes(false);return;}
 if(event.target?.closest?.('input,textarea,select,[contenteditable="true"]'))return;
 const key=event.key.toLowerCase();
 if(key==='n'){event.preventDefault();setNotes(panel.hidden);return;}
 if(key==='f'){event.preventDefault();toggleFullscreen();return;}
 if(event.key===' '&&event.target?.closest?.('a,button'))return;
 if(['ArrowRight','PageDown',' '].includes(event.key)){event.preventDefault();render(current+1);}
 if(['ArrowLeft','PageUp'].includes(event.key)){event.preventDefault();render(current-1);}
 if(event.key==='Home'){event.preventDefault();render(0);}
 if(event.key==='End'){event.preventDefault();render(slides.length-1);}
});
let touch=null;
document.querySelector('#viewport').addEventListener('touchstart',event=>{if(event.touches.length===1&&!event.target?.closest?.('a,button,select'))touch={x:event.touches[0].clientX,y:event.touches[0].clientY};else touch=null;},{passive:true});
document.querySelector('#viewport').addEventListener('touchend',event=>{if(!touch||!event.changedTouches.length)return;const dx=event.changedTouches[0].clientX-touch.x,dy=event.changedTouches[0].clientY-touch.y;touch=null;if(Math.abs(dx)>70&&Math.abs(dx)>Math.abs(dy)*1.5)render(current+(dx<0?1:-1));},{passive:true});
window.addEventListener('hashchange',()=>render(readHash(),false));window.addEventListener('resize',fit);
document.addEventListener('fullscreenchange',()=>{document.querySelector('#fullscreen').setAttribute('aria-label',document.fullscreenElement?'離開全螢幕':'進入全螢幕');fit();});
render(readHash(),false);
})();
