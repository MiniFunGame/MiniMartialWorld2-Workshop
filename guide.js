// The same local data drives the site and the downloadable AI reference.
const sections=[
 ['从这里开始',['ai','install','start','capabilities','walkthrough']],
 ['制作教程',Object.keys(topics)],
 ['开发参考',['api','ids',...Object.keys(samples.chapters)]],
 ['下载与帮助',['examples','support','publish','updates']]
];
const sidebar=render=>sections.map(([title,keys])=>'<b>'+title+'</b>'+keys.map(render).join('')).join('');
const chapterOrder=sections.flatMap(s=>s[1]);
Object.assign(pages,{
 ai:['AI 辅助','先想好玩家会遇到什么、能做哪些选择。你可以自己修改示例，也可以借助 AI 整理思路、检查脚本。'],
 walkthrough:['从想法到成品','五个不用准备图片和音效的案例。先看提问方法，再对照脚本，最后到游戏里验证。'],
 install:['安装与启用','已有 ZIP 或两个代码文件？从这里开始。以下步骤适用于 Windows 横屏版。'],
 capabilities:['能做什么','选一个接近你想法的示例，看看能改哪些地方。'],
 api:['接口手册','按字段名或中文用途查询。先看所在的表，再查取值、条件和示例。'],
 ids:['资源与对决 ID','原版武学、道具按中文名引用，对决用 stage。点击右侧的值复制。'],
 examples:['示例下载','从最小的借桨开始，或选择最接近自己想法的一包。每次只启用一个示例。'],
 publish:['分享与更新','让另一个人能从空文件夹装好你的作品，也让老玩家知道怎样继续玩。'],
 updates:['版本与兼容','模组版本、接口版本和游戏版本是三件事。'],
 support:['安装与排错','复制游戏详情里的第一条提示，或输入「不触发」「重复」「图片」等关键词。']
});
const action=(id,t)=>'<a class="btn" href="#'+id+'">'+t+icon('arrow')+'</a>';
const actions=(...items)=>'<div class="buttons">'+items.join('')+'</div>';
const download=(path,label)=>'<a class="btn" download href="'+path+'">'+icon('download')+label+'</a>';
const copySource=(key,label)=>'<button class="btn copy" data-source="'+key+'">'+icon('copy')+label+'</button>';
const prompts=[
 ['第一次做模组','请先读附件 MODDING.md，替我做《小小侠客模拟器2》模组。通常模式第四月遇到船夫，选学「逆潮掌」（威力155%，内力60，冷却2，命中回最大气血10%，不限次数）或拿30铜钱。只用文字。请给完整 manifest.json、main.lua，打包时只套一层作品文件夹。附上两条路线各自的测试步骤。不能提供附件就按文件分别贴出全部内容。'],
 ['制作一套武学','按附件设计围绕【连击／反击／回血】的流派。说明获取月份、招式、计略和装配方式。列出触发时机、影子追击是否计数、每场上限与冷却。先做一招一计，不用外部素材，交付完整文件。'],
 ['写任务与分支','我想写【故事】。先画出接取、拒绝、完成、过期四条路径。需要在目标页主动前往，跨月记录进度。把奖励放在完成分支，拒绝后不能领奖。请交付完整文件和逐月测试表。'],
 ['创建独立模式','我的模式叫【名称】，希望【开场资源、关键月份、敌人、结局】。按附件选择有效的原版终局，列出模式和每个事件的绑定关系，只影响本模式，给出两条可达路线和完整文件。'],
 ['评估一个想法','我要实现【玩法】。请把每个效果对应到文档中的表、字段和示例。分开说明能直接做的、需取舍的和缺少依据的部分。暂时不要写代码，先让我确认取舍。'],
 ['修改现有作品','请在附件里的原作上只改【需求】。保留模组 ID、旧存档标记、未改动的机制和素材路径，更新版本与文案。列出改动、旧档影响，给出完整替换文件及回退办法。'],
 ['修复报错','我附上开发文档、实际清单和脚本。游戏版本【填写】，第一条报错【原文】，复现步骤【模式、月份、选择】，预期【填写】，实际【填写】。请定位具体表和字段，解释原因，只修复相关问题，返回完整修复文件和复测步骤。'],
 ['分享前检查','请逐项审查附件。检查大小写、文件层级、唯一 ID、资源、引用、字段范围、无条件退出、触发次数、奖励重复、更新兼容和未获授权的素材。按严重程度列出问题及验证方法。不要声称已实机运行。']
];
function briefRow(key){
 const [title,body]=samples.briefs[key];
 return '<div class="brief"><strong>'+title+'<small>'+Math.ceil(new TextEncoder().encode(body).length/1024)+' KiB</small></strong><button class="copy" data-brief="'+key+'">'+icon('copy')+' 复制</button><a href="briefs/'+key+'.md" download>'+icon('download')+' 下载</a></div>';
}
docs.ai=()=>[
 p('想马上试一次？打开'+link('walkthrough','五个完整案例')+'，一键复制玩法和对应的开发规则，无需另传附件。'),
 '<div class="guideBox"><h2>第一步　准备开发资料</h2>'+
 p('文档包含可用字段、原版名称、战斗规则和完整示例。需要辅助时，可以把它作为附件提供给你常用的 AI。')+
 actions('<a class="btn primary" download href="MODDING.md">'+icon('download')+'下载 MODDING.md</a>',copySource('manual','复制完整文档'))+
 p('只做一种玩法？可以改用下面的一份专题文档，里面已有规则和对应的完整例子。')+'</div>',
 faq('按玩法选一份短文档 · 适合附件或字数有限的 AI',Object.keys(samples.briefs).map(briefRow).join('')+p('已有自己的代码时，也可以'+ '<a download href="AI_GUIDE.md">只取精简约定</a>，同时提供你的清单和脚本。')),
 h('第二步　说清你想怎么玩'),p('复制这段就能试做第一招。修改引号里的招式名和具体数值，就能换成自己的想法。'),
 snippet(prompts[0][1],prompts[0][0]),
 ...prompts.slice(1).map(([t,s])=>faq(t,snippet(s,'提示词 · 替换【】里的文字'))),
 h('第三步　拿到文件，回游戏试两次'),
 p('收到 ZIP 后按'+link('install')+'放好。只有代码时，把两个代码块分别保存为同名文件，别把说明文字或代码围栏复制进去。'),
 p('以上面的逆潮掌为例，新开通常模式，第四月选学掌，在装配页上阵。气血不满时命中一次，查看是否恢复最大气血的 10%。再新开一局选钱，确认只得 30 铜钱。'),
 tip('如果 AI 说“已验证”，请看它具体做了什么。只检查 JSON，无法证明游戏能加载脚本，更无法证明两条分支都能走通。'),
 actions(action('install','安装方法'),action('support','排查问题'),action('publish','准备分享'))];
