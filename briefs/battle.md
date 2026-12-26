# 专题 · 战斗回调与选卡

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

### statuses（最多 8 项）

- id：必填标识，3–64 字符，小写字母开头，后续可用小写字母、数字、点、短横线和下划线
- name：必填文本 ≤16
- description：必填文本 ≤160
- art：文本 ≤80
- positive：布尔值，省略时 false
- duration：整数 1–20，省略时 2
- max_stacks：整数 1–10，省略时 1
- turn_damage：整数 0–10，省略时 0
- turn_heal：整数 0–10，省略时 0
- turn_mana：整数 0–15，省略时 0
- outgoing：整数 -50–50，省略时 0
- incoming：整数 -50–50，省略时 0
- quality：整数 0–4，默认 0，依次为普通、不寻常、稀有、史诗、传说

### resources（最多 8 项）

- id：必填标识，3–64 字符，小写字母开头，后续可用小写字母、数字、点、短横线和下划线
- name：必填文本 ≤16
- description：必填文本 ≤160
- art：文本 ≤80
- max：整数 1–99，省略时 10

### battle_hooks

- start：战斗结果表，或接收 c 并返回战斗结果表或 nil 的函数
- turn_start：战斗结果表，或接收 c 并返回战斗结果表或 nil 的函数
- turn_end：战斗结果表，或接收 c 并返回战斗结果表或 nil 的函数
- enemy_turn_start：战斗结果表，或接收 c 并返回战斗结果表或 nil 的函数
- enemy_turn_end：战斗结果表，或接收 c 并返回战斗结果表或 nil 的函数
- hit：战斗结果表，或接收 c 并返回战斗结果表或 nil 的函数
- hurt：战斗结果表，或接收 c 并返回战斗结果表或 nil 的函数
- dodge：战斗结果表，或接收 c 并返回战斗结果表或 nil 的函数
- miss：战斗结果表，或接收 c 并返回战斗结果表或 nil 的函数
- cast：战斗结果表，或接收 c 并返回战斗结果表或 nil 的函数
- enemy_cast：战斗结果表，或接收 c 并返回战斗结果表或 nil 的函数
- reinforcement：战斗结果表，或接收 c 并返回战斗结果表或 nil 的函数
- critical：战斗结果表，或接收 c 并返回战斗结果表或 nil 的函数
- kill：战斗结果表，或接收 c 并返回战斗结果表或 nil 的函数
- status_gain：战斗结果表，或接收 c 并返回战斗结果表或 nil 的函数
- enemy_status_gain：战斗结果表，或接收 c 并返回战斗结果表或 nil 的函数
- wish_resolved：战斗结果表，或接收 c 并返回战斗结果表或 nil 的函数
- curse_resolved：战斗结果表，或接收 c 并返回战斗结果表或 nil 的函数
- after_cast：战斗结果表，或接收 c 并返回战斗结果表或 nil 的函数

### 状态变更 status

- id：必填标识，3–64 字符，小写字母开头，后续可用小写字母、数字、点、短横线和下划线
- target：self 或 enemy，默认 enemy
- stacks：整数 1–10，省略时 1
- remove：填 true 时清除全部层数，不可再填 stacks

### 战斗回调结果

- status：状态变更表，引用本包 statuses.id
- memory：本场标记表，一次最多 8 个，整数 −1000 至 1000，0 清除
- heal：整数 0–20，省略时 0
- mana：整数 0–25，省略时 0
- armor：整数 0–20，省略时 0
- attack：整数 0–400，省略时 0
- cast：文本 ≤32
- cooldown：整数 -8–8，省略时 0
- wish：choose、random、heal、fixed、attack、guard 之一
- wish_power：整数 -10–10，省略时 0
- wish_bonus：整数 0–10，省略时 0
- curse：random、duoyuan、jieming、chenghuo、xiansheng、bojia 之一
- curse_layers：整数 1–5，省略时 1
- accelerate：整数 0–4，省略时 0
- trigger_curses：布尔值，省略时 false
- resources：本包资源 ID 到变化量的表，正数增加、负数消耗、0 清空
- burst：文本 ≤64
- burst_damage：整数 1–100，省略时 25
- choices：战斗选项数组，2–4 项，不可嵌套
- prompt：文本 ≤20
- auto：自动选项序号从 1 开始，0 随机，默认 1，仅配合 choices
- vfx：文本 ≤64
- vfx_target：self 或 enemy，默认 enemy
- sound：文本 ≤64

