const $=s=>document.querySelector(s), field=$('#field'), ctx=field.getContext('2d'), reader=$('#reader');
const reduce=matchMedia('(prefers-reduced-motion: reduce)');
let paused=false,t=0,last=0,w=0,h=0,opening=null,selected=null,trigger=null,scrollPhase=0,palette={};
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
function colors(){const c=getComputedStyle(document.documentElement);palette={ink:c.getPropertyValue('--ink').trim(),bg:c.getPropertyValue('--bg').trim(),accent:c.getPropertyValue('--accent').trim()}}
function resize(){w=innerWidth;h=$('.stage').offsetHeight;const d=Math.min(devicePixelRatio,2);field.width=w*d;field.height=h*d;ctx.setTransform(d,0,0,d,0,0);draw();drawJourney()}
function draw(){if(!reader.hidden&&!opening)return;ctx.clearRect(0,0,w,h);const spacing=w<761?28:32,cols=Math.ceil(w/spacing/2)*2+1,rows=Math.ceil(h/spacing)+2;const phase=t+(!reduce.matches&&!paused?scrollPhase*2:0);let progress=opening?clamp((performance.now()-opening.start)/720,0,1):0;let ease=1-Math.pow(1-progress,4);const fieldRect=field.getBoundingClientRect(),localRect=e=>{const r=e.getBoundingClientRect();return {left:r.left-fieldRect.left,right:r.right-fieldRect.left,top:r.top-fieldRect.top,bottom:r.bottom-fieldRect.top}};const intro=localRect($('.identity'));const entries=[...document.querySelectorAll('.entry, .stage > header, footer, .stage > .type-switcher')].map(e=>({rect:localRect(e),attenuation:e.matches('.entry')?.35:.06}));
for(let r=-1;r<rows;r++)for(let col=-1;col<cols;col++){
const a=col*.37+r*.28+phase*.7,b=col*.18-r*.43-phase*.53;let x=col*spacing+15*Math.sin(a)+8*Math.sin(b),y=r*spacing+15*Math.cos(b)+7*Math.cos(a*1.4);let alpha=.24+.36*(.5+.5*Math.sin(col*.31+r*.24+phase*.35));
// A quiet area protects identity; entries remain independent stationary HTML targets.
if(x>intro.left-30&&x<intro.right+30&&y>intro.top-25&&y<intro.bottom+25)alpha*=.035;
for(const {rect,attenuation} of entries){if(x>rect.left-20&&x<rect.right+20&&y>rect.top-18&&y<rect.bottom+18)alpha*=attenuation}
if(opening){const dx=x-opening.x,dy=y-opening.y,dist=Math.hypot(dx,dy)||1;const force=ease*180*Math.exp(-dist/650);x+=dx/dist*force;y+=dy/dist*force;alpha*=1-ease*.8}
if(opening)for(const {rect} of entries){if(x>rect.left-20&&x<rect.right+20&&y>rect.top-18&&y<rect.bottom+18)alpha=0}
ctx.globalAlpha=alpha;
const color=(col+2*r)%11===0?palette.accent:palette.ink;
const radius=2+1.1*Math.sin(col*.37+r*.28+phase*1.2);
ctx.beginPath();ctx.arc(x,y,radius,0,Math.PI*2);
if((col+r)%2===0){ctx.fillStyle=color;ctx.fill()}
else{ctx.strokeStyle=color;ctx.lineWidth=.8;ctx.stroke()}
ctx.globalAlpha=1
}
}
function frame(now) {
 if(!last)last=now;
 const visibleSurface=reader.hidden||animatedReaderSections.has(selected);
 const moving=!paused&&!reduce.matches&&!document.hidden;
 if(moving&&visibleSurface)t+=Math.min(now-last,50)/1000;
 last=now;
 if(moving&&visibleSurface||opening){if(reader.hidden||opening)draw();else drawReaderField()}
 requestAnimationFrame(frame);
}
function motionStatus() {
 const stopped=paused||reduce.matches;
 const label=reduce.matches?'Reduced motion':paused?'Resume motion':'Pause motion';
 for(const button of [$('#motion'),$('#reader-motion')].filter(Boolean)){
  button.textContent=label;button.disabled=reduce.matches;button.setAttribute('aria-pressed',String(stopped));
 }
 $('#motion-state').textContent=reduce.matches?'Reduced motion':paused?'Field paused':'Field in motion';
 draw();drawReaderField();
}
$('#motion').onclick=()=>{paused=!paused;motionStatus()};reduce.addEventListener('change',()=>{motionStatus();if(opening)finishOpen()});
$('#theme').onclick=()=>{document.documentElement.classList.toggle('dark');const label=document.documentElement.classList.contains('dark')?'Light theme':'Dark theme';$('#theme').textContent=label;$('#reader-theme').textContent=label;colors();draw();drawJourney()};
$('#reader-theme').onclick=()=>$('#theme').click();
addEventListener('resize',resize);addEventListener('scroll',()=>{scrollPhase=scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight);if(!paused&&!reduce.matches)draw()},{passive:true});
const sections = {experience:'Experience', work:'Projects', writing:'Errediemme', contact:'Contact'};
const animatedReaderSections = new Set(['experience','work','contact']);
const escapeHTML = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const htmlList = list => `<ul>${list.map(text => `<li>${escapeHTML(text)}</li>`).join('')}</ul>`;
const plainClick = event => !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey && event.button === 0;
let openingTimer, fieldScroll=0, pendingOptions={};
let experienceObserver;
const sectionScroll = new Map();
history.scrollRestoration='manual';

