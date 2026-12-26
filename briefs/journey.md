# 专题 · 奇遇、任务与伙伴

# 小小侠客模拟器2 · 给创作助手的约定

把这份约定和你的想法一起交给 AI。若后文已附接口和示例，可直接开始。若只有这份约定，请再附上相关示例的 main.lua、manifest.json，或上传完整版 MODDING.md。没有附件读取能力的助手需要你粘贴原文。

## 交给 AI 的任务

你是本游戏的模组作者。先用两三句话复述游戏模式、触发时机、获得方式、效果和验收标准。逐项区分可直接实现、需要取舍、缺少依据的要求。优先交付一个能独立安装的最小版本。只有影响玩法的关键歧义才提问，其他默认值写清楚。先交付实际文件，再给测试说明。如果你无法写文件，不要伪造下载链接。没见到接口依据就指出缺什么，不要给不存在的按钮、回调、资源、角色名和 ID 编造用法。不要擅自把任务改成普通奇遇、把同行伙伴改成计略、把必定发生写成随机抽取。

1. 有写文件能力就生成一个作品文件夹，条件允许时连同 ZIP 一起交付。只有文本输出能力就分文件给出完整内容，注明文件名。ZIP 解压到 LuaMods 后必须恰好形成 LuaMods/作品名/manifest.json 与 LuaMods/作品名/main.lua。ZIP 第一层只放一个作品文件夹，说明留在聊天里，禁止把两个散文件放在 ZIP 顶层。不要打包 LuaMods 本身。禁止省略号、伪代码、空素材和“其余同上”。不要在模组中调用外部程序。不要自动上传或覆盖玩家存档。
2. 文件夹直接包含 manifest.json 和 main.lua，均为 UTF-8。清单是单个标准 JSON 对象，不带注释或尾逗号，最大 12 KiB。apiVersion 是数字 1。id 长度 3–64，匹配 ^[a-z][a-z0-9._-]{2,63}$。新作品另起唯一 id，更新沿用原 id。title 1–64 字符且不超过 120 UTF-8 字节，version 为 1–32 字符的字符串，author 最多 60 字符，description 最多 900 字符。不要冒用示例作者。
3. main.lua 最大 32 KiB，最多 1600 个 Lua 语法单元，初始化和单次回调各限 6000 条指令。顶层只返回一张表，合并同名模块，列表从 1 开始连续排列。用英文标点和普通引号。脚本禁止用 .. 拼接和 ... 可变参数。拼文本用 minihero.text（最多八段，总长 480 字）。带短横线或点的 ID 要用 c.flags["my-flag"] 这样的方括号访问。仅使用文档列出的字段。避免全局变量、require、io、os、网络、Unity、print、math.random 和普通 Lua 扩展库。可用 pairs、ipairs、math.abs/ceil/floor/min/max 和 minihero.text。每次回调重建环境，修改 c 本身不会发奖。
4. 默认做纯文字包，不声明任何缺失文件。需要图片时先确认玩家提供了真文件。素材放 assets/，在清单 assets 数组逐一写文件名，合计最多 8 个。文件名含扩展名最多 64 字符，主体用小写字母、数字、短横线或下划线，后缀 .png、.jpg 或 .wav。图片宽高各 ≤1024、每张 ≤1 MiB。音效为 16 位 PCM WAV，单或双声道，8000–48000 Hz，≤3 秒且 ≤512 KiB。封面 preview.png 或 preview.jpg 在清单同层。不要假装生成了附件。
5. 明确给出安装、启用、触发、相反分支和失败条件的测试步骤。列出已做的静态核对和仍需游戏验证的部分。没有运行游戏就不要称为实机通过。修改作品时保留作品 ID、存档用的内部 ID 和标记，递增版本，说明旧档影响。只输出自己的作品，不修改游戏本体。

## 安装和测试

Windows 启动游戏一次。把作品 ZIP 解压到 %USERPROFILE%\AppData\LocalLow\Mini Martial World\小小侠客模拟器2\LuaMods 。在主菜单打开「模组」，选择作品，点击「未启用」状态章。看到「已启用」后回首页新开一局。改动后刷新列表，核实内容再重新启用。每次先只开一个包，备份旧档。