docs.install=()=>[
 h('1　先找到作品文件夹'),p('第一次试用可下载借桨。已有作品就直接解压。看见 index.html 时，你解压的是整站，请到 downloads 里再选一个作品 ZIP。'),
 actions(zip('FirstOar','下载借桨'),action('examples','其他示例')),
 p('解压后找同时包含这两个文件的那一层。若只有散落的文件，新建一个作品文件夹，把它们和 assets 一起放进去。Windows 资源管理器里打开「文件扩展名」，排除 main.lua.txt、manifest.json.txt。'),
 snippet('LuaMods/\n└── FirstOar/\n    ├── manifest.json\n    └── main.lua','正确层级 · 不要再套一层 FirstOar'),
 h('2　放入 LuaMods'),p('启动一次游戏，再把下面这一行粘贴进文件资源管理器地址栏。若找不到，先去掉末尾的 LuaMods，进入上一级后新建 LuaMods。将作品文件夹放进去。'),snippet(dir,'Windows 地址栏'),
 h('3　启用后新开一局'),p('打开主菜单「模组」，选中「借桨 · 起步篇」，点「未启用」状态章，变成「已启用」后回首页。新开通常模式，到第四月选「以掌作桨」，在装配页找回舟掌。其他示例请按各自说明选模式和月份。'),
 '<figure class="gameShot"><a href="media/enabled.png" target="_blank" rel="noopener"><img src="media/enabled.png" loading="lazy" alt="游戏模组页，右侧详情的状态一栏显示已启用"></a><figcaption>以「月下茶棚」为例。右侧状态章显示绿色「已启用」后，点左上方「首页」。点图可看大图。</figcaption></figure>',
 h('4　学会之后，把招式带入战斗'),p('已学会的招式需上阵。打开「角色」→「技能」，点「招式」右侧的齿轮，翻页找到新招并点击，确认名字出现在上方栏位。计略用下一行的齿轮。'),
 faq('看图找到两个齿轮和上阵位置',screenshot('equip','角色 → 技能。右侧有两枚金色齿轮，上方对应招式，下方对应计略。')+screenshot('loadout','点击下方可用的招式卡，再检查上方是否出现招式名。图中「明心见性」已上阵。')),
 p('如果刚才看到的是「选择可修炼的招式」，选中只会加入修炼计划。先修炼，再回来上阵。'),
 faq('领完第一招，为什么回到主界面？',p('首月在「偷师学艺」选完招式就会返回主界面。继续行动或休息推进月份，完成后续教学，再到示例要求的月份查看。无需等待首月再弹一张事件卡。')),
 faq('装的是 Steam 订阅作品？',p('使用支持订阅的 Steam 版本时，等待客户端完成下载，进入游戏刷新模组列表，再启用。避免同时启用相同 ID 的本地副本。')),
 faq('如何停用或换回原版？',p('回到模组页点已启用状态章停用。保留测试前的存档和原包。此前获得的铜钱、物品等可能已经记入存档，想从初始状态验证请开新局。')),
 actions(action('support','列表里没看到'),action('ai','自己创作'))];