### 战斗 choices

- title：必填文本 ≤16
- description：必填文本 ≤96
- effect：必填战斗结果表，不可再放 choices
- art：文本 ≤70
- frame：jade、violet、azure、amber 之一，留空按位置分色

# 自定义战斗状态与回调

新增接口见招式、计略、祈愿与特效。安装雷印引仙即可试用。

听雨针诀把通常模式已上阵的混混拳法换成听雨针。命中叠寒意，三针连中后获得护身，受击会打断计数。第四至第八月可在竹林切磋。竹林针客在你前三次行动期间调息，等你打出护身或用完三次行动后开始反击。首次切磋后需隔一个月，最多参加两次。

## 让对手按策略出招

参照三鼓擂台，给独立对决 `duels` 或关卡追加对手 `stage_opponents` 的一条定义添加 `plan`。每名对手只用自己所属模组的策略。援军可单独编写。

```lua
plan = function(c)
    local b = c.battle
    if b.enemy_mana < 10 then return 0 end
    if b.enemy_turn % 3 == 0 and b.enemy_skills[2] and b.enemy_skills[2].ready then
        return 2
    end
    return nil
end
```

- `c.action` 是该对手的 ID。气血 `enemy_health`、内力 `enemy_mana`、回合 `enemy_turn`、护盾、状态和本包战斗标记仍在 `c.battle` 里。
- 在 `plan` 内，`b.enemy_skills` 按实战顺序列出该对手的招式，从 1 起算。每项有招式名 `name`、能否施展 `ready`、当前消耗 `mana`、剩余冷却 `cooldown` 和剩余次数 `uses`，无限次返回 -1。可能出现系统补充的基础招式，先检查槽位是否存在。
- 返回序号选择招式，0 表示调息，`nil` 交给原版策略。指定的招式尚未就绪时也由原版策略接管。序号越界、非整数和其他类型会报脚本错误。眩晕跳过行动时不会执行策略。
- 回调不能直接发奖励。可用 `battle_hooks.enemy_cast` 记录实际出招，再在胜利时结算。

## 给招式加状态

```lua
return {
    statuses = {
        { id = "chill", name = "寒意", description = "每层令受到的伤害增加百分之五。",
          duration = 2, max_stacks = 3, incoming = 5, art = "下降" }
    },
    moves = {
        { id = "needle", name = "听雨针", description = "命中施加一层寒意。",
          art = "夺魂针", power = 75, on_hit = { id = "chill" } }
    },
    hooks = { journey_start = { move = "needle" } }
}
```

每包可定义八种 `statuses`。填写唯一的 `id`、最多 16 字的 `name` 和最多 160 字的 `description`。可设品质 `quality`、图标 `art`、正面状态 `positive = true`。默认是负面状态。也可以只登记层数作为标记，效果在战斗回调里判断。

| 字段 | 用法 |
| --- | --- |
| `duration` | 持有者行动次数，1 到 20，默认 2 |
| `max_stacks` | 叠层上限，1 到 10，默认 1。再施加会叠加到上限并刷新时间 |
| `turn_damage`、`turn_heal` | 持有者行动开始时，每层造成或恢复气血上限的 0 到 10%，两者不可同时为正 |
| `turn_mana` | 每层每次回复内力上限的 0 到 15% |
| `outgoing`、`incoming` | 每层改变持有者造成或受到的伤害，−50 到 50，按百分比计算 |

