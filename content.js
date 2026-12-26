const topics = {
  move: ['自创招式','设置招式威力、消耗和命中效果。','战斗系统','FirstOar'],
  tactic: ['编写计略','用气血和回合数控制被动效果。','战斗系统','FirstOar'],
  portrait: ['替换立绘','用自己的画替换角色与敌人立绘。','角色与剧情','DockGuard'],
  story: ['编写剧情','安排事件、对白与分支选项。','角色与剧情','LastFerry'],
  enemy: ['添加敌人','配置对手招式，安排援军与奖励。','战斗系统','LastFerry'],
  stage: ['设计关卡','给原版对决增加敌人，编排连战。','模式与关卡','DockGuard'],
  mode: ['创建模式','设定开局资源、敌人强度与期限。','模式与关卡','LastFerry'],
  ending: ['改写结局','修改原版终局，让选择影响尾声。','角色与剧情','LastFerry'],
  combat: ['战斗事件','给招式和计略绑定条件、追击和冷却。','进阶战斗','StormSeal'],
  wish: ['祈愿与咒','调用先贤、愿力和五种原版咒。','进阶战斗','StormSeal'],
  storm: ['编写战斗选卡','让命中触发选卡，设置卡面和自动选择。','进阶战斗','StormSeal'],
  vfx: ['特效与音效','导入自己的序列帧图集和声音。','进阶战斗','StormSeal']
};
const pages = {
  start:['新手入门','安装一个模组，改动一行脚本，在游戏里看到结果。'],
  ...topics,
  examples:['示例下载','每个压缩包都包含完整的清单和脚本。解压后，按文件夹名放进 LuaMods。'],
  ids:['对决 ID 索引','按敌人、剧情或 ID 查找原版对决。点击右侧 ID 即可复制。'],
  support:['常见问题','安装、启用、图片导入与版本更新。']
};
const packs = {
 StormSeal:['雷印引仙','storm','进阶战斗','上阵混混拳法，通常模式第四月到惊雷台试招。内含三选一、祈愿、咒、PNG 序列帧和 WAV 音效。'],
 FirstOar:['借桨','move','起步示例','通常模式第四月，选「以掌作桨」习得回舟掌。适合第一次修改脚本。'],
 DockGuard:['渡口来客','portrait','立绘与敌人','通常模式选人时查看沈砚秋。第一年二月，练习人偶后会出现撑篙人。内含两张 PNG。'],
 LastFerry:['末班渡船','mode','综合示例','在选择关卡页翻到同名模式。第四月学艺，第七月挑战连战，第十四月挑战宗微。']
};
const dir = String.raw`%USERPROFILE%\AppData\LocalLow\Mini Martial World\小小侠客模拟器2\LuaMods`;
const icon = id => `<svg aria-hidden="true"><use href="#${id}"/></svg>`;
const esc = s => String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const h = title => `<h2>${title}</h2>`;
const p = t => `<p>${t}</p>`;
const tip = t => `<div class="tip">${t}</div>`;
const link = (id,title) => `<a href="#${id}">${title||pages[id][0]}</a>`;
const zip = (id,title) => `<a class="btn primary" href="downloads/${id}.zip" download>${icon('download')} ${title||('下载'+packs[id][0])}</a>`;
const faq = (q,a) => `<details><summary>${q}</summary>${a}</details>`;
const table = rows => `<table><thead><tr><th>字段</th><th>作用与取值</th></tr></thead><tbody>${rows.map(([k,v])=>`<tr><td><code>${k}</code></td><td>${v}</td></tr>`).join('')}</tbody></table>`;
function snippet(source,name='main.lua'){
 const colored = esc(source).replace(/--[^\n]*|&quot;.*?&quot;|\b(?:\d+|true|false)\b/g,m=>`<span class="${m.startsWith('--')?'comment':m.startsWith('&')?'str':'num'}">${m}</span>`);
 return `<div class="snippet"><div class="codehead">${name}<button class="copy">${icon('copy')} 复制</button></div><pre>${colored}</pre></div>`;
}
const src=samples.LastFerry;
function block(a,b){
 const start=src.indexOf('    '+a+' = {\n');
 const end=b?src.indexOf('\n    '+b+' = {\n',start):src.lastIndexOf('\n}');
 return src.slice(start,end);
}
const docs={
 start:()=>[
 p('只想安装？完成第 1、2 步后跳到第 4 步，直接验证「回舟掌」。也可以先看 '+link('install')+'。'),h('1. 下载起步示例'),p('准备好 Windows 版游戏和一个能保存 UTF-8 的文本编辑器。先启动游戏一次，再下载下面的 ZIP。'),
 `<div class="buttons">${zip('FirstOar','下载起步包 · ZIP')}</div>`,
 h('2. 放入游戏目录'),p('把下面的路径粘贴到文件资源管理器地址栏。若提示找不到文件夹，先打开它的上一级，再新建 LuaMods。'),snippet(dir,'Windows'),
 p('解压文件，把 FirstOar 文件夹整个放进去。打开这个文件夹就应该能看到下面两个文件。'),snippet('LuaMods/\n└── FirstOar/\n    ├── manifest.json\n    └── main.lua','目录结构'),
 h('3. 给招式换个名字'),p('打开刚放进游戏目录的 main.lua，找到 <code>name = "回舟掌"</code>，把引号里的三个字改成你起的名字。保留 <code>id = "oar"</code>，选项靠这个标识发放招式。用 UTF-8 保存。'),
 h('4. 在游戏中验证'),p('主菜单 → 模组 → 借桨 · 起步篇。点击「未启用」状态章，看到「已启用」后回首页。新开通常模式，在第四月的「借桨」事件选「以掌作桨」，再到装配页查找新名字。'),
 tip('之后每次改动，切回「模组」刷新。遇到「版本变化」时重新启用。新开局能避免旧档保留的招式数值干扰测试。'),
 h('5. 建立自己的作品'),p('复制示例文件夹，修改副本的 manifest.json。换成独立的 id、标题、作者和介绍。更新同一作品时沿用原 ID，递增 version。'),
 snippet(samples.FirstOarManifest,'manifest.json'),
 p('id 长度 3 到 64 个字符，以小写字母开头，后面可以使用小写字母、数字、点、短横线和下划线。清单最多 12 KiB，脚本最多 32 KiB。制作时先只启用一个包。'),
 p('还没跑起来？查看 '+link('support')+'。已经能看见名字？下一步可以试试调威力。')],
 move:()=>[
 p('想让招式消耗雷印、施咒或触发选卡？查看 '+link('combat')+'、'+link('wish')+' 和 '+link('vfx')+'。'),
 h('读懂一招完整的写法'),p('下面是起步包的全部脚本。先把回舟掌改名，再将 power 改为 155。招式描述需要自己同步更新。想请 AI 改写？'+link('ai','复制创作提示词')+'。'),snippet(samples.FirstOar),
 h('定义和发放'),p('在 <code>moves</code> 内写招式，在选项的 <code>effect</code> 中用 <code>move = "oar"</code> 发给玩家。加第二招时，在 moves 表内复制条目，用逗号分开，换一个 ID，再给它安排获取方式。每包最多 8 招。'),
 table([['power','普通伤害倍率的百分数，10 到 400。'],['mana / cooldown','内力消耗 0 到 800，冷却 0 到 8。'],['ready / accurate','分别控制开场就绪和忽略闪避，填 true 启用。'],['uses','每战可用 1 到 20 次，省略时不限次数。'],['heal_on_hit','命中后按气血上限恢复 0 到 30%。'],['art','原版招式图名。示例沿用基础剑法。']]),
 tip('验证时进入通常模式，第四月选「以掌作桨」。将招式上阵，在气血不足时命中一次，再观察回复。')],
 tactic:()=>[
 p('也可以用 '+link('combat','计略专属事件')+' 写出「祈愿后获得雷印」等自定义机制。'),
 h('给角色一个被动效果'),p('以起步包为底稿，把下面的完整内容保存为 FirstOar/main.lua。第四月第一项同时发放招式和计略。要保留已有创作，只合并 tactics 表和选项的 tactic 字段。'),snippet(samples.tactic),
 h('控制生效条件'),table([['health_below','气血百分比不高于这个数时才生效，取值 1 到 100。'],['guard','减伤 0 到 30%。'],['damage_bonus','增伤 0 到 50%。'],['turn_mana / every','内力回复 0 到 15%，每隔 1 到 20 个自身回合触发。'],['opening_cooldown','开场缩短 0 到 4 回合冷却。']]),
 p('想改成持续回蓝，可以将 <code>health_below = 50, guard = 20</code> 换为 <code>turn_mana = 10, every = 2</code>，再同步修改 description。'),
 tip('拥有计略后还要装配。半血减伤的示例在气血等于一半时也生效。每包最多 8 条。可单独使用 hooks，没有回调时需填写非零效果。')],
 portrait:()=>[
 h('准备文件'),p('解压渡口来客，把自己的透明底 PNG 放入 DockGuard/assets 文件夹。使用原文件名 traveler.png 就能替换沈砚秋，guard.png 是追加对手的图。'),snippet(samples.DockGuardManifest,'manifest.json'),
 h('绑定到角色'),p('清单中的 assets 和脚本只写文件名。下方为完整脚本。只想替换沈砚秋时，删掉 stage_opponents 整段，保留最外层右括号。'),snippet(samples.DockGuard),
 h('检查显示效果'),p('通常模式开新局，查看选人页和角色详情。若画中人朝左，在对应条目加 <code>faces_left = true</code>。脸放在图片上半部居中，头像裁切更自然。'),
 tip('每包最多 8 张图片，每张不超过 1 MiB，宽高分别不超过 1024 像素。使用小写英文、数字、短横线和下划线命名，扩展名用 .png 或 .jpg。')],
 story:()=>[
 h('选定时间和模式'),p('在 LastFerry/main.lua 找到顶层 encounters。下方是完整的事件区块，连战引用同一文件的 duels。先试改「半张船票」里的 text，再改选项的 title。'),snippet(block('encounters'),'main.lua · encounters'),
 h('把事件接到一起'),table([['scheduled','在指定月份触发。first_turn 和 last_turn 相同就只限定一个月。'],['mode','normal 指通常模式，ferry 是示例自建模式的 ID。'],['dialogue','按顺序写 speaker 和 text。'],['choices','每个选项的 title 显示给玩家。effect 发奖励，duel 发起对决。'],['linked / next','用 next 指向另一个 linked 事件的 ID。胜负分支用 win_next 和 loss_next。']]),
 p('如果希望撕票的人看到全新剧情，复制 shore 条目，改 ID 为 tear，再把撕票选项改成 <code>next = "tear"</code>。保留落败后的 shore，就能分开两条路线。'),
 tip('开「末班渡船」新局，第七月检查两个选项。若要改原版终局对白，参见 '+link('ending')+'。')],
 enemy:()=>[
 h('定义对手'),p('在 LastFerry/main.lua 的 duels 表里找到拦船客。首次修改可以换掉 name、intro 或技能，保留 id 让原有事件继续找到他。'),snippet(block('duels','finales'),'main.lua · duels'),
 table([['power','敌人生成分数，0 到 8000。它会影响敌人强度。'],['skills / moves','原版招式写全名，自创招式写本包 ID，合计最多 4 招。'],['tactics','本包的计略 ID，最多 4 项。'],['reinforcements','依次加入至多 3 位对手，不能填自己或已经带有援军的对手。'],['win / loss','整场胜利或失败后的效果。money 发铜钱，flags 记录剧情状态。']]),
 h('让玩家遇到他'),p('事件选项填 <code>duel = "toll"</code>，它会指向上面的首位对手。若增加新的独立对手，给新条目唯一 ID 并把新选项指向它。每包最多 4 场自定义对决。'),
 tip('测试「末班渡船」第七月的硬闯选项。两人连战结束后，检查胜败是否分别进入 ticket 和 shore。')],
 stage:()=>[
 h('向原版关卡追加敌人'),p('使用渡口来客示例，修改 stage_opponents 中的 stage。可从 '+link('ids')+' 复制目标 ID，保留大小写。'),snippet(samples.DockGuard),
 p('通常模式领完入门招式，休息到第一年二月，完成修炼教学。先看练习人偶，随后出场的就是撑篙人。把 PracticeDummyEvent 改成 SameSchoolFreshmanEvent 后，他会改到三月的「同门新生」。'),
 tip('每包最多追加 8 人，同一对决最多 4 人。指定随机对决的 ID 仍要等原版事件实际出现。'),
 h('编排独立连战'),p('如果关卡要由玩家选择是否进入，改用 '+link('enemy','自定义对决')+'。在首位敌人的 reinforcements 列出后续对手 ID，整场的胜负奖励和后续剧情都写在首位敌人身上。'),
 p('常见安排是第一位只有基础剑法，第二位开始使用玩家也能学到的招式。测试时分别走通胜利、落败、主动离开三种情况。完整例子见 '+link('examples','末班渡船')+'。')],
 mode:()=>[
 h('注册新模式'),p('使用末班渡船示例。顶层 modes 在「选择关卡」里添加入口，每个模组最多 4 项。先改 title 和 opening，游戏里的关卡名称与清单中的模组标题可以不同。'),snippet(block('modes','duels'),'main.lua · modes'),
 table([['start','新局初始效果。money = 30 会额外发放 30 枚铜钱。'],['enemy_bonus','在难度基础上追加 0 到 12 级敌人强化。'],['reward_bonus_percent','额外提高奖励 0 到 100 个百分点。'],['finale','从三场原版终局中选一个 ID。'],['finale_turn','期限为第 13 到 120 月，前一月出现预兆。']]),
 h('限定剧情和结局'),p('把只属于该模式的 encounters 和 finales 条目的 mode 对准同一个 ID。示例是 <code>ferry</code>。若更改模式 ID，记得一起调整这些引用。'),
 tip('刷新后从选择关卡页进入「末班渡船」，检查开场和第四月事件。第 14 月对应第二年二月，默认示例在这里挑战宗微。')],
 ending:()=>[
 h('替换原版终局对白'),p('下面是一份独立脚本。复制起步包、给清单换一个唯一 ID，再用它替换 main.lua。通常模式实际进入楼玄生的终局时才会生效。'),snippet(samples.ending),
 h('让先前的行为决定尾声'),p('下面这段取自综合示例，只用于替换 LastFerry 顶层的 finales。拦船客的 win 会写入 <code>flags = { boarded = 1 }</code>。终局胜利时用 <code>==</code> 判断这个值。'),snippet(block('finales','encounters'),'main.lua · finales'),
 p('omen 是预兆，description 是事件牌介绍，entrance 是出场对白，epilogue 是胜利尾声。每场最多写四项结局，按顺序取第一项符合条件的内容，无条件条目放在最后。'),
 tip('测试时让一局赢下渡口连战，另一局撕票，再分别打赢宗微。前者应看到后院，后者看到茶铺。')],
 support:()=>[
 faq('列表里找不到模组',p('检查 ZIP 是否已经解压，避免多套一层目录。LuaMods/FirstOar/ 下应直接包含 main.lua 和 manifest.json。打开文件扩展名显示，排除 main.lua.txt。')+snippet(dir,'Windows')),
 faq('显示「需处理」或「版本变化」',p('点开右侧详情看第一条提示。检查英文引号、括号、逗号、UTF-8 编码和唯一的模组 ID。文件变化后，确认内容再点击状态章重新启用。')),
 faq('改了数值却没有生效',p('回主菜单切到模组刷新，确认启用的是刚编辑的文件夹。旧档可能保留已习得的招式定义，请开新局验证，并确认招式和计略已装配。')),
 faq('指定月份没有触发剧情',p('先只启用一个包。借桨用通常模式，末班渡船要在选择关卡页翻到对应模式。检查 mode 和触发月份，留意事件是否已经完成。')),
 faq('角色图或封面没有显示',p('角色素材需要同时存在于 assets 文件夹和清单名单里。作品封面用 preview.png 或 preview.jpg，和清单放同层。每张图片最多 1 MiB，宽高各不超过 1024 像素。')),
 faq('怎样把作品交给朋友？',p('换好标题、作者、唯一 ID 和介绍。把包含 main.lua、manifest.json 和相关图片的作品文件夹整体压成 ZIP。解压自测一次，再分享你有权公开的内容。')),
 p('需要重新开始时，可前往 '+link('examples')+' 获取干净的底稿。')]
};