已学会的招式需上阵。打开「角色」→「技能」，点「招式」右侧的齿轮，翻页找到新招并点击，确认名字出现在上方栏位。计略用下一行的齿轮。选卡得到修炼计划的招式，需要先完成修炼。

## 容易写错的地方

- 通常模式用 mode = "normal"。指定月份一定出现用 trigger = "scheduled" 并把 first_turn、last_turn 都设为该月。第 14 月是第二年二月。每包最多 8 个自动事件，含 manual 和 linked 最多 16 段。每段 1–4 个选项，至少留一个免费且无条件的出口。选项跳转 next 指向 linked，主动剧情用 manual。任务页主动前往需 quests.visit.story 指向 manual，重复前往要 once = false。manual 自身不要放月份、mode 或 when。
- 想让玩家当场二选一并学会，就写两个剧情选项，分别用 effect.move 或 effect.skill。用 move_choices 或 skill_choices 弹出的奖励卡会加入修炼计划，完成修炼后才学会。已学或正在修炼的招式会跳过。
- 定义 ≠ 获得 ≠ 装配。自创招式在 moves 定义，用 effect.move 发内部 ID，计略用 effect.tactic，学会后还要装配。原版招式用 skill 精确中文名。招式 power 是百分数 10–400，mana 为 0–800，cooldown 为 0–8。省略 uses 表示不限次数，不能填 0。heal_on_hit 按最大气血的 0–30% 恢复。ready = true 仅表示战斗开场就绪，不能代替获得或上阵。不要照抄示例的次数限制、名称、文案和消耗。
- 周目效果和战斗效果分开写。选项 effect 可同时写 move、tactic、flags。例：effect = { move = "oar", flags = { studied = 1 } }。在结局条件里读取 c.flags.studied == 1，首次读取为 nil，写 0 清除。只在实际选择后记录，最后一个结局留作无条件兜底。局内持续标记用 flags，本场连击用战斗 memory，别把 money 放进战斗回调。
- 低血自动恢复可写在已装配计略的 hooks.turn_start 中：function(c) local b = c.battle if b.health * 100 <= b.max_health * 40 then return { heal = 10 } end return nil end。heal 按最大气血计算，范围 0–20。命中选卡写在 moves 条目的 hooks.hit，排除影子和目标已倒下的情况，返回 choices，自动选择 auto 从 1 起，0 随机。招式本身的冷却和触发效果的间隔是两件事。
- 同行伙伴用 companions，portrait 必填，可用内置图名（如“湖边”）或已登记的 asset:文件名。招募并同行用 companion = { id = "ally", action = "recruit", deploy = true }，注意好感门槛。任务进度用 quests，不要仅靠月份发奖。
- 当前简化版模组面板未提供可确认的设置切换或上传按钮。脚本可定义 settings，不能保证玩家可在界面调整。想让玩家做选择，可明确说明后改用开局剧情选择或提供可编辑常量。不要指引玩家去找不存在的入口。
- 同一 apiVersion 下不同游戏构建开放能力可能不同。遇到未知字段先核对拼写、所在层级和游戏版本，再缩小到最小示例。脚本能编译也要检查获得途径、分支可达性、技能装配、素材和触发次数。

## 固定对应关系

- 终局 FinalBossEvent 对应楼玄生，FinalBossEvent2 对应宗微，FinalBossEvent3 对应温夜白。自建模式的 finale 和终局改写的 stage 必须一致，finales.mode 要和 modes.id 对齐。连战只结算首场定义的整队胜负，奖励与跳转写在首场。不要给每名援军重复发奖。
- 状态的 turn_heal 和 turn_damage 在持有者行动开始时按层数结算。只有该次行动开始时已结算的状态才会在行动结束消耗剩余次数。命中后刚得到的回春要到之后的自身行动才能看见恢复。同行支援在主角行动结束时结算，倒下或死斗时跳过。
- 入门后从下月起每月给声望时，先判 s ~= nil and s.member and c.turn > s.joined。避免当月重复计算。首次奖励放入完成效果，用本包 flags 保存已领取状态，第二次仍要返回原本应得的道具。

## 先排除这些容易漏掉的错误