const abilities=[
 ['自创招式、命中回血','move','先发招式，再到装配页上阵。'],
 ['计略、低血触发','tactic','拿到计略后还需装配。'],
 ['定时奇遇、选择与分支','story','区分定时事件、随机事件和后续对话。'],
 ['任务、同行伙伴','quests-and-companions','在目标页查看进度，一次只能有一名伙伴同行。'],
 ['拜师、晋升和传承','sects','独立门派和原版宗门可共存。'],
 ['商店、道具与制作','campaign-content','用本包道具 ID 连接配方与剧情交付。'],
 ['新增侠客、难度','base','侠客沿用原版可选模板。'],
 ['新模式和结局','mode','可定制周目、连战与尾声，终局从原版三场中选。'],
 ['出招策略、战斗选卡','battle-hooks','横屏对决有效，留意死斗阶段的限制。'],
 ['立绘、音效与图集','vfx','仅使用支持的格式和本包清单中登记的素材。']
];
docs.capabilities=()=>[h('可以从这些玩法开始'),...abilities.map(([name,key,note])=>p(link(key,name)+'　'+note)),
 h('有条件才能做到'),p('脚本可以配置'+link('settings','设置默认值')+'，当前简化面板没有切换按钮。让玩家在剧情选项里做决定，就能用 flags 记住偏好。'),
 h('当前没有开放的功能'),p('模组无法直接改游戏界面、调用 Unity 对象、联网或读写任意文件。想做独立地图时，可以考虑把地点写成可前往的任务和相连的对决。先确认这样的体验符合你的想法。'),action('ai','让 AI 评估我的创意')];
const packGuide={
 GreenLeaf:['move','入门 · 收费选项与免费出口','move'],CloudSword:['storm','战斗 · 每三次命中选卡','combat'],
 HerbalEscort:['quests-and-companions','任务 · 护送与招募','story'],NorthernPass:['mode','模式 · 买票、连战与三种尾声','ending'],
 SpiritPill:['campaign-content','经营 · 第一次制作才发钱','examples'],
 FirstOar:['move','新手 · 改一招','start'],DockGuard:['portrait','入门 · 换图','portrait'],LastFerry:['mode','进阶 · 完整周目','mode'],
 NightWatch:['quests-and-companions','任务 · 主动前往','night'],FerryWatch:['quests-and-companions','伙伴 · 好感与同行','story'],
 InkSect:['sects','门派 · 晋升传承','stage'],TidePost:['story-and-progression','经营 · 材料交付','examples'],
 MoonlitTeahouse:['base','侠客 · 随机奇遇','support'],TrainingGround:['portrait','侠客 · 练习人偶','portrait'],
 PineLanternTrial:['campaign-content','独立模式 · 修炼与技艺','mode'],SnowPass:['story-and-progression','连战 · 分支结局','ending'],
 RainNeedle:['battle-hooks','战斗 · 连击与状态','combat'],DrumRing:['battle-hooks','战斗 · 敌人策略','enemy'],StormSeal:['storm','战斗 · 选卡与祈愿','storm']};
const packTags=['FirstOar',...Object.keys(packGuide).filter(k=>k!=='FirstOar')];
const cases={
 GreenLeaf:['moves','通常模式第四月给我一次选择。付十钱学青叶指，威力 125%，命中恢复最大气血的 12%，不限次数。没钱也能离开。','收费选项要和免费出口并列。自创招式用 move 发内部 ID，uses 留空才能不限次数。','先试钱不够的情况，再准备十钱重试。学会后上阵，确认能反复施放。'],
 CloudSword:['battle','通常模式第四月学破云剑，每三次命中选回血 15% 或追加 150% 攻击。影子命中不计，自动战斗选追击。','命中回调先排除影子，再读取本场计数。第三次弹出选项时把计数清零，auto = 2 指向第二项。','找足够耐打的对手。数本招第 3 次与第 6 次有效命中，分别试回血和追击，再开自动战斗验证。'],
 HerbalEscort:['journey','第四月接护送药童，次月开始从目标页主动拜访两次，最迟第七月完成。奖励 50 铜钱，药童立刻同行，每两次主角行动回血 5%。','任务进度控制领奖。把第二次拜访的奖励、完成和招募写在同一个选项，检查未接任务时记录是否为空。','第四月接取后当月不能去，第五、六月分别拜访。另开一局拒绝，再试接取后拖到第八月，均不应领奖。'],
 SpiritPill:['shop','通常模式第七到十月每月卖一份十钱灵芝。用两份制一颗灵芝丸，战斗时回血 20%，首次制成才奖励 50 铜钱。','购买和制作分开。每次制作都给药丸，只有未记录首次奖励标记时才同时给钱。','第七、八月各买一份并制作，再于第九、十月重复。应拿到两颗丸子，只有第一次额外给钱。'],
 NorthernPass:['mode','独立模式开局多 25 钱。第五月花 15 钱买票，再决定是否连战两人。放弃退 5 钱，获胜奖 40 钱。第十四月打赢宗微后按经历写三种尾声。','收费和对决不能放在同一个选项。先买票，跳转到 linked 再选择迎战。用两个标记区分胜利和退票。','分别走不买、退票和连战获胜三条路线。三条线都打赢宗微，核对尾声。连战失败时应回到普通尾声。']
};
const casePrompt=k=>'请依据下方《小小侠客模拟器2》模组文档交付一份新的纯文本模组。'+cases[k][1]+'\n不要照搬示例署名和模组 ID。没有文件工具时请给出两个完整文件及保存方法。\n\n'+samples.briefs[cases[k][0]][1];
docs.walkthrough=()=>[p('选一个接近你想法的例子，点「复制需求和规则」，粘贴给 AI。只改最前面的玩法描述即可，后面的接口资料可以原样保留。'),
 ...Object.entries(cases).flatMap(([k,[brief,idea,rule,test]])=>[
 h(samples.packs[k].title),p('“'+idea+'”'),actions('<button class="btn primary copy" data-case="'+k+'">'+icon('copy')+'复制需求和规则</button>',zip(k,'下载对照包'),action(packGuide[k][0],'看对应教程')),
 p(rule),tip('回游戏验证　'+test),faq('对照完整代码',snippet(samples[k+'Manifest'],'manifest.json')+snippet(samples[k]))])];