function intro(title, lead, note='') {
 return `<div class="reading page-intro"><h1 id="reader-title" tabindex="-1">${title}</h1><p class="lead">${lead}</p>${note ? `<p class="note">${note}</p>` : ''}</div>`;
}
function experienceStop(role, index) {
 const themes = experienceData.themes.filter(theme => role.themes[theme.id]);
 return `<article class="experience-stop" id="experience-${role.id}" data-experience="${role.id}">
  <div class="experience-date"><span>${escapeHTML(role.period)}</span>${index === 0 ? '<span class="current-role">Current role</span>' : ''}</div>
  <span class="stop-point" aria-hidden="true"></span>
  <div class="experience-copy">
   <h2 tabindex="-1"><a data-experience-link="${role.id}" href="#experience/${role.id}">${escapeHTML(role.id === 'digital-transformation' ? 'Department for Digital Transformation' : role.organisation)}</a></h2>${role.id === 'digital-transformation' ? '<p class="organisation-detail">Presidency of the Council of Ministers of Italy</p>' : ''}
   <p class="role-title">${escapeHTML(role.title)}</p>
   <p class="experience-summary">${escapeHTML(role.summary)}</p>
   ${themes.length ? `<div class="role-themes" aria-label="Themes in this experience">${themes.map(theme => `<span>${escapeHTML(theme.label)}</span>`).join('')}</div>` : ''}
   <details class="experience-details"><summary>Explore this experience</summary>
    ${htmlList(role.contributions)}
    ${role.tools.length ? `<p class="tools"><span>Tools & methods</span> ${role.tools.map(escapeHTML).join(' · ')}</p>` : ''}
    ${role.progression ? `<details class="role-progression"><summary>Roles and progression</summary><ol>${role.progression.map(step => `<li><h3>${escapeHTML(step.title)}</h3><p class="note">${escapeHTML(step.period)}</p>${htmlList(step.contributions)}</li>`).join('')}</ol></details>` : ''}
   </details>
  </div>
 </article>`;
}
function motionControl() {
 return '<div class="reader-motion-control"><button id="reader-motion" aria-pressed="false">Pause motion</button></div>';
}
function experiencePage() {
 return `${intro('Experience, <em class="word-teal">connected.</em>', 'Working across technology, strategy and adoption.', 'A path through the roles, decisions and systems behind my work.')}
 ${motionControl()}
 <div class="experience-graph"><svg class="experience-lines" aria-hidden="true"><path class="career-line"/></svg>
  ${experienceData.roles.map(experienceStop).join('')}
 </div>
 <div class="experience-foundation">
  <section><h2>Foundations in research.</h2><p>A mathematical background informs how I frame problems, question assumptions and work with models.</p><details><summary>Education & research</summary>${experienceData.education.map(item => `<div class="education-item"><h3>${escapeHTML(item.title)}</h3><p class="note">${escapeHTML(item.period)}</p><p>${escapeHTML(item.detail)}</p></div>`).join('')}<p class="note">${escapeHTML(experienceData.researchNote)}</p></details><details><summary>Certifications earned</summary><ul>${experienceData.certifications.map(item => `<li>${escapeHTML(item.title)}${item.date ? ` · ${escapeHTML(item.date)}` : ''}</li>`).join('')}</ul></details></section>
  <section class="experience-next"><h2>Ideas into practice.</h2><p>Personal projects explore agent workflows, knowledge systems and decision tools alongside my professional experience.</p><a href="#projects" data-route="work">Explore selected projects →</a><p class="note">These are personal projects, separate from employer work.</p><a href="#contact" data-route="contact">Discuss an idea or collaboration →</a></section>
 </div>`;
}
function row(item) {
 const related = item.type==='Article' ? items.filter(i=>i.id===item.related) : items.filter(i=>i.related===item.id);
 const context = {
  wiki: ['Personal project · AI & knowledge', 'Knowledge is easier to use when its sources and connections remain visible.'],
  geas: ['Personal project · Agent workflows', 'Reusable instructions, responsibilities and human review across agent workflows.'],
  openrisk: ['Personal project · Data product', item.problem],
  finance: ['Personal project · Decision support', item.problem],
  jem: ['Personal experiment · Machine learning', item.problem],
  economic: ['Anonymous topic preview', 'A modelling topic presented without employer attribution or confidential project details.']
 }[item.id];
 return `<article class="work-row" id="item-${item.id}"><h2 tabindex="-1">${escapeHTML(item.title)}</h2>${context ? `<p class="project-context">${escapeHTML(context[0])}</p>` : ''}<p class="project-summary">${escapeHTML(item.summary)}</p><div class="work-actions">${item.type==='Project' ? `<details><summary>Problem & contribution</summary>${context ? `<p class="contribution">${escapeHTML(context[1])}</p>` : ''}<p class="contribution">${escapeHTML(item.contribution || item.result)}</p>${item.contribution ? `<p class="contribution">${escapeHTML(item.result)}</p>` : ''}</details>` : ''}${item.source ? `<a href="${item.source}" target="_blank" rel="noreferrer">${escapeHTML(item.sourceName)} ↗</a>` : ''}${related.map(other => `<a href="${other.type==='Project' ? '#projects' : other.source}" ${other.type==='Project' ? `data-related="${other.id}"` : 'target="_blank" rel="noreferrer"'}>${other.type==='Project' ? 'Related project' : 'Related essay'}: ${escapeHTML(other.title)} →</a>`).join('')}</div>${item.id==='openrisk' ? `<details class="image-trial"><summary>Optional watercolor study</summary><figure><img src="assets/openrisk-watercolor.png" width="1536" height="1024" loading="lazy" alt="Watercolor study of paths crossing a river toward a small hospital; an imagined landscape."><figcaption>Illustration study · imagined landscape, not project evidence.</figcaption></figure></details>` : ''}</article>`;
}
function family(key, list) {
 return `${intro(key==='work' ? 'Selected <em class="word-teal">projects.</em>' : 'Errediemme', key==='work' ? 'Exploring AI, agents and data through hands-on projects.' : 'Writing connected to the work.', key==='work' ? 'Personal projects and experiments: a space to build, question and learn.' : '')}${key==='work' ? motionControl() : ''}<div class="reading-family"><aside class="content-index"><p>${key==='work' ? 'Explore the projects' : 'Explore the essays'}</p><nav aria-label="${key==='work' ? 'Projects' : 'Essays'}">${list.map(item=>`<a href="#item-${item.id}" data-item="${item.id}">${escapeHTML(item.title)}</a>`).join('')}</nav><a href="#experience" data-route="experience" class="index-return">Explore professional experience →</a></aside><div class="reading family-content">${list.map(row).join('')}${key==='writing' ? '<p><a href="https://errediemme.substack.com/" target="_blank" rel="noreferrer">Explore Errediemme ↗</a></p>' : '<div class="work-close"><p>Interested in the technical choices, or what adoption could look like in your organisation?</p><a href="#contact" data-route="contact">Start a conversation →</a></div>'}</div></div>`;
}
function content(key) {
 if(key==='work'||key==='writing')return family(key,items.filter(item=>item.type===(key==='work'?'Project':'Article')));
 if(key==='contact')return `<div class="contact-page">${intro('Start a <em class="word-teal">conversation.</em>', 'AI, agents and data — from technical choices to organisational adoption.')}${motionControl()}<div class="contact-body"><div class="contact-primary"><a href="https://www.linkedin.com/in/rauldemaio/" target="_blank" rel="noreferrer">Connect on LinkedIn ↗</a><p>For an exchange of ideas, a collaboration, or a conversation about AI strategy and adoption.</p><p class="note">Based in Rome, Italy.</p></div><div class="contact-links"><a href="https://github.com/radema" target="_blank" rel="noreferrer"><span>GitHub</span><span>Explore the code ↗</span></a><a href="https://errediemme.substack.com/" target="_blank" rel="noreferrer"><span>Errediemme</span><span>Read on Substack ↗</span></a><a href="#projects" data-route="work"><span>Projects</span><span>Explore the projects →</span></a><a href="#experience" data-route="experience"><span>Experience</span><span>Explore the context →</span></a></div></div></div>`;
 return experiencePage();
}
new ResizeObserver(entries=>{
 const height=entries[0].borderBoxSize?.[0]?.blockSize||entries[0].target.getBoundingClientRect().height;
 if(height>0)reader.style.setProperty('--reader-bar-height',height+'px');
}).observe($('.reader-bar'));
function rememberReading(){if(!reader.hidden&&selected)sectionScroll.set(selected,scrollY)}
function writeRoute(key){if(key==='work')key='projects';history.pushState(null,'',location.pathname+location.search+(key?'#'+key:''))}
function showReading(key,{history:push=true,restore=false}={}) {
 experienceObserver?.disconnect();
 $('#reader-field')?.remove();
 selected=key;
 reader.dataset.section=key;
 reader.dataset.readerSection=key;
 reader.classList.toggle('has-animated-field',animatedReaderSections.has(key));
 $('#reader-body').innerHTML=content(key);
 reader.hidden=false;
 document.body.classList.add('is-reading');
 $('.stage').inert=true;
 $('.stage').setAttribute('aria-hidden','true');
 document.querySelectorAll('.section-nav a').forEach(a=>{if(a.hash==='#'+(key==='work'?'projects':key))a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
 $('.skip').href='#reader-title';$('.skip').textContent='Skip to content';
 document.title=sections[key]+' — Raul de Maio';
 if(push)writeRoute(key);
 scrollTo({top:restore?(sectionScroll.get(key)||0):0,behavior:'instant'});
 $('#reader-title').focus({preventScroll:true});
 $('#announcement').textContent=sections[key];
 trigger=document.querySelector(`[data-section="${key}"]`)||$('.entry.writing');
 if(animatedReaderSections.has(key))setupReaderField();
 if(key==='experience')setupExperience();
 updateIndex();
}
function openSection(key,button,direct=false,options={}) {
 if(key==='journey')key='experience';
 if(key==='projects')key='work';
 if(!sections[key])return;
 if(!reader.hidden){rememberReading();showReading(key,options);return}
 if(opening)return;
 fieldScroll=scrollY;selected=key;pendingOptions=options;
 trigger=button||document.querySelector(`[data-section="${key}"]`)||$('.entry.writing');
 const rect=trigger.getBoundingClientRect(),canvasRect=field.getBoundingClientRect();
 opening={x:rect.x+rect.width/2-canvasRect.left,y:rect.y+rect.height/2-canvasRect.top,start:performance.now()};
 $('#announcement').textContent=`Opening ${sections[key]}`;
 if(reduce.matches||paused||direct)finishOpen();else openingTimer=setTimeout(finishOpen,740);
}
function finishOpen(){if(!opening)return;clearTimeout(openingTimer);opening=null;showReading(selected,pendingOptions)}
function returnToField({history:push=true}={}) {
 rememberReading();clearTimeout(openingTimer);opening=null;experienceObserver?.disconnect();
 reader.hidden=true;$('#reader-field')?.remove();$('#reader-body').replaceChildren();
 document.body.classList.remove('is-reading');$('.stage').inert=false;$('.stage').removeAttribute('aria-hidden');
 $('.skip').href='#entries';$('.skip').textContent='Skip to section entries';
 document.title='Raul de Maio — AI, agents and data';
 if(push)writeRoute(null);
 selected=null;scrollTo({top:fieldScroll,behavior:'instant'});
 document.querySelectorAll('.entry').forEach(entry=>entry.removeAttribute('data-returned'));
 if(trigger){trigger.dataset.returned='true';trigger.focus({preventScroll:true});const rect=trigger.getBoundingClientRect();if(rect.top<0||rect.bottom>innerHeight)trigger.scrollIntoView({block:'nearest',behavior:'instant'})}
 resize();$('#announcement').textContent='Back to field';
}
function focusExperience(id,{open=true,focus=true}={}) {
 const article=document.querySelector(`[data-experience="${id}"]`);if(!article)return false;
 if(open)article.querySelector('.experience-details').open=true;
 const heading=article.querySelector('h2');
 if(focus)heading.focus({preventScroll:true});
 article.scrollIntoView({block:'start',behavior:'instant'});
 return true;
}
function syncRoute() {
 const [rawKey,id]=location.hash.slice(1).split('/'),key=rawKey==='journey'?'experience':rawKey==='projects'?'work':rawKey;
 if(sections[key]){
  if(reader.hidden||selected!==key)openSection(key,null,true,{history:false,restore:!id});
  if(key==='experience'&&id)focusExperience(id);
 }else if(!reader.hidden||opening)returnToField({history:false});
}
function focusItem(id){const article=$('#item-'+id);if(!article)return;article.querySelector('h2').focus({preventScroll:true});article.scrollIntoView({block:'start',behavior:'instant'});updateIndex()}
function updateIndex(){if(reader.hidden||!['work','writing'].includes(selected))return;const rows=[...document.querySelectorAll('.work-row')];let current=rows[0];for(const row of rows)if(row.getBoundingClientRect().top<$('.reader-bar').getBoundingClientRect().bottom+120)current=row;document.querySelectorAll('[data-item]').forEach(a=>{if('item-'+a.dataset.item===current?.id)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')})}
function setupReaderField() {
 const canvas=document.createElement('canvas');canvas.id='reader-field';canvas.setAttribute('aria-hidden','true');
 reader.insertBefore(canvas,$('#reader-body'));
 motionStatus();
}
function setupExperience() {
 experienceObserver=new ResizeObserver(()=>drawJourney());
 experienceObserver.observe($('.experience-graph'));
 requestAnimationFrame(drawJourney);
 const id=location.hash.split('/')[1];if(id)focusExperience(id);
}
function drawJourney() {
 drawReaderField();
 const graph=$('.experience-graph');if(!graph)return;
 const svg=$('.experience-lines'),rect=graph.getBoundingClientRect();
 const dots=[...graph.querySelectorAll('.stop-point')].map(point=>{const box=point.getBoundingClientRect();return {x:box.x-rect.x+box.width/2,y:box.y-rect.y+box.height/2}});
 svg.setAttribute('viewBox',`0 0 ${rect.width} ${rect.height}`);
 const pathFor=points=>points.map((point,index)=>index?`C${points[index-1].x} ${points[index-1].y+(point.y-points[index-1].y)/2} ${point.x} ${points[index-1].y+(point.y-points[index-1].y)/2} ${point.x} ${point.y}`:`M${point.x} ${point.y}`).join(' ');
 $('.career-line').setAttribute('d',pathFor(dots));
 drawReaderField();
}
function drawReaderField() {
 const canvas=$('#reader-field');if(!canvas||reader.hidden)return;
 const width=innerWidth,height=innerHeight,dpr=Math.min(devicePixelRatio,2);
 const context=canvas.getContext('2d');
 if(canvas.width!==Math.round(width*dpr)||canvas.height!==Math.round(height*dpr)){
  canvas.width=Math.round(width*dpr);canvas.height=Math.round(height*dpr);context.setTransform(dpr,0,0,dpr,0,0);
 }
 context.clearRect(0,0,width,height);
 const spacing=width<761?28:32;
 for(let row=-1;row<Math.ceil(height/spacing)+2;row++)for(let col=-1;col<Math.ceil(width/spacing)+2;col++){
  const a=col*.37+row*.28+t*.7,b=col*.18-row*.43-t*.53;
  const x=col*spacing+15*Math.sin(a)+8*Math.sin(b),y=row*spacing+15*Math.cos(b)+7*Math.cos(a*1.4);
  context.globalAlpha=.12+.12*(.5+.5*Math.sin(col*.31+row*.24+t*.35));
  context.strokeStyle=context.fillStyle=(col+2*row)%11===0?palette.accent:palette.ink;
  context.beginPath();context.arc(x,y,2+1.1*Math.sin(col*.37+row*.28+t*1.2),0,Math.PI*2);
  if((col+row)%2===0)context.fill();else{context.lineWidth=.8;context.stroke()}
 }
 context.globalAlpha=1;
}
$('.skip').onclick=event=>{if(reader.hidden)return;event.preventDefault();const title=$('#reader-title');title.focus({preventScroll:true});title.scrollIntoView({block:'start',behavior:'instant'})};
document.querySelectorAll('.entry[data-section]').forEach(link=>link.onclick=event=>{if(!plainClick(event))return;event.preventDefault();openSection(link.dataset.section,link)});
document.querySelectorAll('[data-field-link]').forEach(link=>link.onclick=event=>{if(!plainClick(event))return;event.preventDefault();returnToField()});
document.querySelectorAll('.section-nav a[href^="#"]').forEach(link=>link.onclick=event=>{if(!plainClick(event))return;event.preventDefault();const key=link.hash==='#projects'?'work':link.hash.slice(1);if(key!==selected)openSection(key,null,true)});
$('#home').onclick=event=>{if(!plainClick(event))return;event.preventDefault();scrollTo({top:0,behavior:reduce.matches?'instant':'smooth'})};
// Delegate reader actions so native details keep their own keyboard and open states.
reader.addEventListener('click',event=>{
 if(event.target.closest('#reader-motion')){$('#motion').click();return}
 const link=event.target.closest('a');if(!link||!plainClick(event))return;
 if(link.dataset.experienceLink){event.preventDefault();const id=link.dataset.experienceLink;writeRoute('experience/'+id);focusExperience(id);return}
 if(link.dataset.route){event.preventDefault();openSection(link.dataset.route,null,true);return}
 if(link.dataset.item){event.preventDefault();focusItem(link.dataset.item);return}
 if(link.dataset.related){event.preventDefault();const item=items.find(item=>item.id===link.dataset.related);openSection(item.type==='Project'?'work':'writing',null,true);focusItem(item.id)}
});
addEventListener('popstate',syncRoute);addEventListener('hashchange',syncRoute);
addEventListener('scroll',updateIndex,{passive:true});
document.fonts.ready.then(()=>{resize();drawJourney()});
colors();resize();motionStatus();requestAnimationFrame(frame);syncRoute();
