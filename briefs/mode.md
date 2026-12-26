# 专题 · 独立模式、连战与结局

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

### modes（最多 4 项）

- id：必填标识，3–64 字符，小写字母开头，后续可用小写字母、数字、点、短横线和下划线
- title：必填文本 ≤20
- description：必填文本 ≤240
- art_file：文本 ≤64
- opening：文本 ≤240
- finale：文本 ≤64
- finale_turn：整数 13–120
- enemy_bonus：整数 0–12，省略时 0
- reward_bonus_percent：整数 0–100，省略时 0
- start：开局时结算的周目效果表

### duels（最多 4 项）

- id：必填标识，3–64 字符，小写字母开头，后续可用小写字母、数字、点、短横线和下划线
- name：必填角色姓名，至少两个字，长度 ≤20
- intro：文本 ≤240
- power：整数 0–8000，省略时 600
- skills：原版招式名称列表，与 moves 合计最多 4 项
- moves：本包招式 ID 列表，与 skills 合计最多 4 项
- tactics：本包计略 ID 列表，最多 4 项
- portrait：已登记的立绘文件名，≤64 字符
- faces_left：布尔值，仅在提供立绘时填写，图中人物朝左填 true
- win：全队战胜后的周目效果表或函数
- loss：战败后的周目效果表或函数
- win_next：文本 ≤64
- loss_next：文本 ≤64
- reinforcements：列表，最多 3 个本包其他对决 ID，不能再带援军
- plan：敌方出招函数，返回从 1 起的槽位，0 调息，nil 沿用原策略

### finales（最多 3 项）

- stage：必填文本 ≤64
- description：文本 ≤240
- entrance：文本 ≤480
- omen：文本 ≤480
- mode：文本 ≤64
- prelude：文本 ≤480
- endings：最多 4 个结局，按顺序匹配，无条件项放最后

### finales.endings

- when：函数，必须返回 true 或 false
- victory：文本 ≤480
- epilogue：文本 ≤480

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

### moves（最多 8 项）

- id：必填标识，3–64 字符，小写字母开头，后续可用小写字母、数字、点、短横线和下划线
- name：必填文本 ≤24
- description：必填文本 ≤240
- art：文本 ≤70
- power：整数 10–400，省略时 100
- mana：整数 0–800，省略时 75
- cooldown：整数 0–8，省略时 2
- quality：整数 0–4，默认 0，依次为普通、不寻常、稀有、史诗、传说
- ready：布尔值，省略时 false
- uses：整数 1–20，省略表示不限次数，不能填 0
- accurate：布尔值，省略时 false
- heal_on_hit：整数 0–30，省略时 0
- mana_on_hit：整数 0–30，省略时 0
- low_health_bonus：整数 0–100，省略时 0
- on_hit：状态变更表，引用本包 statuses.id
- hooks：仅可用 cast、hit、miss、critical、after_cast、kill

### tactics（最多 8 项）

- id：必填标识，3–64 字符，小写字母开头，后续可用小写字母、数字、点、短横线和下划线
- name：必填文本 ≤20
- description：必填文本 ≤180
- art：文本 ≤70
- quality：整数 0–4，默认 0，依次为普通、不寻常、稀有、史诗、传说
- damage_bonus：整数 0–50，省略时 0
- guard：整数 0–30，省略时 0
- health_below：整数 1–100，省略时 100
- turn_heal：整数 0–10，省略时 0
- turn_mana：整数 0–15，省略时 0
- every：整数 1–20，仅配合 turn_heal 或 turn_mana
- opening_cooldown：整数 0–4，省略时 0
- hooks：战斗事件表，需实际装配且效果仍有效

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

### hero.attributes

- strength：侠客模板增减值 −5 至 5，周目奖励中只可增加 0 至 5
- physique：侠客模板增减值 −5 至 5，周目奖励中只可增加 0 至 5
- speed：侠客模板增减值 −5 至 5，周目奖励中只可增加 0 至 5
- comprehension：侠客模板增减值 −5 至 5，周目奖励中只可增加 0 至 5
- concentrate：侠客模板增减值 −5 至 5，周目奖励中只可增加 0 至 5
- charm：侠客模板增减值 −5 至 5，周目奖励中只可增加 0 至 5

# 用 Lua 制作周目和可获得的内容

多步任务、动态对话、制作条件、限时商店、自创计略、连续对决和分支终局见剧情与成长接口。