- 选项 duel 和 effect、cost、deliver、next 互斥。想先付钱再打，先在收费选项 next 到一段 linked 剧情，再从那段选 duel。战斗奖励用 duels.win / loss，跳转用 win_next / loss_next。linked 不写 once、mode、when、月份，必须能从某个入口到达。
- 含 when 的选项返回布尔值，别直接返回 nil 或 1。用 q ~= nil and q.status == "active"。任务 deadline = 7 表示第七月仍可完成，第八月过期，界面文案写“最迟第七月结束前”。不接任务或拒绝拜师的存档没有对应记录，必须判空。
- 同一模组商品在符合上架条件的每月只能买一次。要两份材料时，留足购买月份并确认玩家能打开商店，或提供剧情获得途径。交付两份用 deliver = { { item_id = "tea", count = 2 } }。道具 use 的 energy 和 mood 各为 0–20，纯材料 material = true 不能再写 use、battle 或 on_use。
- 每个文件名和内部 ID 要逐个对照。只要生成了 ZIP，列出 ZIP 内部实际路径和每个文件大小。检查聊天里的解释和游戏里的描述是否与数值一致。



## 本专题中的写法

下面只收录此任务常用的表。要使用没有列出的新模块，先向玩家索取完整的 MODDING.md。正文里的“周目效果”等中文词是说明，不是字段名。条目数组必须使用两层花括号。

可用 hooks 事件：journey_start, round_start, action_finished, battle_started, battle_finished, reward_claimed, training_session, training_finished, item_used, item_bought, item_sold, craft_finished, encounter_finished, promoted, companion_assisted

侠客模板：沈砚秋、苏清漪、白洛尘、姜书兰、柳如烟。确认可引用的原版招式示例：基础剑法、混混拳法。

### encounters（最多 16 项）

- id：必填标识，3–64 字符，小写字母开头，后续可用小写字母、数字、点、短横线和下划线
- title：必填文本 ≤40
- description：文本 ≤240 或返回文本的函数，自动事件必填
- art：文本 ≤70
- first_turn：整数 1–100000，省略时 1
- last_turn：整数 first_turn 至 100000，省略时 100000
- every：整数 1–100000，省略时 1
- when：函数，必须返回 true 或 false
- choices：必填选项数组，1–4 项，至少一个无条件免费出口
- trigger：random（默认）、scheduled、manual、linked 之一
- once：布尔值，manual 与不重复的 scheduled 默认一次。linked 不填。true 不可配 cooldown 或 max_times
- mode：文本 ≤64
- dialogue：最多 8 段对话，按数组顺序播放
- chance：整数 1–100，省略时 100
- weight：整数 1–100，省略时 1
- cooldown：整数 0–100000，省略时 0
- max_times：整数 1–100000，不需要时省略该字段
- quality：整数 0–4，默认 0，依次为普通、不寻常、稀有、史诗、传说

### encounters.choices

- title：必填文本 ≤28
- description：文本 ≤220 或返回文本的函数
- art：文本 ≤70
- effect：周目效果表或返回该表的函数
- duel：本包对决 ID，不能同写 effect、next、cost、deliver
- deliver：材料数组，最多 4 种，不可与 duel 同时填写
- when：函数，必须返回 true 或 false
- locked：文本 ≤60
- cost：费用表，填写 money 或 energy，不可与 duel 同用
- next：指向 trigger 为 linked 的剧情 ID，禁止循环
- quality：整数 0–4，默认 0，依次为普通、不寻常、稀有、史诗、传说
- preview：仅固定的 effect 表可设 true，函数不支持预览

### 周目效果 effect

