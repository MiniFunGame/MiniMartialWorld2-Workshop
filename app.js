const el = id => document.getElementById(id);
const root = el('page');
const all = Object.keys(topics);
function cards(category){
 return all.filter(id=>category==='全部'||topics[id][2]===category).map(id=>`<a class="card" href="#${id}"><img src="media/${id}.webp" alt=""><div><h3>${topics[id][0]}${icon('arrow')}</h3><p>${topics[id][1]}</p></div></a>`).join('');
}
function home(){
 return `<section class="hero"><div class="wrap"><div class="over">小小侠客模拟器 2</div>
 <h1><img src="media/title.svg" alt="创意工坊"><span class="seal">指南</span></h1>
 <p>想做一招武学，还是一段江湖奇遇？<br>从一个示例起步，写出你的江湖故事。</p>
 <div class="buttons"><a class="btn primary" href="#ai">${icon('book')} 开始创作</a><a class="btn" href="#examples">${icon('download')} 示例下载</a></div></div></section>
 <div class="wrap paths">${[['install','安装模组','文件怎么放、怎么启用'],['capabilities','能做什么','先看看想法能否实现'],['api','自己写 Lua','查字段、范围和示例'],['support','模组没生效','按游戏提示排查问题']].map(([id,t,n])=>`<a href="#${id}"><strong>${t} ${icon('arrow')}</strong><span>${n}</span></a>`).join('')}</div>
 <section class="wrap topics" id="topics"><div class="sectionHead"><h2>制作教程</h2>
 <div class="tabs">${['全部',...new Set(all.map(k=>topics[k][2]))].map((c,i)=>`<button class="${i?'':'chosen'}" aria-pressed="${!i}">${c}</button>`).join('')}</div></div>
 <div id="cards" class="grid">${cards('全部')}</div></section>
 <section class="banner"><div class="wrap"><h2>示例模组 · 末班渡船</h2><p>查看一套完整的模式，了解招式、计略和剧情如何一起运作。</p><a class="btn" href="#examples">浏览全部示例 ${icon('arrow')}</a></div></section>`;
}
function article(id){
 const [title,intro,category,pack]=pages[id];
 const side=k=>`<a class="${id===k?'active':''}" href="#${k}">${pages[k][0]}</a>`;
 const next=chapterOrder[chapterOrder.indexOf(id)+1];
 const brief={move:'moves',tactic:'moves',story:'journey',portrait:'hero',stage:'hero',combat:'battle',wish:'battle',storm:'battle',vfx:'battle',enemy:'mode',mode:'mode',ending:'mode',sects:'sect','quests-and-companions':'journey','battle-actions':'battle','battle-hooks':'battle','campaign-content':'mode','story-and-progression':'shop'}[id];
 const body = (brief?faq('获取专题文档 · AI 辅助',briefRow(brief)):'')+docs[id]().join('');
 return `<div class="wrap layout"><aside>${sidebar(side)}</aside><details class="mobileContents"><summary>全部章节</summary>${sidebar(side)}</details>
 <article class="article"><div class="crumb">${link('home','工坊首页')}　/　${category?link('topics','制作教程')+'　/　':''}${title}</div>
 <h1>${title}</h1><p class="lead">${intro}</p>
 ${pack&&id!=='storm'?`${id==='portrait'?portraitScene:`<img class="cover" src="media/${id}.webp" alt="">`}<div class="buttons">${zip(pack,'下载示例 · '+packs[pack][0])}<a class="btn" href="#install">安装方法</a></div>`:''}
 ${body}<div class="next">${link('topics','← 全部教程')}${next?link(next,pages[next][0]+' →'):link('home','工坊首页 →')}</div></article></div>`;
}
const portraitScene=`<div class="yard"><img id="playerArt" src="media/traveler.webp" alt="待替换的角色"><img src="media/guard.webp" alt="示例敌人"></div>
 <p>左侧是 traveler.png，右侧是 guard.png。</p>`;