本页使用完整的「松灯试炼」示例。把整个文件夹装进 `LuaMods`，在模组页启用，然后从「开始游戏」进入「选择关卡」。示例的图片和代码随包放置。松灯试炼示例

## 在游戏里走一遍

1. 选择「松灯试炼」和一个已解锁难度。到角色详情后翻到「顾照林」，进入后有一段松灯开场，开局上阵「基础剑法」，背包里有一份「松芽茶」和一份修灯用的材料。
2. 完成开场教学并休息推进到第四月。随机事件之前会出现「松林授艺」。选「接下传承」会习得「松风斩」、获得「松息功」和茶，再进入两招任选一招的奖励界面。
3. 在角色的招式装配里上阵「松风斩」。到修炼窗口选择「松息功」，练满两次会结业。背包里的「松芽茶」可手动使用。
4. 第七月解锁行动后，在工作轮盘选择「调制松露」。每次工作增加调香经验并制作松芽茶。切换到「熬制护元散」可将一份茶制成战斗用药，也能在商店购买。对决里使用可恢复气血。
5. 第八月可在「松下试剑」里与松林守山人切磋一场。胜利后可领松脂护元散，失败后也能继续周目。
6. 第九月在「山灯重燃」交材料换铜钱。第八月起可以提前在商店多买一份，开启交两份的选项。
7. 第十三月出现定制天象。第十四月出现「宗微」终局，事件牌和出场对白会显示这个模组的文案。

## 模式和专属主角

| 字段 | 写法与效果 |
| --- | --- |
| `modes` | 每个模组最多 4 个。条目需要 `id`、`title`、`description`，在「选择关卡」按模式分页 |
| `opening`、`start` | 自定义开场对白和新局效果表，可发铜钱、物品、招式或修炼 |
| `enemy_bonus`、`reward_bonus_percent` | 在所选难度基础上增加 0 至 12 级敌人强化、0 至 100 个百分点奖励系数 |
| `finale`、`finale_turn` | 直接选 `FinalBossEvent`、`FinalBossEvent2`、`FinalBossEvent3` 中一个终局。初次预兆在期限前一月，期限可填 13 至 120，默认 84 |
| `art_file` | 可使用清单 `assets` 中列出的本地图作为模式卡片 |
| `heroes.mode`、`heroes.start` | 可限制侠客只出现于本模组指定模式，或填 `normal` 限于通常周目。开局效果只对所选侠客生效 |
| `heroes.starting_skills`、`heroes.starting_moves` | 分别填原版招式全名和本模组招式 ID。两栏合计最多 4 招，入局时习得并上阵 |

范围字段 `mode` 可以填同一模组的模式 ID。省略时各模式均可用。模组模式的 `ctx.mode_id` 写成 `lua-workshop:模组ID:模式ID`，通常周目是 `normal`。模式在原有周目流程上调整规则，继续使用正常模式选人、月度事件与对决界面。

## 招式机缘与定时事件

`encounters` 可以继续用作随机事件。填写 `trigger = "scheduled"` 后，会在符合回合条件的月度抽牌前单独出现。定时事件默认只完成一次，手动填 `once = false` 可让它在每个符合条件的回合再出现一次。要限定在某一个月，把 `first_turn` 与 `last_turn` 设为相同的数字。可用 `mode` 限制范围，`when` 回调返回是否展示。

```lua
{
    id = "pine-lesson",
    title = "松林授艺",
    description = "守山人在松林等你。",
    trigger = "scheduled",
    mode = "pine-trial",
    first_turn = 4,
    last_turn = 4,
    choices = {
        { title = "接下传承", effect = {
            move = "pine-cut",
            training = "pine-breath",
            item_id = "pine-tea",
            skill_choices = { "混混飞踢", "灵蛇拳法" }
        } }
    }
}
```

`move` 发放本模组定义的招式，`skill` 直接习得一招原版招式，`skill_choices` 从原版招式里选一招。完成过的定时事件和未领取的任选招式会写入存档，读档后继续领取。想让玩家当场二选一并学会，就写两个剧情选项，分别用 effect.move 或 effect.skill。用 move_choices 或 skill_choices 弹出的奖励卡会加入修炼计划，完成修炼后才学会。已学或正在修炼的招式会跳过。

### 让事件收取物品

