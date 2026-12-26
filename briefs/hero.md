# 专题 · 侠客、立绘与追加对手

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

### heroes（最多 6 项）

- id：必填标识，3–64 字符，小写字母开头，后续可用小写字母、数字、点、短横线和下划线
- name：必填角色姓名，至少两个字，长度 ≤20
- template：必填文本 ≤40
- attributes：六维调整表，见 hero.attributes
- portrait：已登记的立绘文件名，≤64 字符
- faces_left：布尔值，仅在提供立绘时填写，图中人物朝左填 true
- starting_skills：原版招式名称列表，与 starting_moves 合计最多 4 招
- starting_moves：本包招式 ID 列表，与 starting_skills 合计最多 4 招
- starting_tactics：本包计略 ID 列表，最多 4 项
- mode：文本 ≤64
- start：开局时结算的周目效果表

### portraits（最多 8 项）

- target：必填文本 ≤64
- file：必填，已登记的立绘文件名，≤64 字符
- faces_left：布尔值，仅在提供立绘时填写，图中人物朝左填 true
- mode：文本 ≤64

### stage_opponents（最多 8 项）

- id：必填标识，3–64 字符，小写字母开头，后续可用小写字母、数字、点、短横线和下划线
- stage：必填文本 ≤64
- name：必填角色姓名，至少两个字，长度 ≤20
- power：整数 0–8000，省略时 600
- skills：原版招式名称列表，与 moves 合计最多 4 项
- moves：本包招式 ID 列表，与 skills 合计最多 4 项
- tactics：本包计略 ID 列表，最多 4 项
- portrait：已登记的立绘文件名，≤64 字符
- faces_left：布尔值，仅在提供立绘时填写，图中人物朝左填 true
- mode：文本 ≤64
- requires：标记条件表，要求指定标记全部相等
- plan：敌方出招函数，返回从 1 起的槽位，0 调息，nil 沿用原策略

### techniques（最多 12 项）

- name：必填文本 ≤60
- replace_with：文本 ≤60
- damage_percent：整数 -50–100，省略时 0
- mana_percent：整数 -50–100，省略时 0
- cooldown_delta：整数 -2–4，省略时 0
- replace_move：文本 ≤64
- mode：文本 ≤64
- requires：标记条件表，要求指定标记全部相等

### difficulties（最多 8 项）

- id：必填标识，3–64 字符，小写字母开头，后续可用小写字母、数字、点、短横线和下划线
- title：必填文本 ≤26
- description：必填文本 ≤240
- base_level：整数 -1–2，省略时 0
- enemy_bonus：整数 0–12，省略时 0
- reward_bonus_percent：整数 0–100，省略时 0

### hero.attributes

- strength：侠客模板增减值 −5 至 5，周目奖励中只可增加 0 至 5
- physique：侠客模板增减值 −5 至 5，周目奖励中只可增加 0 至 5
- speed：侠客模板增减值 −5 至 5，周目奖励中只可增加 0 至 5
- comprehension：侠客模板增减值 −5 至 5，周目奖励中只可增加 0 至 5
- concentrate：侠客模板增减值 −5 至 5，周目奖励中只可增加 0 至 5
- charm：侠客模板增减值 −5 至 5，周目奖励中只可增加 0 至 5

## 可用的 Lua 接口

| 顶层字段 | 填什么 | 在哪里生效 |
| --- | --- | --- |
| `encounters` | `id`、`title`、`description`、`choices`，可加 `first_turn`、`last_turn`、`every`、`when`、`trigger` 和 `mode` | 随机与定时事件合计最多 8 张，加上 manual 和 linked 共可写 16 段，每段 1 至 4 个选项 |
| `heroes` | `id`、`name`、原版可选侠客的 `template`，可加 `attributes`、`portrait`、`faces_left`、`mode` 与开局内容 | 所选模式的选人页。可调六维、图片和开局配置。每模组最多 6 位 |
| `difficulties` | `id`、`title`、`description`，可加 `base_level`、`enemy_bonus`、`reward_bonus_percent` | 正常模式的难度页。继承原版基础难度的解锁要求 |
| `tactics` | 自创计略，可设增减伤、开场减冷却、按轮次恢复 | 每包最多 8 项，玩家装配或交给模组对手使用 |
| `techniques` | 原版招式的精确 `name`，可加 `replace_with` 或 `replace_move`、`damage_percent`、`mana_percent`、`cooldown_delta` | 对决开始时替换或调整玩家已装备的招式。每模组最多 12 条 |
| `portraits` | `target`、`file`，可加 `faces_left` | 根据原版侠客名或内置立绘键换图。每模组最多 8 条 |
| `stage_opponents` | `id`、`stage`、`name`，可加 `power`、`skills`、`portrait`、`faces_left` | 指定对决追加对手。每模组最多 8 条，同一场对决最多追加 4 位 |
| `hooks` | 回调名对应效果表或 Lua 函数 | 响应开局、推进回合、行动完成、对决和领取奖励 |
| `modes`、`moves`、`trainings`、`crafts`、`items`、`duels`、`finales` | 定义可选周目、自定义内容、独立对决和终局文案 | 具体字段、获取方式和完整示例见周目与内容接口 |

六维对应 `strength` 臂力、`physique` 根骨、`speed` 身法、`comprehension` 悟性、`concentrate` 定力、`charm` 魅力。填 −5 至 5 的整数增减值。原版侠客模板可用沈砚秋、苏清漪、白洛尘、姜书兰、柳如烟。每模组最多 8 个难度。难度 `base_level` 从 −1 到 2 依次对应简单、普通、困难、地狱，默认 0。`enemy_bonus` 可加 0 至 12 级，`reward_bonus_percent` 可给基础难度多加 0 至 100 个百分点。

