const combatVersion = tip('需要包含战斗扩展的游戏版本，清单仍填 apiVersion 1。若提示未知字段，先更新游戏。以下示例面向横屏对决，死斗轮流普攻阶段不执行这些战斗回调。');
const demo = () => faq('展开完整的雷印引仙 main.lua',snippet(samples.StormSeal));
docs.combat=()=>[
 combatVersion,h('把效果绑到一招上'),
 p('打开起步包 FirstOar 的 main.lua，找到回舟掌。在 heal_on_hit = 8 后加英文逗号，再把这段放进同一条招式定义。暴击时追加一次六成威力的攻击，出招后让冷却缩短一回合。'),
 snippet(`hooks = {
    critical = { attack = 60 },
    after_cast = { cooldown = -1 }
}`,'moves 条目内'),
 h('只在装备计略时触发'),
 p('计略可以只填 hooks，不必另填固定增伤。下面取自雷印引仙，依赖本包声明的 charge。角色得到了计略但尚未装配时，这两项都不会触发。'),
 snippet(samples.StormSeal.split('    tactics = ')[1].split('    hooks = { journey_start')[0].trim().replace(/^/,'tactics = '),'顶层计略表'),
 h('监听整场战斗'),
 p('顶层 battle_hooks 对该模组参与的战斗全局生效。这里让混混拳法每三次命中额外施展一次原版攻击。单独测试时停用会替换混混拳法的包。'),
 snippet(`return {
    battle_hooks = {
        hit = function(c)
            local b = c.battle
            if b.shadow or b.skill ~= "混混拳法" then return nil end
            local n = (b.memory.chain or 0) + 1
            if n >= 3 then
                return { memory = { chain = 0 }, cast = "original:混混飞踢" }
            end
            return { memory = { chain = n } }
        end
    }
}`),
 h('事件速查'),
 table([['cast / after_cast','主角开始施展、招式主体执行完毕。需要调整本次招式的冷却时，用 after_cast。'],['hit / miss / critical','主角攻击命中、落空、暴击。暴击也会先触发 hit。'],['kill','对手额外生命耗尽，确认击败后触发。每名对手结算一次。'],['start / reinforcement','准备完成、下一名对手接战。'],['turn_start / turn_end','主角行动开始、结束。敌方事件加 enemy_ 前缀。'],['enemy_cast / hurt / dodge','敌方施展、主角被命中或闪避。'],['status_gain / enemy_status_gain','主角或敌人获得、叠加状态。c.battle.detail 是名称。'],['wish_resolved / curse_resolved','主角完成祈愿、主角施加的咒结算。detail 为先贤标识或咒名。']]),
 p('招式自己的 hooks 支持 cast、after_cast、hit、miss、critical、kill。按主角实战招式的内部 ID 匹配。计略和全局回调可监听上表全部事件。每个回调可写固定结果表，也可用函数返回结果或 nil。'),
 h('结果表能做什么'),
 table([['attack','追加一击，填 1 到 400，表示威力百分比。'],['cast','用已上阵伤害招式全名，或 random 随机选一招。original:混混拳法 可直接借用原版攻击。追加施展沿用影子执行逻辑，不再启动一个正常回合。'],['cooldown','调整己方全部上阵招式当前冷却，−8 到 8，减至 0 为止，增加不超过原有冷却上限。'],['heal / mana / armor','按主角气血、内力、气血上限计算，分别最多 20%、25%、20%。'],['memory','本包整数标记，0 表示清除。每场最多 24 项，援军接战保留。'],['status','例如 { id = "spark", target = "enemy" }。需先在 statuses 定义，设 remove = true 可清除。'],['burst / burst_damage','清空敌方指定的本包状态并追加一击，威力等于层数乘每层系数。每层 1 到 100，默认 25，总计最多 400。']]),
 p('c.battle 可读 skill、health_loss、critical、shadow、turn、enemy_turn、health、max_health、mana、max_mana、armor 和相应的敌方数据。自定义状态用 statuses 或 enemy_statuses 按 ID 查询 stacks 与 turns。'),
 tip('同一事件依次执行全局、招式和已装配计略的回调。追加攻击不会再递归触发同一轮出招与命中回调。原生状态、祈愿和咒的通知按顺序处理，同一连锁有次数限制。'),
 demo()];
docs.wish=()=>[
 combatVersion,h('调用原版祈愿'),
 p('可用这个独立脚本替换起步包的 main.lua。战斗开场先额外加 1 点愿力，再打开原版四位先贤面板。这次祈愿额外强化 2，自动战斗沿用原版选择。'),
 snippet(`return {
    battle_hooks = {
        start = { wish_power = 1, wish = "choose", wish_bonus = 2 },
        wish_resolved = function(c)
            if c.battle.wishes == 1 then return { armor = 5 } end
        end
    }
}`),
 '<img class="combatShot" src="media/prayer.webp" alt="实战中的四位先贤祈愿面板">',
 table([['wish','choose 手动选择，random 随机选择，heal 回气血和内力，fixed 固定伤害，attack 攻击，guard 护盾。'],['wish_power','改变愿力，−10 到 10，先调整再祈愿。'],['wish_bonus','仅强化本次祈愿，0 到 10。'],['wishes / wish_distinct / wish_power','用 c.battle 读取祈愿次数、不同先贤数、当前愿力。']]),
 p('已有「一点灵犀」时沿用原来的状态，没有时按需创建。'),
 h('附咒、催咒、触发'),
 p('以下是招式条目里的 hooks。命中时附上两层剥甲咒，暴击时立刻催动所有咒。'),
 snippet(`hooks = {
    hit = { curse = "bojia", curse_layers = 2 },
    critical = { trigger_curses = true }
}`,'moves 条目内'),
 table([['curse','random 随机，duoyuan 夺元，jieming 借命，chenghuo 承祸，xiansheng 献生，bojia 剥甲。'],['curse_layers','一次 1 到 5 层，默认 1。随机时每层单独抽取。'],['accelerate','让敌方所有咒的剩余时间减少 1 到 4 回合。到期按原版规则结算。'],['trigger_curses','每个活跃的咒立即触发一次，每个消耗一层。'],['curses / enemy_curses','通过 c.battle 读取己方和对方的原版咒总层数。']]),
 tip('同一结果表内依次附咒、催动、触发。想只触发原本就有的咒，单独返回 trigger_curses。'),demo()];