function closeMenu(){
 el('nav').classList.remove('open');el('menu').setAttribute('aria-expanded','false');
}
function route(){
 const [key,query='']=location.hash.slice(1).split('?');
 const id=Object.prototype.hasOwnProperty.call(pages,key)||key==='topics'?key:'home';
 closeMenu();
 document.title=(pages[id]?pages[id][0]+' · ':'')+'创意工坊 · 小小侠客模拟器2';
 document.querySelectorAll('nav a').forEach(a=>a.classList.toggle('active',a.hash==='#'+(Object.prototype.hasOwnProperty.call(topics,id)||id==='start'?'topics':id)));
 root.innerHTML=pages[id]?article(id):home();
 mountGuide(id,new URLSearchParams(query));
 if(id==='topics')el('topics').scrollIntoView();else window.scrollTo(0,0);
 const active=document.querySelector('aside .active');if(active)active.parentNode.scrollTop=active.offsetTop-130;
}
el('menu').onclick=()=>el('menu').setAttribute('aria-expanded',String(el('nav').classList.toggle('open')));
el('up').onclick=()=>window.scrollTo(0,0);
root.oninput=e=>{filterGuide(e.target)};
async function copyText(value){
 try{await navigator.clipboard.writeText(value);return true}catch{
 const t=document.createElement('textarea');t.value=value;t.style.cssText='position:fixed;top:0;opacity:0';document.body.append(t);t.select();
 try{if(document.execCommand('copy'))return true}catch{}finally{t.remove()}
 const d=document.createElement('dialog');
 d.setAttribute('aria-label','手动复制');
 d.innerHTML='<form method="dialog"><span>浏览器未允许复制。请复制下方已选文字。</span><button aria-label="关闭">×</button></form><textarea readonly aria-label="待复制内容"></textarea>';
 d.className='copyFallback';document.body.append(d);
 d.onclose=()=>d.remove();
 const box=d.querySelector('textarea');box.value=value;d.showModal();box.focus();box.select();return false
 }
}
root.onclick=async e=>{
 const tab=e.target.closest('.tabs button');
 if(tab){
 document.querySelectorAll('.tabs button').forEach(b=>{b.classList.toggle('chosen',b===tab);b.setAttribute('aria-pressed',String(b===tab))});
 el('cards').innerHTML=cards(tab.textContent);
 }
 const b=e.target.closest('.copy');
 if(b&&!b.disabled){
 b.disabled=true;
 const old=b.innerHTML;
 const ok=await copyText(b.dataset.value||(b.dataset.case&&casePrompt(b.dataset.case))||samples.briefs[b.dataset.brief]?.[1]||samples[b.dataset.source]||samples.articles[b.dataset.article]||b.closest('.snippet').querySelector('pre').textContent);
 b.textContent=ok?'已复制 ✓':'请手动复制';
 setTimeout(()=>{b.innerHTML=old;b.disabled=false},1400);
 }
};
const index=Object.entries(pages).map(([id,[title,intro]])=>{
 const div=document.createElement('div');div.innerHTML=docs[id]?docs[id]().join(''):'';
 return [id,title,intro,(title+intro+div.textContent+(id==='move'?samples.FirstOar:'')).toLowerCase()];
});
function search(){
 const q=el('query').value.trim().toLowerCase();
 const results=index.filter(item=>item[3].includes(q)).sort((a,b)=>a[3].indexOf(q)-b[3].indexOf(q));
 const direct=q?quickResults(q):'';
 el('results').innerHTML=direct+results.map(([id,title,intro])=>`<a href="#${id}"><strong>${title}</strong><small>${intro}</small></a>`).join('')||'<p>没有找到相关内容，试试「招式」或「立绘」。</p>';
}
function find(){closeMenu();el('query').value='';search();el('finder').showModal();el('query').focus()}
el('query').oninput=search;
el('query').onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing){e.preventDefault();el('results').querySelector('a')?.click()}};
el('results').onclick=e=>{if(e.target.closest('a'))el('finder').close()};
document.querySelector('.find').onclick=find;
document.addEventListener('keydown',e=>{if(e.key==='/'&&!e.ctrlKey&&!e.metaKey&&!e.target.matches('input,textarea')&&!el('finder').open){e.preventDefault();find()}if(e.key==='Escape')closeMenu()});
document.addEventListener('click',e=>{const a=e.target.closest('a');if(a&&a.hash&&a.hash===location.hash&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey&&!e.altKey){e.preventDefault();route()}});
window.addEventListener('hashchange',route);
route();