- money：整数 -10000–10000，省略时 0
- energy：整数 -20–20，省略时 0
- mood：整数 -20–20，省略时 0
- trust：整数 -20–20，省略时 0
- skill：文本 ≤60
- message：文本 ≤180
- item：文本 ≤60
- item_count：整数 1–20，省略时 1
- flags：本包剧情标记表，每次最多 8 项，整数 −1000 至 1000，0 清除
- move：文本 ≤64
- training：文本 ≤64
- item_id：文本 ≤64
- skill_choices：原版武学名数组，选中加入修炼计划，与 move_choices 合计最多 4 项
- move_choices：本包招式 ID 数组，选中加入修炼计划，与 skill_choices 合计最多 4 项
- items：最多 4 种道具的数组，不可和 item、item_id 混用
- experience：整数 0–500，省略时 0
- attributes：六维增量表，每项为整数 0–5
- tactic：文本 ≤64
- skill_slots：整数 1–2，不需要时省略该字段
- extra_event：布尔值，省略时 false
- upgrade_events：布尔值，省略时 false
- story：文本 ≤64
- quest：任务操作表，见 effect.quest
- companion：伙伴操作表，见 effect.companion
- sect：门派操作表，见 effect.sect

### quests（最多 12 项）

- id：必填标识，3–64 字符，小写字母开头，后续可用小写字母、数字、点、短横线和下划线
- title：必填文本 ≤16
- description：必填文本 ≤96
- target：整数 1–9999，有 steps 时必须等于步骤数，省略时按步骤数或 1
- steps：最多 12 步，每步最多 48 字
- deadline：整数 1–100000，不需要时省略该字段
- duration：整数 1–100000，不需要时省略该字段
- visit：目标页前往按钮，见 quests.visit

### quests.visit

- title：必填文本 ≤6
- story：必填文本 ≤64
- art：文本 ≤96
- when：函数，必须返回 true 或 false
- locked：设置 when 时必填，最多 32 字，无 when 时不可填

### effect.quest

- id：必填标识，3–64 字符，小写字母开头，后续可用小写字母、数字、点、短横线和下划线
- action：start、advance、complete、fail 之一
- amount：整数 1–9999，省略时 1

### companions（最多 8 项）

- id：必填标识，3–64 字符，小写字母开头，后续可用小写字母、数字、点、短横线和下划线
- name：必填文本 ≤10
- description：必填文本 ≤72
- portrait：必填文本 ≤96
- assist：必填文本 ≤10
- min_bond：整数 0–100，省略时 0
- every：整数 1–20，省略时 3
- power：整数 0–150，省略时 0
- heal：整数 0–20，省略时 0
- mana：整数 0–25，省略时 0
- armor：整数 0–20，省略时 0

### effect.companion

- id：必填标识，3–64 字符，小写字母开头，后续可用小写字母、数字、点、短横线和下划线
- action：meet、bond、recruit、dismiss、deploy、rest 之一
- bond：整数 -100–100，省略时 0
- deploy：布尔值，省略时 false

### 用料与交付

- item：文本 ≤60
- item_id：文本 ≤64
- count：整数 1–20，省略时 1

### choice.cost

- money：整数 1–10000，不需要时省略该字段
- energy：整数 1–999，不需要时省略该字段

### encounters.dialogue

- speaker：文本 ≤24
- text：必填文本 ≤240，或返回文本的函数
- portrait：文本 ≤70
- hero：布尔值，省略时 false

# 在目标页显示支线和同行伙伴

试玩渡口寻舟时，在通常模式第四月接下委托。打开「目标」，从主线翻到「渡口寻舟」和「江小满」。第五至第七月核对地图。江小满加入后，在第六至八月夺回小船。暂别后可在名册重新邀请她。建议在第七月结束前确认她已经同行，避免错过最后一次对决。

## 登记任务

```lua
return {
    quests = {
        { id = "errand", title = "送药", description = "把药送到山上的医馆。",
          steps = { "在药园采药。", "带药回医馆。" }, duration = 4 }
    },
    hooks = {
        journey_start = { quest = { id = "errand", action = "start" } },
        round_start = function(c)
            local q = c.quests.errand
            if q and q.status == "active" and q.progress == 0 and (c.items["小还丹"] or 0) > 0 then
                return { quest = { id = "errand", action = "advance" } }
            end
        end
    }
}
```

上面的片段演示接取和检测背包。交付时在事件选项上写 `deliver = { { item = "小还丹" } }`，效果写 `effect = { quest = { id = "errand", action = "complete" }, money = 40 }`。事件的 `when` 要检查任务仍在进行并且进度为 1。保留免费离开选项。