docs.storm=()=>[

 tip('雷印引仙 1.0.1 的「请仙」只发起祈愿。原版结算后自然获得 1 点愿力。另写 wish_power = 1 会额外再加 1 点。'),
 h('从示例学 Lua'),
 p('想把选卡接到另一招上？以下用「雷印引仙」讲解资源与选卡。示例中的落雷依赖残电状态和咒，完整定义见下载包。'),
 '<div class="buttons">'+zip('StormSeal','下载示例 · 雷印引仙')+link('install','安装方法')+'</div>',
 combatVersion,
 p('解压并启用 StormSeal。新开通常模式，把混混拳法上阵，入场后会换成引雷指。新局授予计略「雷应」，想测试祈愿联动时先装配。第四到第八月都可以在惊雷台试招。'),
 '<img class="combatShot" src="media/choices.webp" alt="引雷指满印后出现请仙、落雷、追电三个选择">',
 h('声明一种本包资源'),
 snippet(`resources = {
    { id = "charge", name = "雷印", max = 2, art = "提升",
      description = "满两印后再次命中，消耗两印选择后续效果。" }
},`,'main.lua 顶层'),
 p('每包可声明 8 种资源。max 为 1 到 99，默认 10。雷印显示在主角的状态栏，按本包 ID 隔离，不会每回合自动衰减，换援军保留，新战斗重置。'),
 h('攒满再选'),
 snippet(`hit = function(c)
    if c.battle.shadow then return nil end
    if c.battle.resources.charge < 2 then
        return { resources = { charge = 1 } }
    end
    return {
        resources = { charge = -2 }, auto = 2,
        prompt = "雷印已满 · 选一式",
        choices = {
            { title = "请仙", art = "prayer", frame = "jade",
              description = "进行一次祈愿。", effect = { wish = "choose" } },
            { title = "落雷", art = "thunder", frame = "violet",
              description = "追加一击。", effect = { attack = 100 } },
            { title = "追电", art = "pursuit", frame = "azure",
              description = "随机施展一招。", effect = { cast = "random" } }
        }
    }
end`,'放进 moves 条目的 hooks 内'),
 p('resources 中正数增加、负数消耗，0 清空。资源不足会跳过这一整份结果。上例在弹出选卡前扣费。如果不同选项有各自价格，也可把资源消耗移入各项 effect，注意先按余额决定哪些选项可见。'),
 h('调整选卡界面'),
 table([['prompt','整组选项上方的标题，最多 20 字。不填时显示「择一式」。'],['title / description','卡名和说明。建议卡名 2 至 5 字，说明写两三行，Lua 字符串用 <code>\\n</code> 换行。数字和百分比自动标金。'],['art','自带卡图填 asset:card1.png，文件放在 assets 并登记到清单。也可以填招式图名，或用 prayer（请仙）、thunder（落雷）、pursuit（追电）。'],['frame','可选 jade 青玉、violet 紫、azure 蓝、amber 赤金。省略时按位置分色。']]),
 p('choices 填 2 到 4 项。auto 从 1 开始指定默认选项，0 表示随机，省略则选第一项。自动战斗按这个设置处理。选项的 effect 不能再嵌套 choices。'),
 tip('高频回调要写触发条件。两边行动轮次都没有变化时，模组选择和主动祈愿合计上限为 8 组。避免在祈愿完成后无条件要求再祈愿。'),
 demo()];
docs.vfx=()=>[
 h('导入自己的序列帧与音效'),
 p('把透明 PNG 图集和 WAV 放入模组的 assets 文件夹，在清单的 assets 数组里登记文件名。雷印引仙默认沿用普通命中。随包的 seal.png 只作格式示例，想播放自己的动画时再加下方的 custom 调用。vfx_target 默认指向敌方，填 self 可挂到自己身上。'),
 snippet(samples.StormSealManifest,'manifest.json'),
 snippet(`animations = {
    { id = "seal", file = "seal.png", columns = 6, rows = 5,
      frames = 27, fps = 30, size = 78 }
},`,'main.lua 顶层'),
 snippet('hit = { vfx = "custom:seal", sound = "chime.wav" }','招式 hooks 内'),
 table([['columns / rows','每个方向 1 到 16 格，图集宽高须能整除。按从左到右、从上到下播放。'],['frames / fps','最多 64 帧，帧率 6 到 60。最后一行可留空格。'],['size','图中单帧的显示高度，8 到 220。角色高度按 55 单位换算，中心对齐躯干。'],['PNG','单张最多 1 MiB，宽高各不超过 1024。素材总数最多 8 个，含声音与立绘。'],['WAV','16 位 PCM，单或双声道，8000 到 48000 Hz，最多 3 秒且不超过 512 KiB。音效会限制密集连播。']]),
 combatVersion,demo()];