const categories={
 '全部':packTags,
 '新手':['FirstOar','GreenLeaf','DockGuard','MoonlitTeahouse'],
 '剧情与伙伴':['HerbalEscort','NightWatch','FerryWatch','InkSect','TrainingGround'],
 '战斗':['CloudSword','StormSeal','SnowPass','RainNeedle','DrumRing'],
 '模式与经营':['NorthernPass','LastFerry','SpiritPill','TidePost','PineLanternTrial'],
 '无需自带素材':packTags.filter(k=>!samples.packs[k].assets?.length)
};
function filterPacks(query){
 const category=el('packq').dataset.category;
 const hits=categories[category].filter(k=>{
  const m=samples.packs[k];
  return [k,m.title,m.id,m.description,packGuide[k][1]].join(' ').toLowerCase().includes(query);
 });
 el('packCount').textContent=hits.length?'共 '+hits.length+' 个示例':'没有找到。请切回全部，或试试「招式」「同行」「连战」。';
 el('packs').innerHTML=hits.map(packCard).join('');
}
function packCard(key){
 const [id,tag,img]=packGuide[key],m=samples.packs[key];
 return '<div class="pack"><img loading="lazy" src="media/'+img+'.webp" alt=""><section><h3>'+esc(m.title)+'</h3><small>'+tag+'</small>'+p(esc(m.description))+zip(key,'下载 ZIP')+action(id,'看教程')+
 faq('查看源码与清单',snippet(samples[key+'Manifest'],'manifest.json')+snippet(samples[key]))+'</section></div>';
}
docs.examples=()=>[p('下载后按'+link('install')+'放好。请 AI 二次创作时，把清单和脚本一起给它，保留原有素材。'),
 '<div class="shelf">'+Object.keys(categories).map(k=>'<a href="#examples?category='+encodeURIComponent(k)+'">'+k+'</a>').join('')+'</div>',
 inputBox('packq','搜索玩法、作品名或文件名'),'<p id="packCount" role="status"></p>',
 '<div id="packs" class="packs"></div>'];
