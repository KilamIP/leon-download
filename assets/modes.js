(function(){
if(!window.LM)return;var LM=window.LM;
var PRIV={modes:JSON.parse(JSON.stringify(LM.MODES)),de:Object.assign({},LM.I18N.de),en:Object.assign({},LM.I18N.en)};
var BIZ={
modes:[
{accent:'#60a5fa',accent2:'#cbd5e1',rgb:'96,165,250',rgb2:'203,213,225',
 de:{title:'BÜRO-AUTOPILOT',sub:'E-Mails sortieren, Rechnungen ablegen, Berichte öffnen — Leon erledigt Routine-Arbeit direkt an deinem PC.',badge:'Büro & Dateien',welcome:'Guten Morgen! Soll ich deine E-Mails sortieren oder die neuen Rechnungen ablegen?'},
 en:{title:'OFFICE AUTOPILOT',sub:'Sort emails, file invoices, open reports — Leon handles routine work right on your PC.',badge:'Office & Files',welcome:'Good morning! Shall I sort your inbox or file the new invoices?'}},
{accent:'#d4af37',accent2:'#f5d77a',rgb:'212,175,55',rgb2:'245,215,122',
 de:{title:'MEETINGS',sub:'„Hey Leon, fass das Meeting zusammen“ — Notizen, To-dos und Follow-up-Mail in Sekunden.',badge:'Meetings & Sprache',welcome:'Sag einfach „Meeting zusammenfassen“ — ich schreibe Notizen und To-dos.'},
 en:{title:'MEETINGS',sub:'“Hey Leon, summarize the meeting” — notes, to-dos and a follow-up mail in seconds.',badge:'Meetings & Voice',welcome:'Just say “summarize meeting” — I will write notes and to-dos.'}},
{accent:'#38bdf8',accent2:'#94a3b8',rgb:'56,189,248',rgb2:'148,163,184',
 de:{title:'TERMINE',sub:'Kalender, Erinnerungen und tägliche Routinen für Teams, Firmen und Selbstständige.',badge:'Termine & Routinen',welcome:'Ich behalte deine Termine im Blick und erinnere dich rechtzeitig.'},
 en:{title:'SCHEDULE',sub:'Calendar, reminders and daily routines for teams, companies and freelancers.',badge:'Schedule & Routines',welcome:'I keep track of your appointments and remind you in time.'}},
{accent:'#e2e8f0',accent2:'#d4af37',rgb:'226,232,240',rgb2:'212,175,55',
 de:{title:'RECHERCHE',sub:'Live-Web-Suche für Preise, Fakten und Wettbewerber — direkt als kurzer Bericht.',badge:'Recherche & Berichte',welcome:'Frag mich nach Preisen, Kunden-Infos oder Marktzahlen — ich suche live.'},
 en:{title:'RESEARCH',sub:'Live web search for prices, facts and competitors — delivered as a short report.',badge:'Research & Reports',welcome:'Ask me about prices, client info or market numbers — I search live.'}}],
de:{m0CardTitle:'Büro-Autopilot',m0CardDesc:'E-Mails sortieren, Rechnungen ablegen & Dateien ordnen.',m1CardTitle:'Meetings',m1CardDesc:'Per Sprache zusammenfassen — Notizen & To-dos sofort.',m2CardTitle:'Termine & Routinen',m2CardDesc:'Kalender, Erinnerungen & tägliche Auto-Aufgaben.',m3CardTitle:'Recherche & Berichte',m3CardDesc:'Live-Web-Suche, Zahlen & Berichte auf Knopfdruck.',
cmdDiscord:'E-Mails sortieren',cmdDownloads:'Rechnungen ablegen',cmdWeather:'Meeting zusammenfassen',cmdRemind:'Bericht öffnen',heroKicker:'KI-ASSISTENT FÜR FIRMEN & ARBEIT · v4.55.58',
featTitle:'Weniger Routine. Mehr echte Arbeit.',featSub:'Lionmate sieht deinen Bildschirm, hört auf „Hey Leon“ und erledigt Büro-Aufgaben direkt auf deinem PC — für Firmen, Teams & Selbstständige.',
f1T:'Büro-Aufgaben im Chat',f1D:'Mails sortieren, Rechnungen & Dateien ablegen, Fenster ordnen — bei wichtigen Schritten fragt Leon kurz nach.',f2T:'Meetings per Sprache',f2D:'„Hey Leon“ fasst Meetings zusammen, schreibt To-dos und entwirft die Follow-up-Mail.',f3T:'Live-Recherche',f3D:'Preise, Kunden-Infos, Fakten: Leon sucht in Echtzeit statt zu raten und liefert einen kurzen Bericht.',f4T:'Termine & Routinen',f4D:'„Erinnere mich an das Kundengespräch um 14 Uhr“ oder jeden Freitag automatisch den Wochenbericht öffnen.'},
en:{m0CardTitle:'Office Autopilot',m0CardDesc:'Sort emails, file invoices & organize files.',m1CardTitle:'Meetings',m1CardDesc:'Summarize by voice — notes & to-dos instantly.',m2CardTitle:'Schedule & Routines',m2CardDesc:'Calendar, reminders & daily auto-tasks.',m3CardTitle:'Research & Reports',m3CardDesc:'Live web search, numbers & reports on demand.',
cmdDiscord:'Sort emails',cmdDownloads:'File invoices',cmdWeather:'Summarize meeting',cmdRemind:'Open report',heroKicker:'AI ASSISTANT FOR BUSINESS & WORK · v4.55.58',
featTitle:'Less busywork. More real work.',featSub:'Lionmate sees your screen, listens for “Hey Leon” and handles office tasks right on your PC — for companies, teams & freelancers.',
f1T:'Office tasks in chat',f1D:'Sort mail, file invoices & documents, arrange windows — Leon asks briefly before important actions.',f2T:'Meetings by voice',f2D:'“Hey Leon” summarizes meetings, writes to-dos and drafts the follow-up email.',f3T:'Live research',f3D:'Prices, client info, facts: Leon searches live instead of guessing and returns a short report.',f4T:'Schedule & Routines',f4D:'“Remind me about the client call at 2 PM” or open the weekly report every Friday automatically.'}};
var RESP={discord:['42 E-Mails sortiert: 5 wichtig, 12 Rechnungen, Rest archiviert.','42 emails sorted: 5 important, 12 invoices, rest archived.'],downloads:['12 Rechnungen nach Monat in „Buchhaltung/2026“ abgelegt.','12 invoices filed by month into “Accounting/2026”.'],weather:['Meeting zusammengefasst: 3 Entscheidungen, 4 To-dos, Follow-up-Mail entworfen.','Meeting summarized: 3 decisions, 4 to-dos, follow-up email drafted.'],remind:['Wochenbericht Q4 geöffnet — Umsatz +8 % zur Vorwoche.','Weekly report Q4 opened — revenue +8% vs last week.']};
var mode=localStorage.getItem('lm-mode')==='privat'?'privat':'firma';
function fill(src){LM.MODES.forEach(function(m,i){Object.assign(m,JSON.parse(JSON.stringify(src.modes[i])));});['de','en'].forEach(function(l){Object.assign(LM.I18N[l],PRIV[l],src===PRIV?{}:src[l]);});}
var nav=document.querySelector('.top-actions');
var sw=document.createElement('div');sw.className='mode-switch';sw.setAttribute('role','group');sw.setAttribute('aria-label','Mode');
sw.innerHTML='<span class="ms-glider"></span><button type="button" id="mode-firma" data-m="firma"></button><button type="button" id="mode-privat" data-m="privat"></button>';
nav.insertBefore(sw,nav.firstChild);
function labels(){var de=LM.getLang()==='de';document.getElementById('mode-firma').innerHTML='<svg class="lm-ico" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5h6v2M3 13h18"/></svg> '+(de?'Firmen &amp; Arbeit':'Business &amp; Work');document.getElementById('mode-privat').innerHTML='<svg class="lm-ico" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 8h10a4 4 0 0 1 4 4v3a2 2 0 0 1-3.5 1.3L15 14H9l-2.5 2.3A2 2 0 0 1 3 15v-3a4 4 0 0 1 4-4z"/><path d="M8 11v3M6.5 12.5h3M16 12h.01M18 13.5h.01"/></svg> '+(de?'Privat &amp; Gaming':'Personal &amp; Gaming');}
function apply(m,anim){mode=m;localStorage.setItem('lm-mode',m);document.body.classList.toggle('mode-firma',m==='firma');document.body.classList.toggle('mode-privat',m==='privat');
 sw.querySelectorAll('button').forEach(function(b){b.classList.toggle('active',b.dataset.m===m);b.setAttribute('aria-pressed',b.dataset.m===m);});
 fill(m==='firma'?BIZ:PRIV);
 if(anim){document.body.classList.add('mode-anim');setTimeout(function(){document.body.classList.remove('mode-anim');},700);}
 LM.applyLang(LM.getLang());labels();}
sw.addEventListener('click',function(e){var b=e.target.closest('button');if(b&&b.dataset.m!==mode)apply(b.dataset.m,true);});
['lang-de','lang-en'].forEach(function(id){document.getElementById(id).addEventListener('click',function(){setTimeout(labels,0);});});
document.addEventListener('click',function(e){var c=e.target.closest&&e.target.closest('.cmd-chip');if(!c||mode!=='firma')return;e.stopImmediatePropagation();e.preventDefault();var de=LM.getLang()==='de';LM.addMsg('user',c.textContent);var r=RESP[c.dataset.cmd];setTimeout(function(){LM.addMsg('bot',r[de?0:1]);LM.showToast('Lionmate',r[de?0:1]);},450);},true);
apply(mode,false);
})();