每种状态每次持续伤害、气血和内力恢复分别最多计算上限的 25%。持续伤害会经过伤害修正和护盾。单种状态叠层后的伤害倍率限制在 20% 到 200%。增减伤立即生效，持续次数只在经历了该持有者的行动开始和结束后扣除。在行动中获得护身不会立刻损失一次持续时间。

`moves.on_hit` 只在命中时生效，影子追加施展不会重复附加。同一招交给敌人时，`target = "self"` 指该敌人自身，默认的 `"enemy"` 指它的对手。填 `stacks` 指定一次施加的层数，默认 1。用 `remove = true` 移除本包同 ID 的全部层数，不能再填 stacks。

## 记住本场的连击

```lua
battle_hooks = {
    hit = function(c)
        local b = c.battle
        if b.shadow then return nil end
        local count = (b.memory.combo or 0) + 1
        if count == 3 then
            return { memory = { combo = 0 }, armor = 8 }
        end
        return { memory = { combo = count } }
    end,
    hurt = { memory = { combo = 0 } },
    miss = { memory = { combo = 0 } }
}
```

把这段放在 main.lua 返回的顶层表中。每种回调支持固定结果表或返回表的函数，无需变化时返回 nil。

| 回调 | 触发条件 |
| --- | --- |
| `start`、`reinforcement` | 双方完成开场准备、下一名对手接战 |
| `turn_start`、`turn_end` | 主角行动开始和结束 |
| `enemy_turn_start`、`enemy_turn_end` | 敌人行动开始和结束 |
| `cast`、`enemy_cast` | 主角或敌人通过战斗流程施展招式，包括调息 |
| `hit`、`miss` | 主角的一次攻击命中或落空 |
| `hurt`、`dodge` | 敌人的一次攻击命中主角或被主角闪避 |

`c.action` 为回调名。战斗数据在 `c.battle` 中，`turn` 和 `enemy_turn` 是双方各自的行动轮次，`armor`、`enemy_armor` 是护盾。命中和闪避按攻击判定，持续伤害与伙伴的直接伤害不重复产生出招和命中回调。只在实际损失气血时响应可加 `b.health_loss > 0`。出招和攻击可读 `skill`，没有招式名时为空字符串。攻击还可读暴击 `critical` 和影子追加 `shadow`。

- `b.statuses.chill` 和 `b.enemy_statuses.chill` 分别查主角和敌人身上本包的状态。不存在时为 nil，存在时含 `stacks` 和 `turns`。命中回调能读到招式刚附加的状态。
- `b.memory` 是按包隔离的战斗标记。每场最多 24 项，每次至多改八项，整数 −1000 到 1000，填 0 清除。援军接战时保留，新战斗清空。通用 `hooks.battle_finished` 以及独立对决的胜负函数都能读取它，适合结算隐藏奖励。
- 战斗回调可返回 `memory`、`status`、`heal`、`mana`、`armor`。后三项分别按主角上限的 0 到 20%、0 到 25%、0 到 20%恢复气血、恢复内力、增加护盾。这里 `status.target` 始终从玩家视角判断，self 为主角，enemy 为敌人。不能直接发周目铜钱、物品或剧情。
- 回调作用于当前横屏实战，不在死斗的轮流普攻阶段运行。对局开始的通用 `hooks.battle_started` 先于 `battle_hooks.start` 执行。

# 招式、计略、祈愿与特效

适用于含本次战斗扩展的横屏游戏版本，`apiVersion` 仍为 1。只使用开放的 Lua 表和回调，没有 Unity 对象、文件读写或任意脚本执行入口。基础事件和状态语义见战斗回调。

## 直接试用

下载雷印引仙 ZIP，或复制源码文件夹到 LuaMods。启用后新开通常模式，装配「雷应」和「混混拳法」，第四月选择惊雷台。入场后混混拳法会变为引雷指。命中两次攒满雷印，第三次命中选择一项。请仙进入原版先贤面板，落雷触发咒并引爆残电，追电追加攻击和一个随机上阵招式。自动战斗默认落雷。