招式的伤害和耗蓝填写 −50 至 100 的百分比，冷却填写 −2 至 4 的回合差。多个模组对同一原招式的数值改动会先合计，再限制在这些范围内，最后应用到上阵栏里的实际招式。实际招式原本为零的初始伤害、耗蓝或冷却保留原值。游戏随后会按原有规则结算角色天赋和战斗效果，对决里看到的是结算后的数值。

最多可同时启用 16 个模组。同一原招式或角色遇到多个替换，采用模组 `id` 按字典顺序排在最前的一条。追加对手也按模组 `id` 顺序处理，同一模组内按 Lua 列表排列。多个版本使用同一模组 `id` 时只能启用一个，不同模组的新增侠客名和难度标题须各不相同。

### 回调何时执行

| 回调 | 触发时机 |
| --- | --- |
| `journey_start` | 新建江湖，写入首份存档前 |
| `round_start` | 游戏时间推进一回合 |
| `action_finished` | 日常行动或行动演出结算后，`ctx.action` 是行动标题 |
| `battle_started` | 玩家与第一位对手进入对决时，`ctx.action` 是对手姓名 |
| `battle_finished` | 对决结算时，读取 `ctx.won` 和 `ctx.battle_experience` |
| `reward_claimed` | 玩家领取招式、计略或数值等奖励牌，`ctx.action` 是奖励名 |
| `training_session`、`promoted` | 每次练功或门派晋升后，action 是修炼名或新身份 |
| `item_bought`、`item_sold` | 购买或卖出成功后，action 是物品名，price 是交易单价 |
| `craft_finished`、`encounter_finished` | 本模组制作或事件完成后，action 是对应 ID |
| `training_finished` | 修炼完成结业，`ctx.action` 是修炼名 |
| `item_used` | 玩家手动使用道具后，`ctx.action` 是道具名 |

回调获得本次结算的 `ctx`。它包含 `turn` 回合、`hero` 姓名、`hero_id` 侠客标识、`level` 境界等级、`difficulty` 难度名、`mode_id` 模式标识，以及 `money` 铜钱、`energy` 精力、`mood` 心情、`trust` 信任。对应回调还会填充 `action`、`won` 或 `battle_experience`，其余时候它们分别为空字符串、`false` 和 0。要给玩家发奖励，请返回效果表。直接改 `ctx` 字段只会改这次回调里拿到的副本。

| 效果字段 | 值 |
| --- | --- |
| `money` | 铜钱增减值，−10000 至 10000 |
| `energy`、`mood`、`trust` | 对应数值的增减，−20 至 20 |
| `skill` | 已有招式的精确名称，已习得时跳过 |
| `item`、`item_count` | 已有背包道具的精确名称。数量默认 1，可填 1 至 20 |
| `move`、`training`、`item_id` | 用本模组的 ID 交付新增招式、修炼或道具。发自定义道具同样可填 `item_count` |
| `skill_choices`、`move_choices` | 原版招式名称和本模组招式 ID 合计最多四招，选一招领取，跳过已学招式 |
| `items`、`tactic` | 一次发放多种道具或一项自创计略 |
| `experience`、`attributes`、`skill_slots` | 增加阅历、六维或上阵槽位 |
| `extra_event`、`upgrade_events` | 下月常规事件加选或升级 |
| `story` | 填本模组 manual 剧情的 ID，回到主界面后排队播放 |
| `flags` | 给本模组设置剧情标记，例 `flags = { teahouse_helped = 1 }` |
| `message` | 显示在游戏里的文字，最多 180 字 |

效果可以直接写成表，也可以由函数返回。没有需要结算的变化时，返回 `nil` 即可。`minihero.text` 可拼接最多八段文字或数字，总长最多 480 字。常用计算可用 `math.abs`、`math.ceil`、`math.floor`、`math.min`、`math.max`，遍历表可用 `pairs` 和 `ipairs`。

标记随当前江湖的存档保存。用 `ctx.flags.teahouse_helped` 读回本模组的值，首次读取是 `nil`。返回 `flags = { teahouse_helped = 0 }` 可清掉这个标记。示例帮掌柜搬完货后，后续回合便跳过这张奇遇。每个模组最多保存 24 个标记，每次回调最多改 8 个，值为 −1000 至 1000 的整数。

## 可改写的完整底稿

示例清单和脚本必须配套。带 assets 的包请向玩家索取原始 ZIP，纯文本作品应清除所有外部资源引用。任务演示可把 asset:watch.png 换为内置图名“湖边”。

### manifest.json

```json
{
  "apiVersion": 1,
  "id": "example.training-ground",
  "title": "练武场改造",
  "author": "小小侠客模拟器示例",
  "version": "1.0.0",
  "description": "给沈砚秋换立绘，新增可选侠客顾明川。已上阵的混混拳法在对决中变为混混飞踢，练习人偶后还会追加练武堂陪练。",
  "assets": ["traveler.png", "guard.png"]
}
```

### main.lua

```lua
return {
    techniques = {
        {
            name = "混混拳法",
            replace_with = "混混飞踢",
            damage_percent = 10,
            mana_percent = -10,
            cooldown_delta = -1
        }
    },
    portraits = {
        { target = "沈砚秋", file = "traveler.png" }
    },
    heroes = {
        {
            id = "gu-mingchuan",
            name = "顾明川",
            template = "沈砚秋",
            portrait = "traveler.png",
            attributes = { physique = 1, comprehension = -1 }
        }
    },
    stage_opponents = {
        {
            id = "hall-guard",
            stage = "PracticeDummyEvent",
            name = "练武堂陪练",
            power = 0,
            skills = { "基础剑法" },
            portrait = "guard.png"
        }
    }
}
```

交付前核对玩家需求、完整文件和相反分支的测试方法。只实现这次指定的玩法。