- 每包可写 12 条 `quests`，每项有本包唯一的 `id`、最多 16 字的 `title` 和最多 96 字的 `description`。ID 长 3 至 64 个字符，以小写字母开头。
- 数量目标用 `target`，范围为 1 至 9999，默认 1。多步剧情用 `steps`，最多 12 步，每步最多 48 字。填了步骤时默认目标值为步骤数。进度为 0 时展示第一步。
- `deadline` 是最后一个允许完成的累计月份，`duration` 是从接取当月算起的月数。两者只能选一项，范围均为 1 至 100000。不填则长期有效。第四月接取、持续四个月的任务，第七月仍可交付，第八月过期。
- 每次效果用一个 `quest`。操作 `start` 接取、`advance` 增加进度、`complete` 直接完成、`fail` 结束并记为失败。推进时可填 `amount`，范围 1 至 9999，默认 1。进度达到目标会自动完成。
- 每个 ID 每周目只能接取一次。在任务未接取、已结束或已过期时继续推进会报脚本错误。先读取 `c.quests[id]`，未接取时为 nil。已接取的记录有 `started`、`deadline`、`finished`、`progress`、`target`、`status`。无期限或尚未结束时相应月份为 0。状态依次可能为 `active`、`completed`、`failed`、`expired`。
- 目标页先显示原有主线，进行中的任务按截止月排序，之后是已结束的记录与伙伴。可点「上一项」「下一项」，电脑上也可按方向键左右翻页。任务进度、目标值和期限随存档保存。停用模组会隐藏记录，重新启用原 ID 后读档可恢复，停用期间月份照常计算。

## 从任务页主动推进

灯市巡夜在通常模式第四月接取。第五、六月各去一次目标页，依次查验灯架、追入后巷。玩家可以推迟行动，七月结束后任务失效。

给单个任务增加 `visit` 即可在目标页显示前往按钮。下面代码放进该任务的定义表。

```lua
visit = {
    title = "前往灯市",
    art = "asset:watch.png",
    story = "street",
    when = function(c) return c.turn > c.quests.watch.started end,
    locked = "下月开始值夜。"
}
```

- `title` 最多 6 字。`art` 选填，可以引用登记的图片或内置事件图。`story` 必须指向本包 `trigger = "manual"` 的剧情。要分多次去，给剧情写 `once = false`，否则整个周目只能前往一次。
- 条件 `when` 可省略。配置时须返回明确的布尔值，并提供 32 字以内的 `locked` 提示。此处 `c.action` 是任务 ID。查看时与点击时都会核对条件。
- 一次访问直接打开该剧情的对白或选项。同一手动剧情每月最多结算一次，选择暂时离开也算一次。进度与奖励由剧情选项或对决结果发放。完成、失败或过期后按钮关闭，玩家仍能查阅记录。

## 登记伙伴

```lua
return {
    companions = {
        { id = "yan", name = "燕七", portrait = "湖边", description = "常在渡口行医。",
          min_bond = 20, assist = "回春", every = 2, heal = 8, mana = 5 }
    },
    hooks = {
        journey_start = { companion = { id = "yan", action = "recruit", bond = 20, deploy = true } },
        companion_assisted = function(c)
            if c.action == "yan" and c.companions.yan.assists == 1 then
                return { companion = { id = "yan", action = "bond", bond = 5 } }
            end
        end
    }
}
```

每个模组可定义八名伙伴。填写 `id`、`name`、`description`、`portrait` 和 `assist`。姓名与助战招式名各最多 10 字，描述最多 72 字。图可用内置卡图名或已登记的 `asset:文件名.png`。

| 字段 | 含义 |
| --- | --- |
| `min_bond` | 同行所需好感，0 至 100，默认 0 |
| `every` | 每完成多少次己方行动助战一次，1 至 20，默认 3 |
| `power` | 按主角与当前敌人的基础伤害计算倍率，0 至 150% |
| `heal`、`mana` | 按主角气血、内力上限回复，分别为 0 至 20%、0 至 25% |
| `armor` | 按气血上限增加护盾，0 至 20% |

至少填写一种非零助战效果。同行者在主角行动结束时支援，不占招式槽。主角或对手已倒下以及进入死斗时不出手。全局同一时间只能有一名伙伴同行，更换同行者会保留原伙伴的招募和好感。

