(function(){
var de=function(){return !document.getElementById('lang-en').classList.contains('active');};
var T=function(d,e){return de()?d:e;};
// particles
var p=document.createElement('div');p.className='pl-particles';
for(var i=0;i<22;i++){var s=document.createElement('i');s.style.left=Math.random()*100+'%';s.style.animationDuration=(12+Math.random()*14)+'s';s.style.animationDelay=(-Math.random()*20)+'s';var z=2+Math.random()*3;s.style.width=s.style.height=z+'px';p.appendChild(s);}
document.body.prepend(p);
['a','b'].forEach(function(c){var r=document.createElement('div');r.className='pl-ring '+c;document.body.prepend(r);});
var scr=document.getElementById('laptop-screen');if(!scr)return;
var cur=document.createElement('div');cur.className='pl-cursor';scr.appendChild(cur);
function moveTo(el,cb){if(!el){cb&&cb();return;}var a=scr.getBoundingClientRect(),b=el.getBoundingClientRect();var x=b.left-a.left+b.width/2,y=b.top-a.top+b.height/2;cur.style.left=x+'px';cur.style.top=y+'px';setTimeout(function(){var r=document.createElement('div');r.className='pl-ripple';r.style.left=x+'px';r.style.top=y+'px';scr.appendChild(r);setTimeout(function(){r.remove();},600);cb&&cb();},620);}
var target={discord:'win-discord',downloads:'win-downloads',weather:'weather-card',remind:'os-toast'};
document.querySelectorAll('.cmd-chip').forEach(function(b){b.addEventListener('click',function(){moveTo(document.getElementById(target[b.dataset.cmd]));});});
// chat
var log=document.getElementById('chat-log'),inp=document.getElementById('chat-input'),form=document.getElementById('chat-form');
function msg(role,t){var d=document.createElement('div');d.className='msg '+role;d.textContent=t;log.appendChild(d);while(log.children.length>6)log.removeChild(log.firstChild);log.scrollTop=log.scrollHeight;}
var intents=[
[/musik|music|spotify|song|lied/i,function(){openApp('music');setPlay(true);return T('Spotify läuft — dein House-Mix ist an!','Spotify is playing — your house mix is on!');},'music'],
[/notiz|note|todo|liste|list/i,function(){openApp('notes');return T('Notizen geöffnet — hak ab, was erledigt ist.','Notes opened — tick off what is done.');},'notes'],
[/minecraft|game|gaming|zock|spiel/i,function(){return T('Minecraft startet, Discord-Voice bleibt an. Viel Spaß!','Launching Minecraft, Discord voice stays on. Have fun!');},'win-discord'],
[/^(hallo|hi|hey|moin|hello|servus)\b/i,function(){return T('Hey! Ich bin Leon. Sag mir einfach, was ich am PC machen soll.','Hey! I am Leon. Just tell me what to do on your PC.');}],
[/danke|thank/i,function(){return T('Gern geschehen!','You are welcome!');}],
[/hilfe|help|was kannst/i,function(){return T('Ich kann Apps öffnen/schließen, Downloads sortieren, Wetter checken, Erinnerungen setzen, Musik & Notizen.','I can open/close apps, sort downloads, check weather, set reminders, music & notes.');}]];
form.addEventListener('submit',function(e){var v=inp.value.trim();if(!v)return;for(var k=0;k<intents.length;k++){if(intents[k][0].test(v)){e.preventDefault();e.stopImmediatePropagation();inp.value='';msg('user',v);var it=intents[k];var el=it[2]?(document.getElementById(it[2])||dockBtn(it[2])):null;moveTo(el||inp,function(){msg('leon',it[1]());});return;}}moveTo(document.querySelector('.send-btn'));},true);
// dock
var dock=document.createElement('div');dock.className='pl-dock';
var apps=[['discord','<svg class="lm-ico" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 5h16v11H9l-5 4z"/></svg>'],['downloads','<svg class="lm-ico" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/></svg>'],['music','<svg class="lm-ico" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 18V5l11-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/></svg>'],['notes','<svg class="lm-ico" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 3h9l4 4v14H6z"/><path d="M9 12h7M9 16h5"/></svg>']];
apps.forEach(function(a){var b=document.createElement('button');b.type='button';b.dataset.app=a[0];b.innerHTML=a[1];b.title=a[0];b.addEventListener('click',function(){openApp(a[0]);});dock.appendChild(b);});
scr.appendChild(dock);
function dockBtn(n){return dock.querySelector('[data-app="'+n+'"]');}
var pop=document.createElement('div');pop.className='pl-pop';scr.appendChild(pop);
var playing=false;
function setPlay(v){playing=v;var eq=pop.querySelector('.pl-eq'),bt=pop.querySelector('.pl-play');if(eq)eq.classList.toggle('on',v);if(bt)bt.textContent=v?'Pause':'▶ Play';}
function openApp(n){
 if(n==='discord'||n==='downloads'){pop.classList.remove('show');var w=document.getElementById('win-'+n);moveTo(w,function(){if(w){w.style.transition='transform .3s';w.style.transform='scale(1.06)';setTimeout(function(){w.style.transform='';},300);}});return;}
 if(n==='music'){pop.innerHTML='<b>Tech House Mix</b><span class="pl-eq"><span></span><span></span><span></span><span></span></span><div style="margin-top:6px"><button type="button" class="pl-play"></button></div>';pop.querySelector('.pl-play').addEventListener('click',function(){setPlay(!playing);});setPlay(playing);}
 if(n==='notes'){var items=de()?['Mathe lernen','Gym (Mi)','Neuer DJ-Mix']:['Study maths','Gym (Wed)','New DJ mix'];pop.innerHTML='<b>'+T('Notizen','Notes')+'</b>'+items.map(function(t){return '<label><input type="checkbox"> <span>'+t+'</span></label>';}).join('');}
 moveTo(dockBtn(n),function(){pop.classList.add('show');});
}
// pointer drag carousel
var sw=document.getElementById('scene-wrap'),sx=null;
sw.addEventListener('pointerdown',function(e){if(e.pointerType==='touch')return;if(e.target.closest('.laptop-screen'))return;sx=e.clientX;});
window.addEventListener('pointerup',function(e){if(sx===null)return;var dx=e.clientX-sx;sx=null;if(Math.abs(dx)>60){var b=document.getElementById(dx<0?'next-btn':'prev-btn');b&&b.click();}});
})();