选项的 `deliver` 可以列出最多 4 种交付物品。每项填原版道具名 `item` 或本模组道具 ID `item_id`，数量 `count` 为 1 至 20，默认为 1。玩家会在选项上看到需求，库存足够才可选择。成功时扣除物品并应用同一选项的 `effect`。每张交付事件卡需要有一个无需交付的选项，方便材料不足时继续。交付和对决写在各自的选项中。

```lua
choices = {
    { title = "交一份修灯材料", deliver = { { item_id = "pine-kindling", count = 1 } },
      effect = { money = 18, flags = { lit_lamp = 1 } } },
    { title = "留待日后" }
}
```

### 让事件进入一场新对决

添加顶层 `duels`，定义 `id`、`name`，可加开打前对白 `intro`、敌人生成分数 `power`（0 至 8000）、原版招式 `skills` 与自创招式 `moves` 合计最多 4 个，以及自带的 `portrait` 和朝向 `faces_left`。每模组最多 4 场。

事件选项填 `duel = "对决ID"` 后，玩家确认就会进入正常的对决准备页。把赢或输的奖励分别写到对决的 `win`、`loss` 效果表。胜利领取战利品、或失败后点击继续时结算。若在结算前退出，符合回合条件的定时对决仍可重新进入。

## 新招式、修炼和技艺

| 字段 | 基本用法 | 玩家在哪里使用 |
| --- | --- | --- |
| `moves` | `id`、`name`、`description`。可填 `power` 10 至 400 作为普通伤害倍率的百分数，`mana` 0 至 800，`cooldown` 0 至 8，或复用原版招式图名 `art` | 用 `effect.move` 习得后，到角色装配上阵。每模组最多 8 招 |
| `trainings` | `id`、`name`、`description`。可填 `sessions` 1 至 5 次、`energy_cost` 1 至 50、`experience` 每次 0 至 500 阅历 | 用 `effect.training` 获得，去修炼窗口选择，结业后会进入已修炼历史。每模组最多 8 项 |
| `crafts` | `id`、`name`（技艺名）、`action`（工作名）、`description`。可填 `art`、`first_turn`、`mode`、`energy_cost` 1 至 50、`experience` 1 至 500、`reward` 效果表或函数 | 行动解锁后到工作轮盘选择。执行扣精力、发奖励、增加独立技艺经验，轮盘显示技艺等级。每模组最多 6 项 |

修炼可在结业时通过 `attribute` 和 `attribute_gain` 增加一项六维。属性字段和侠客的六维字段相同，例如 `attribute = "physique", attribute_gain = 1` 结业加 1 根骨。可用 `skill` 填一招原版招式作为结业赠礼。修炼类型 `type` 可填 `strength`、`art`、`intelligence`、`agility`、`protection`、`charm`，默认防护。新招式、修炼和道具的 `quality` 接受 0 至 4，依次为普通到传说。

技艺可用 `ingredients` 写配方，最多 4 种材料。每种材料填 `item`（原版道具名）或 `item_id`（本模组道具 ID），数量 `count` 可填 1 至 20。轮盘会列出所需材料。精力和材料都够时才执行，配方会在工作完成后同时扣掉材料并发放产物。

## 新道具、配货和终局文案

道具条目需要 `id`、`name`、`description`，可用 `art` 复用本体的道具图。每模组最多 8 件。

| 字段 | 效果 |
| --- | --- |
| `use` | 日常背包效果。可填 `energy`、`mood`、`trust`（各 0 至 20）、`experience`（0 至 500）、`money`（0 至 1000）和 `message` |
| `battle` | 对决道具效果。可填 `health_percent`、`mana_percent`，按气血或内力上限恢复 0 至 100 个百分点。至少一项大于 0 |
| `material = true` | 放入日常背包作为纯材料。可用于配方或事件交付，省略 `use` 和 `battle` |
| `shop_price`、`shop_first_turn`、`shop_mode` | 有正数价格才上架，可限制起售回合和模式。同一件模组商品每月出售一份 |
| `sell_price` | 战斗道具或纯材料可在日常背包里出售的铜钱。省略或填 0 会关闭出售 |

发放道具可用 `item_id` 和 `item_count`。模组消耗品由玩家手动使用。道具使用和修炼结业分别触发 `item_used`、`training_finished`，可在回调里用 `ctx.action` 按显示名判断并衔接下一次奖励。