## 把事件放在哪里

| 定义位置 | 适用范围 |
| --- | --- |
| `battle_hooks` | 模组启用期间的战斗。可按 `c.battle.skill` 给原版招式附加行为 |
| `moves` 条目里的 `hooks` | 按本包自创招式内部 ID 匹配主角的 cast、hit、miss、critical、after_cast、kill |
| `tactics` 条目里的 `hooks` | 主角实际持有对应战斗效果且未失效时监听全部战斗事件。允许只定义回调，不填固定增减伤 |

同一事件按全局、招式、计略顺序执行。可以写固定表，或函数返回表或 nil。旧的 `moves.on_hit` 仍用于施加状态，影子追击不重复施加。在回调中可用 `c.battle.shadow` 过滤原版影子。以下是独立的 main.lua。

```lua
return {
    battle_hooks = {
        hit = function(c)
            local b = c.battle
            if b.shadow or b.skill ~= "混混拳法" then return nil end
            return { curse = "bojia" }
        end,
        critical = { attack = 60 },
        wish_resolved = { armor = 5 }
    }
}
```

新增事件包括 `critical`（主角暴击，亦先触发 hit）、`after_cast`（主角招式执行后）、`kill`（耗尽额外生命，确认击败一名对手）、`status_gain` 和 `enemy_status_gain`（主动附加或叠加状态）、`wish_resolved` 和 `curse_resolved`（主角祈愿或主角施加的咒完成结算）。`c.battle.detail` 分别提供状态名、先贤枚举名或咒名。击杀源是直接招式时才匹配招式级 kill。已结束的对决不会再弹出选卡。

## 结果表速查

| 字段 | 效果 |
| --- | --- |
| `attack` | 追加一次 1 到 400% 威力的攻击 |
| `cast` | 已上阵伤害招式名、`random` 或 `original:混混拳法` 等原版伤害招式。额外施展使用副本，沿用影子执行路径，不另开正常回合。未找到符合条件的上阵招式会跳过 |
| `cooldown` | 己方全部上阵招式的当前冷却增减 −8 到 8，建议在 after_cast 使用 |
| `burst`、`burst_damage` | 移除敌方本包指定状态，并按层数追加一次攻击。每层 1 到 100%，默认 25%，总计最高 400% |
| `wish` | choose 让玩家选、random 随机、heal 恢复、fixed 固定伤害、attack 攻击、guard 护盾。自动战斗按原版逻辑处理 choose |
| `wish_power`、`wish_bonus` | 调整愿力 −10 到 10，本次强化 0 到 10。先改变愿力，再祈愿。原版每次成功祈愿后本就会增加 1 点愿力，只想要这 1 点时省略 wish_power。另写 wish_power = 1 会再加 1 点。共用原版一点灵犀，同一次请求不会额外触发初始祈愿 |
| `curse`、`curse_layers` | random 随机、duoyuan 夺元、jieming 借命、chenghuo 承祸、xiansheng 献生、bojia 剥甲。附加 1 到 5 层 |
| `accelerate`、`trigger_curses` | 敌人各咒提前 1 到 4 回合，或立即各触发一次。先附加，再提前，最后立即触发 |
| `resources` | 资源增量表。正数积累，负数消费，0 清空，任何一项余额不足都跳过这次返回的整份结果 |
| `choices`、`auto` | 2 到 4 个选项，每项填 title、description、effect，可填 art 和 frame。整组标题用 prompt（最多 20 字）。自带卡图填 `art = "asset:card1.png"`，把图片放到本包 assets 文件夹，在 manifest.json 的 assets 数组登记文件名。也可用招式图名或 prayer、thunder、pursuit。frame 可选 jade、violet、azure、amber。说明用 `\n` 分行，数字自动标金。自动选项序号从 1 起，0 随机，默认 1。effect 内不能再嵌套 choices |