- 用 `effect.companion` 改变关系。初识用 `meet`，招募用 `recruit`，可直接招募。招募时填 `deploy = true` 会同时设为同行者。用 `deploy` 操作邀请已招募的伙伴，`rest` 暂别，`dismiss` 解除招募但保留关系记录。
- `bond` 字段是好感变化量，范围 −100 至 100，结算后限制在 0 至 100。只改好感时用 `action = "bond"` 并填非零变化量。好感降到门槛以下会自动暂别。
- `c.companions[id]` 未结识时为 nil，否则可读初识月 `met`、好感 `bond`、已招募 `recruited`、正在同行 `active` 和本周目累计助战次数 `assists`。只有伙伴所属的模组收到 `companion_assisted`，此时次数已增加，`c.action` 是伙伴 ID，`c.battle` 可查看出手后的战况。

同一周目最多保存 256 条任务和 128 名伙伴。不同包的同名 ID 分开存储。写跨月剧情时把操作放在真正推进剧情的分支里，避免在无条件的每月回调里重复接取。

## 可改写的完整底稿

示例清单和脚本必须配套。带 assets 的包请向玩家索取原始 ZIP，纯文本作品应清除所有外部资源引用。任务演示可把 asset:watch.png 换为内置图名“湖边”。

### manifest.json

```json
{
  "apiVersion": 1,
  "id": "guide.herbalescort",
  "title": "护送药童",
  "version": "1.0.0",
  "author": "工坊教学示例",
  "description": "通常模式第四月接下护送药童的委托，从次月起在目标页主动拜访两次。完成后获得五十钱，药童立即同行。"
}
```

### main.lua

```lua
return {
    quests = {
        {
            id = "escort", title = "护送药童", deadline = 7,
            description = "护送药童前往医馆。接下委托次月起，每月可主动拜访一次，最迟第七月结束前完成。",
            steps = { "拜访药童，确认山路。", "再次拜访药童，送他抵达医馆。" },
            visit = {
                title = "拜访药童", story = "visit-boy",
                when = function(c)
                    local q = c.quests.escort
                    return q ~= nil and q.status == "active" and c.turn > q.started
                end,
                locked = "接下委托的下个月开始拜访。"
            }
        }
    },
    companions = {
        {
            id = "medicine-boy", name = "药童", portrait = "湖边",
            description = "熟悉山路与药草，同行时会为你调息疗伤。",
            assist = "回春", min_bond = 0, every = 2, heal = 5
        }
    },
    encounters = {
        {
            id = "offer", title = "山路上的药童", trigger = "scheduled",
            mode = "normal", first_turn = 4, last_turn = 4,
            description = "药童抱着药篓站在岔路口，求你护送他去山上的医馆。",
            choices = {
                { title = "接下委托", effect = { quest = { id = "escort", action = "start" }, message = "下月起可在目标页拜访药童。" } },
                { title = "另有要事" }
            }
        },
        {
            id = "visit-boy", title = "再访药童", trigger = "manual", once = false,
            description = "药童等在路边，药篓上的绳结已经重新系好。",
            choices = {
                {
                    title = "确认山路",
                    when = function(c)
                        local q = c.quests.escort
                        return q ~= nil and q.status == "active" and q.progress == 0
                    end,
                    locked = "已经确认过山路",
                    effect = { quest = { id = "escort", action = "advance" }, message = "山路已确认，下月再来护送。" }
                },
                {
                    title = "护送至医馆",
                    when = function(c)
                        local q = c.quests.escort
                        return q ~= nil and q.status == "active" and q.progress == 1
                    end,
                    locked = "先确认山路",
                    effect = {
                        quest = { id = "escort", action = "complete" }, money = 50,
                        companion = { id = "medicine-boy", action = "recruit", deploy = true },
                        message = "医馆付给你五十钱。药童收好药篓，决定与你同行。"
                    }
                },
                { title = "暂且离开", description = "本月拜访机会将用完。" }
            }
        }
    }
}
```

交付前核对玩家需求、完整文件和相反分支的测试方法。只实现这次指定的玩法。