function inlineMd(s){
 return esc(s).replace(/\x60([^\x60]+)\x60/g,'<code>$1</code>').replace(/\*\*([^*]+)\*\*/g,'<strong>$1</strong>');
}
function screenshot(src,caption){
 return '<figure class="gameShot"><a href="media/'+src+'.png" target="_blank" rel="noopener"><img loading="lazy" src="media/'+src+'.png" alt="'+esc(caption)+'"></a><figcaption>'+esc(caption)+'</figcaption></figure>';
}
function chapter(text){
 const out=[],lines=text.split('\n');
 for(let i=0;i<lines.length;i++){
  let s=lines[i].trim();
  if(!s||/^# /.test(s))continue;
  if(s.startsWith('```')){
   const code=[];
   while(++i<lines.length&&!lines[i].startsWith('```'))code.push(lines[i]);
   out.push(snippet(code.join('\n'),'Lua · '+(code.join('').trim().startsWith('return {')?'参考示例':'局部写法')));
  }else if(s.startsWith('|')){
   let html='<table>';
   for(;i<lines.length&&lines[i].trim().startsWith('|');i++){
    const cells=lines[i].trim().slice(1,-1).split('|').map(c=>c.trim());
    if(/^:?-+:?$/.test(cells[0]))continue;
    const t=html==='<table>'?'th':'td';
    html+='<tr>'+cells.map(c=>'<'+t+'>'+inlineMd(c)+'</'+t+'>').join('')+'</tr>';
   }
   i--;out.push(html+'</table>');
  }else if(s.startsWith('## ')){
   out.push(h(inlineMd(s.slice(3))));
   if(s.includes('从任务页主动推进'))out.push(screenshot('quest','灯市巡夜 · 从「目标」翻到任务页，按钮显示「前往灯市」。进度和截止月份在任务标题下方。'));
   if(s.includes('登记伙伴'))out.push(screenshot('companion','渡口寻舟 · 翻到伙伴页，核对同行状态、好感和助战频率。看到「暂别」就表示这位伙伴已在同行。'));
  }
  else if(s.startsWith('### '))out.push('<h3>'+inlineMd(s.slice(4))+'</h3>');
  else out.push(p(inlineMd(s.replace(/^- /,'• '))));
 }
 return out;
}
for(const [key,title] of Object.entries(samples.chapters)){
 pages[key]=[title,'接口详解 · 适用于包含相应扩展的横屏版本'];
 docs[key]=()=>[actions(copySourceArticle(key),...packTags.filter(k=>packGuide[k][0]===key).map(k=>zip(k,samples.packs[k].title))),...chapter(samples.articles[key])];
}
function copySourceArticle(key){return '<button class="btn copy" data-article="'+key+'">'+icon('copy')+'复制本章</button>'}
const apiLabels={
 'main.lua':'顶层模块',moves:'自创招式 威力 回血',tactics:'计略 防御',heroes:'新增侠客',difficulties:'难度',techniques:'调整与替换原版招式',portraits:'立绘',modes:'独立模式',hooks:'周目回调',encounters:'奇遇 剧情',stage_opponents:'追加敌人',trainings:'修炼',crafts:'技艺 配方',items:'道具 商店',finales:'终局 结局',duels:'对决 连战',quests:'任务',companions:'伙伴 同行',statuses:'状态',battle_hooks:'战斗回调',resources:'战斗资源',animations:'特效 图集',sects:'门派',settings:'脚本设置'};
const ref=samples.reference;
const fieldKeys=['main.lua',...ref.fields['main.lua'],...Object.keys(ref.fields).filter(k=>k!=='main.lua'&&!ref.fields['main.lua'].includes(k))];
const inputBox=(id,label)=>'<input class="lookup" type="search" id="'+id+'" aria-label="'+label+'" placeholder="'+label+'">';
docs.api=()=>[p('输入 <code>heal_on_hit</code>、<code>门派</code> 或 <code>quests.visit</code>。展开后点击字段复制。查层级时，先从 main.lua 顶层模块开始。'),
 actions(download('data/api.json','下载字段与对决 JSON'),action('base','接口用法'),action('capabilities','按玩法找教程')),
 tip('有些字段省略时有特殊含义。例如 uses 省略表示不限次数，手填 0 会报错。条件、互斥和引用规则请结合各章阅读。'),
 inputBox('fieldq','搜索字段或用途'),'<p id="fieldCount" role="status"></p><div id="fieldList"></div>'];
function copyValue(v){return '<button class="copy" data-value="'+esc(v)+'"><code>'+esc(v)+'</code> '+icon('copy')+'</button>'}
function matchingFields(q){return fieldKeys.filter(k=>[k,apiLabels[k]||'',...ref.fields[k]].join(' ').toLowerCase().includes(q))}
function filterFields(q){
 const hits=matchingFields(q).sort((a,b)=>Number(b===q)-Number(a===q));
 el('fieldCount').textContent=hits.length?'共 '+hits.length+' 组字段':'没有这个字段。核对下划线，或试试中文用途。';
 el('fieldList').innerHTML=hits.map((k,i)=>{
  const label=k+'　'+(apiLabels[k]||'')+(ref.caps[k]?' · 最多 '+ref.caps[k]+' 项':'');
  const rows=ref.fields[k].map(f=>'<tr><td>'+copyValue(f)+'</td><td>'+esc(ref.types[k]?.[f]||'')+' '+(ref.fields[f]&&k==='main.lua'?'<a href="#api?q='+encodeURIComponent(f)+'">查看字段 →</a>':'')+'</td></tr>').join('');
  return '<details'+(i===0?' open':'')+'><summary>'+esc(label)+'</summary><table><tr><th>字段</th><th>读取规则与下级表</th></tr>'+rows+'</table></details>';
 }).join('');
}
const named=samples.names;
const groups={
 stage:['对决',samples.ids],
 skill:['原版招式',named.HasOriginalSkill.map(n=>[named.HasOriginalRewardSkill.includes(n)?'skill · 可发放':'仅招式引用',n])],
 item:['原版道具',named.HasOriginalItem.map(n=>[named.HasOriginalBagItem.includes(n)?'item · 可入背包':'非背包道具',n])],
 hero:['侠客模板',ref.characters.map(n=>['heroes.template',n])],
 finale:['终局',ref.finales.map(n=>[samples.ids.find(x=>x[1]===n)?.[0]||'modes.finale',n])]};
const idGroups=Object.keys(groups);
const lookupRows=idGroups.flatMap(k=>groups[k][1].map(([label,id])=>[label,id,k]));
docs.ids=()=>[p('本包自创招式用内部 ID。这里列出的是原版名称和对决标识。阶段剧情的月份为最早出现时间，同年多条剧情可能只抽到一条。'),
 actions(download('data/names.json','武学与道具 JSON'),download('data/api.json','对决与字段 JSON')),
 '<div class="shelf">'+idGroups.map(k=>'<a href="#ids?type='+k+'">'+groups[k][0]+' '+groups[k][1].length+'</a>').join('')+'<a href="#ids?type=all">全部</a></div>',
 inputBox('idq','输入名称或 ID'),'<p id="count" role="status"></p><table><thead><tr><th>用途或剧情</th><th>点击复制</th></tr></thead><tbody id="rows"></tbody></table>'];
function matchIds(q,type='all'){return lookupRows.filter(([label,id,k])=>(type==='all'||type===k)&&(label+' '+id).toLowerCase().includes(q))}
function filterIds(q){
 const type=el('idq').dataset.type;
 const hits=matchIds(q,type);
 el('rows').innerHTML=hits.map(([label,id])=>'<tr><td>'+esc(label)+'</td><td>'+copyValue(id)+'</td></tr>').join('');
 el('count').textContent=(groups[type]?.[0]||'全部')+' · '+hits.length+' 条'+(hits.length?'':'，请切换类别或缩短关键词。');
}
const issues=[
 ['列表里找不到模组','没显示 搜不到 缺少 manifest.json 缺少 main.lua 旧版模组','打开 LuaMods 下的作品文件夹，第一层要同时看见清单和脚本。文件扩展名不能是 .txt。确认没有多套一层，也没有直接放 ZIP。','install'],
 ['找不到可追加对手的关卡','stage_opponents.stage 关卡ID 追加敌人','只使用当前对决表右栏的完整 ID，注意大小写和后缀。旧教程的北朔入关第七年十月对手已换成北朔前军统领，重新搜索「北朔」复制。旧版清除混混等对决已不在可用列表内。','ids'],
 ['读档提示模组有变化','未安装 未启用 内容已变 设置已变 存档差异 新增','先取消读取，原存档会保留。想延续旧玩法时，恢复原包、版本和启用组合，再重新读档。确认继续会沿用你现在启用的组合，建议事先备份。','updates'],
 ['已学会却无法出招','上阵 装配 找不到招式 计略 齿轮 技能','已学会的招式需上阵。打开「角色」→「技能」，点「招式」右侧的齿轮，翻页找到新招并点击，确认名字出现在上方栏位。计略用下一行的齿轮。再检查内力、冷却和剩余次数。','install'],
 ['选完奖励卡却没有学会招式','雪关 融雪掌 踏霜步 修炼计划 招式未获得 move_choices skill_choices','想让玩家当场二选一并学会，就写两个剧情选项，分别用 effect.move 或 effect.skill。用 move_choices 或 skill_choices 弹出的奖励卡会加入修炼计划，完成修炼后才学会。已学或正在修炼的招式会跳过。','story-and-progression'],
 ['显示「需处理」或「版本变化」','模组文件已变化 未启用 无法读取模组','点开作品看第一条提示。先确认来源和改动，再刷新并重新启用。新开测试局排除旧档影响。','updates'],
 ['manifest.json 格式有误','JSON 对象 apiVersion 标题长度 UTF-8 version','清单用标准 JSON，键和文本用英文双引号。删除注释、最后一个逗号和代码围栏。apiVersion 写数字 1，version 用字符串。标题最多 64 字符且不超过 120 个 UTF-8 字节。','start'],
 ['必须保留至少一个无条件免费选项','使用 choice.deliver、cost 或 when 免费出口','例如付十钱学招式时，另加一项 { title = "离开" }。不要给离开项写价格、交付或判断函数。','walkthrough'],
 ['对决选项和其他字段冲突','对决分支 不能和 duel 同时使用 把结算效果写入 同一个选项','收费、交付和普通奖励不能直接写在发起对决的选项里。先付费并用 next 进入 linked，再从新选项里发起对决。把胜负结算放进 duels.win 或 loss。','walkthrough'],
 ['文本拼接或函数参数报错','文本拼接请使用 minihero.text 脚本参数请显式命名','用 minihero.text("你好，", c.hero) 拼接，不用两个英文句点。最多八段，总长 480 字。手动列出参数，别用三个点代替。','story-and-progression'],
 ['已有相同 id 的模组启用','重复 冲突 同名 唯一 需要 3 至 64 个字符','更新同一作品就停用旧副本，检查是否同时有订阅和本地版。独立新作请改清单 id，开头用小写字母，余下仅限小写字母、数字、点、短横线或下划线。另查招式、计略、模式等名称是否冲突。','publish'],
 ['包含未知字段','未知字段 不支持 接口','先看报错中的表名。例如 money 可写在剧情效果里，战斗选卡里用 heal 或 attack。核对拼写、层级和游戏构建，再让 AI 删除没有依据的字段。','api'],
 ['数值或文本不合要求','之间的整数 需要是最多 需要填写 布尔值 字的文本','数字不要加引号、百分号或小数。遇到上下限按提示改，界面上的百分比通常用整数。别把省略时的内部值直接填回脚本。','api'],
 ['脚本语法错误或超限','引号未闭合 语法内容过多 超出文件大小限制 语法嵌套过深 文本拼接 单段 Lua 文本过长 指令 执行超限 unexpected symbol syntax','去掉 Markdown 标记，核对英文逗号、引号、花括号和 end。只保留一个顶层 return。脚本最多 32 KiB 和 1600 个语法单元，清单最多 12 KiB。避免长循环，拼接请用 minihero.text。','ai'],
 ['立绘、封面或声音没有显示','图片 素材 assets 重复列出 音效 WAV PNG jpg 1024','封面 preview.png 或 preview.jpg 与清单同层。素材放 assets，清单只写小写文件名，合计最多 8 个。每张图最大 1 MiB、边长最多 1024。WAV 需 16 位 PCM、最多 3 秒且不超过 512 KiB。','vfx'],
 ['指定月份没有触发剧情','不触发 没出现 模式 奇遇 无条件免费选项','只启用一包，确认模式和累计月份。固定月份用 scheduled，别留成 random。检查 when、once 和存档进度，使用条件、交付或费用时保留一个免费出口。','story-and-progression'],
 ['改了数值却没有生效','旧档 上阵 没有获得 计略 装配 触发','确认编辑的是当前启用的目录。刷新、重新启用、新开一局。检查获得途径和装配，替换原版招式要先把原招上阵。journey_start 只在新局结算。','move'],
 ['找不到引用的招式、对决或任务','找不到本模组 找不到原版 next 剧情不能循环 manual linked','原版武学用精确名称，自创武学用本包 ID。choice.duel 要对应 duels.id，next 指向 linked，任务 visit.story 指向 manual。检查是否误用了显示名称。','ids'],
 ['任务页无法再次前往','目标页 前往 灰色 过期 进度','检查任务是否已接、仍在期限内且未完成。重复访问的 manual 剧情要填 once = false。同一个手动剧情每月最多结算一次，选择离开也会用掉当月机会。','quests-and-companions'],
 ['没有设置或上传按钮','Steam 上传 发布 设置 调整','当前简化面板没有可确认的设置切换和作品上传按钮。用剧情选项让玩家自行选择，先分享独立作品 ZIP。','publish']
];
function issueMatches(q){
 if(!q)return issues;
 const normalized=q.toLowerCase().replace(/[「」。，：:【】]/g,' ');
 return issues.filter(([title,keys,desc])=>[title,keys,desc].join(' ').toLowerCase().includes(q)||[title,...keys.split(' ')].some(k=>k.length>=2&&normalized.includes(k.toLowerCase())));
}
function issueHtml(rows){return rows.map(([t,,d,k])=>faq(t,p(d+'　'+link(k)))).join('')}
docs.support=()=>[inputBox('errorq','粘贴报错，或输入「不触发」'),'<div id="errors">'+issueHtml(issues)+'</div>',
 h('让 AI 协助定位'),p('只发送相关脚本、清单和报错。先删去本机用户名、存档路径和账号信息。'),snippet(prompts[6][1],'排错提示词')];
docs.publish=()=>[
 h('把作品交给另一个人试装'),p('先把原件备份到 LuaMods 之外。把作品文件夹压成 ZIP，压缩包内只保留一个同名作品目录。用空目录解压，确认无需你的其他文件也能加载。'),
 snippet('MoonPalm.zip\n└── MoonPalm/\n    ├── manifest.json\n    ├── main.lua\n    ├── preview.png  （可选封面）\n    └── assets/      （有登记素材时）','分享包层级'),
 h('分享前逐项核对'),'<div class="checklist">'+['已换成自己的作品 ID、作者和说明，版本号与文件一致','已从 ZIP 解压到空目录，能看到清单和脚本','只启用这一包，新局验证了获得途径、拒绝分支和重复触发','核对了素材授权，没有打包存档、账号资料、聊天记录或无关文件','说明了实测版本、旧档影响、需要装配的内容和已知冲突'].map(t=>'<label><input type="checkbox"> '+t+'</label>').join('')+'</div>',
 p('你可以把 ZIP 和下面的介绍一起分享。若你的游戏版本没有上传入口，请直接分发文件。网站不会代你上传或登录任何账号。'),
 snippet('作品名、作者、版本：\n适用游戏版本：\n玩法与获得方式：\n模式、月份、装配条件：\n安装与停用：\n旧档影响及已知冲突：\n本次改动：\n素材来源与使用许可：','作品介绍模板'),
 h('给旧作品发更新'),p('保留清单 id 和仍需读取的剧情标记，递增 version。备份旧包，再用完整新目录替换，避免遗漏或残留素材。若更新失败，恢复旧包和更新前的存档。'),action('updates','查看兼容规则')];
docs.updates=()=>[h('三个版本分别看哪里'),table([['apiVersion','清单中的数字 1。相同编号的游戏构建也可能开放不同功能。'],['version','作者自己维护的文本，例如 1.0.1。更新作品沿用原 id。'],['游戏版本','记录你实际测试使用的游戏版本。战斗选卡等功能需要带对应扩展的横屏版。']]),
 h('读旧档时出现模组核对'),p('看到「未安装」「未启用」「内容已变」或「新增」时，先核对列表。取消读取会保留原存档。希望沿用旧玩法就先恢复原来的文件和启用组合。确认继续会按当前启用的模组运行，可能影响后续剧情和奖励。请先备份，测试更新优先开新局。'),
 h('两个模组一起开会怎样'),p('最多同时启用 16 包，相同 id 只能启用一个版本。新增侠客、模式、招式、计略等重名会冲突。多个替换规则同时满足条件时，按模组 id 的字符顺序优先采用第一条。招式数值调整会合计，再限制到允许范围。'),
 p('先分别验证两个包，再同时启用。如果分开正常、一起异常，记录两份清单的 id、版本和复现步骤。停用不会撤回已写入存档的奖励。'),
 h('本版指南的变化'),p('雷印引仙 1.0.1 调整了请仙选项，让原版祈愿结算提供卡面写的 1 点愿力。更新后请重新启用。'),p('新增 模组开发文档、原版名称与字段查询、任务和伙伴等专题、错误检索与独立示例 ZIP。旧版选卡和招式页面保留 Lua 教程，修改与打包由玩家自行完成。'),actions(action('ai','取用开发文档'),action('support','遇到问题'))];
function filterGuide(target){
 const q=target.value.trim().toLowerCase();
 if(target.id==='packq')filterPacks(q);
 if(target.id==='fieldq')filterFields(q);
 if(target.id==='idq')filterIds(q);
 if(target.id==='errorq'){
  const hits=issueMatches(q);
  el('errors').innerHTML=issueHtml(hits)||tip('未识别这条提示。试试只粘贴字段名，或用下方提示词让 AI 排查。');
  if(q&&hits.length)el('errors').querySelector('details').open=true;
 }
}
function mountGuide(id,params){
 const field={ids:'idq',support:'errorq',api:'fieldq'}[id];
 if(field){
  const box=el(field);
  box.value=params.get('q')||'';
  if(id==='ids'){
   const t=params.get('type');
   box.dataset.type=[...idGroups,'all'].includes(t)?t:box.value?'all':'stage';
   document.querySelectorAll('.shelf a').forEach(a=>a.classList.toggle('current',a.hash.endsWith('='+box.dataset.type)));
  }
  filterGuide(box);
 }
 if(id==='examples'){
  const category=params.get('category');
  const box=el('packq');
  box.dataset.category=Object.keys(categories).includes(category)?category:'全部';
  box.value=params.get('q')||'';
  document.querySelectorAll('.shelf a').forEach(a=>a.classList.toggle('current',a.textContent===box.dataset.category));
  filterPacks(box.value.trim().toLowerCase());
 }
}
function quickResults(q){
 const result=(url,t,s)=>'<a href="#'+url+'"><strong>'+esc(t)+'</strong><small>'+esc(s)+'</small></a>';
 const hits=matchIds(q).slice(0,4).map(([label,id,k])=>result('ids?type='+k+'&q='+encodeURIComponent(id),label,id));
 const api=matchingFields(q).filter(k=>k!=='main.lua').slice(0,3).map(k=>result('api?q='+encodeURIComponent(k),k,'字段查询 · '+(apiLabels[k]||'接口手册')));
 const errors=issueMatches(q).slice(0,2).map(([t])=>result('support?q='+encodeURIComponent(t),t,'安装与排错'));
 const packsFound=packTags.filter(k=>(k+packGuide[k][1]+samples.packs[k].title+samples.packs[k].id+samples.packs[k].description).toLowerCase().includes(q)).slice(0,4).map(k=>result('examples?q='+k,samples.packs[k].title,'示例下载'));
 return [...hits,...packsFound,...api,...errors].join('');
}

// Offline browsers may open text attachments instead of honoring download.
document.addEventListener('click',e=>{
 const a=e.target.closest('a[download]');
 if(!a||location.protocol!=='file:')return;
 const path=a.getAttribute('href');
 const text=path.startsWith('briefs/')?samples.briefs[path.slice(7,-3)]?.[1]:{'MODDING.md':samples.manual,'AI_GUIDE.md':samples.quick+'\n','data/api.json':JSON.stringify(samples.reference,null,2)+'\n','data/names.json':JSON.stringify(samples.names,null,2)+'\n'}[path];
 if(!text)return;
 e.preventDefault();
 const url=URL.createObjectURL(new Blob([text],{type:'application/octet-stream'}));
 const save=document.createElement('a');save.href=url;save.download=path.split('/').pop();save.click();
 setTimeout(()=>URL.revokeObjectURL(url),30000);
});