在 `c.battle` 读取 `wishes`、`wish_power`、`wish_distinct`、`curses`、`enemy_curses` 和 `resources.资源ID`。顶层 resources 最多 8 种，每项填 id、name、description、max（1 到 99，默认 10）和可选 art。初始为 0。横屏状态栏显示当前层数，行动结束不扣层。与 memory 一样，换援军保留，新战斗重置。

触发效果时不会再次递归处理同一链里的额外出招、命中。原生事件通知在当前结果应用后继续处理，一条同步链最多排入和消费 12 条通知。同一对手、双方行动轮次均未变化期间，模组祈愿选择与自定义选卡合计不得超过 8 组。无条件让祈愿再触发祈愿会导致模组报错。

## 表现资源

- 默认沿用普通命中，无需指定动画。自带动画的 `vfx_target` 默认 enemy，可改 self。
- 自带序列帧在顶层 animations 声明。参考示例，用 `vfx = "custom:seal"` 播放。透明 PNG 等格，从左到右、由上到下，宽高各最多 1024，大小不超过 1 MiB。columns 和 rows 各 1 到 16，frames 最多 64，fps 6 到 60，size 是显示高度 8 到 220，角色高度基准 55。原点在躯干，自动随站位翻转。
- `sound = "chime.wav"` 播放本包音效。支持 16 位 PCM WAV，单或双声道，8000 到 48000 Hz，最长 3 秒、最大 512 KiB。播放间隔至少 80 毫秒。图集、音效和立绘统一放在 assets 目录，并在 manifest.json 的 assets 数组列出文件名，合计最多 8 个。

## 可改写的完整底稿

示例清单和脚本必须配套。带 assets 的包请向玩家索取原始 ZIP，纯文本作品应清除所有外部资源引用。任务演示可把 asset:watch.png 换为内置图名“湖边”。

### manifest.json

```json
{
  "apiVersion": 1,
  "id": "guide.cloudsword",
  "title": "破云剑",
  "version": "1.0.0",
  "author": "工坊教学示例",
  "description": "通常模式第四月习得破云剑。每第三次非影子命中可选择恢复气血或追加攻击。"
}
```

### main.lua

```lua
return {
    moves = {
        {
            id = "poyun",
            name = "破云剑",
            description = "每命中三次可选恢复最大气血的15%，或追加150%威力攻击。影子不计。",
            power = 100,
            mana = 75,
            cooldown = 2,
            ready = true,
            hooks = {
                hit = function(c)
                    local b = c.battle
                    if b.shadow then return nil end
                    local count = (b.memory.poyun_hits or 0) + 1
                    if count >= 3 then
                        if b.enemy_health <= 0 then
                            return { memory = { poyun_hits = 0 } }
                        end
                        return {
                            memory = { poyun_hits = 0 },
                            prompt = "破云剑 · 选式",
                            auto = 2,
                            choices = {
                                {
                                    title = "回气",
                                    description = "恢复最大气血的15%。",
                                    frame = "jade",
                                    effect = { heal = 15 }
                                },
                                {
                                    title = "追锋",
                                    description = "追加一次150%威力的攻击。",
                                    frame = "azure",
                                    effect = { attack = 150 }
                                }
                            }
                        }
                    end
                    return { memory = { poyun_hits = count } }
                end
            }
        }
    },
    encounters = {
        {
            id = "learn-poyun",
            title = "破云剑",
            description = "云开处剑意渐明，你领悟了破云剑。",
            mode = "normal",
            trigger = "scheduled",
            first_turn = 4,
            last_turn = 4,
            choices = {
                {
                    title = "记下剑诀",
                    effect = { move = "poyun" }
                }
            }
        }
    }
}
```

交付前核对玩家需求、完整文件和相反分支的测试方法。只实现这次指定的玩法。