`finales` 条目用 `stage` 定位已有终局，用 `description` 填事件牌上的敌人介绍，用 `omen` 和 `entrance` 填天象与出场对白。三段可按需填写。可选 `mode` 限制在哪个模式生效。作用于当前模式的条目优先，同样范围下按模组 ID 排序。

模式标题、期限、已习得的自定义招式、已获得的修炼和道具会随存档保留。停用模组后重新读档，可继续使用已有内容，后续模组事件、商店货源和日常行动按当前启用列表加载。更新同一作品时保留原有的模组和条目 ID，剧情进度才会延续。已获得的招式、修炼和道具会保留取得时的定义，改过它们的数值或效果后，可以用新档验证新版定义。

## 可改写的完整底稿

示例清单和脚本必须配套。带 assets 的包请向玩家索取原始 ZIP，纯文本作品应清除所有外部资源引用。任务演示可把 asset:watch.png 换为内置图名“湖边”。

### manifest.json

```json
{
  "apiVersion": 1,
  "id": "guide.northernpass",
  "title": "北境来客",
  "author": "工坊教学示例",
  "version": "1.1.0",
  "description": "开局多得25钱，第五月花15钱买票。放弃迎战退回5钱，终局新增退场专属尾声。"
}
```

### main.lua

```lua
return {
    modes = {
        {
            id = "north-visitor",
            title = "北境来客",
            description = "开局多25钱，第五月可买票挑战北境双客。迎战获胜或买票退场可在宗微战后获得专属尾声。",
            opening = "北风带来两位旅客的消息。第五个月，渡口会有人出售试剑门票。",
            start = { money = 25 },
            finale = "FinalBossEvent2",
            finale_turn = 14
        }
    },
    encounters = {
        {
            id = "north-ticket",
            mode = "north-visitor",
            trigger = "scheduled",
            first_turn = 5,
            last_turn = 5,
            title = "北境门票",
            description = "渡口有人兜售试剑门票，售价15钱。买票后可在本月决定是否迎战两位北境来客。",
            choices = {
                { title = "花15钱买票", cost = { money = 15 }, next = "north-decision" },
                { title = "不买门票", effect = { message = "你收好钱袋，继续平常的旅途。" } }
            }
        },
        {
            id = "north-decision",
            trigger = "linked",
            title = "持票决定",
            description = "门票已经到手。两位来客正站在场边，你可以现在迎战，也可以离开。放弃迎战可退回5钱。",
            choices = {
                { title = "迎战北境双客", duel = "north-first" },
                { title = "放弃迎战", effect = { money = 5, flags = { north_withdrew = 1 }, message = "你收起门票，退回5钱，离开了试剑场。" } }
            }
        }
    },
    duels = {
        {
            id = "north-first",
            name = "北境行客",
            intro = "第一位来客拔剑示意，第二位静候在旁。",
            power = 180,
            skills = { "基础剑法" },
            reinforcements = { "north-second" },
            win = { money = 40, flags = { north_victory = 1 }, message = "你赢下连战，获得40钱。" },
            loss = { message = "你在连战中落败，带着见闻继续旅途。" }
        },
        {
            id = "north-second",
            name = "北境剑客",
            intro = "第二位来客走入场中，接续这场试剑。",
            power = 220,
            skills = { "基础剑法" }
        }
    },
    finales = {
        {
            stage = "FinalBossEvent2",
            mode = "north-visitor",
            endings = {
                {
                    when = function(c) return c.flags.north_victory == 1 end,
                    victory = "宗微收剑，认出了你剑路中北境双客留下的痕迹。",
                    epilogue = "你带着试剑场上的见闻走过山河。后来北境双客寄来书信，邀你再赴渡口，三人对坐谈剑。"
                },
                {
                    when = function(c) return c.flags.north_withdrew == 1 end,
                    victory = "宗微收剑，问起你为何曾在渡口止步。你说，胜负之外还有路要走。",
                    epilogue = "你把那张未用的门票夹进游记。来年北风再起，你重返渡口，向两位来客讲述一路所见。"
                },
                {
                    victory = "宗微收剑，你终于走完这段旅程。",
                    epilogue = "你回到熟悉的街巷，找了一份平常营生。日子安稳，偶尔也向晚归的旅人打听北方的消息。"
                }
            }
        }
    }
}
```

交付前核对玩家需求、完整文件和相反分支的测试方法。只实现这次指定的玩法。
