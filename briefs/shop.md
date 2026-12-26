# 专题 · 商店、道具与制作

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

### items（最多 8 项）

- id：必填标识，3–64 字符，小写字母开头，后续可用小写字母、数字、点、短横线和下划线
- name：必填文本 ≤24
- description：必填文本 ≤240
- art：文本 ≤70
- quality：整数 0–4，默认 0，依次为普通、不寻常、稀有、史诗、传说
- use：背包使用效果表，见 items.use
- battle：战斗回复表，至少一项非零，见 items.battle
- material：布尔值，省略时 false
- shop_price：整数 0–100000，省略时 0
- shop_first_turn：整数 1–100000，省略时 1
- shop_mode：文本 ≤64
- sell_price：整数 0–10000，省略时 0
- shop_last_turn：大于等于 shop_first_turn，不超过 100000
- shop_every：整数 1–100000，省略时 1
- shop_requires：上架所需标记表，需正数 shop_price
- on_use：使用后执行的周目效果表或函数，纯材料不可填

### items.use

- energy：整数 0–20，省略时 0
- mood：整数 0–20，省略时 0
- trust：整数 0–20，省略时 0
- experience：整数 0–500，省略时 0
- money：整数 0–1000，省略时 0
- message：文本 ≤180

### items.battle

- health_percent：整数 0–100，省略时 0
- mana_percent：整数 0–100，省略时 0

### crafts（最多 6 项）

- id：必填标识，3–64 字符，小写字母开头，后续可用小写字母、数字、点、短横线和下划线
- name：必填文本 ≤20
- action：必填文本 ≤20
- description：必填文本 ≤96
- art：文本 ≤70
- first_turn：整数 1–100000，省略时 7
- energy_cost：整数 1–50，省略时 20
- experience：整数 1–500，省略时 100
- reward：周目效果表或返回该表的函数
- mode：文本 ≤64
- ingredients：材料数组，最多 4 种，见用料与交付
- requires：标记条件表，要求指定标记全部相等
- money_cost：整数 0–10000，省略时 0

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

# 写一条可以延期交付的支线

把 听潮驿的无字信 整个目录放入 LuaMods 并启用，进通常模式。第四月领信需付 10 铜钱，收下驿印和潮银砂。第七月起选择「研磨潮银砂」，每次消耗一份材料、2 铜钱和 10 精力。第八至十四月可以交信、延期或放弃。交信后增加一点悟性并获得 40 铜钱。

## 用存档信息决定分支

下列字段是回调开始时的副本。修改表不会改动存档。需要记住选择时，可以返回 `flags`。没有记录的键为 `nil`，比较数量前可用 `or 0`。

| 表达式 | 返回值 |
| --- | --- |
| `c.items["小还丹"]` | 按背包显示名查数量，含原版和模组 |
| `c.mod_items.sand` | 按本模组道具 ID 查数量 |
| `c.skills["基础剑法"]`、`c.moves.mist` | 已学返回 true。前者按显示名，后者按本模组招式 ID |
| `c.training["松息功"]`、`c.trained["松息功"]` | 未结业的修炼次数、已结业标志 |
| `c.attributes.physique` | 主角根骨。其余字段为 strength、speed、comprehension、concentrate、charm |
| `c.completed.arrival` | 本模组该事件上次完成的月份。选了离开也算完成 |
| `c.craft_levels.grind`、`c.craft_exp.grind` | 本模组技艺的当前等级和本级经验，尚未开始时为 1 和 0 |
| `c.purchases.sand` | 本模组商品上次购买月份，卖出不会清除 |

```lua
choices = {
    {
        title = "请教心法",
        when = function(c) return c.attributes.comprehension >= 8 end,
        locked = "需要悟性达到八点",
        cost = { money = 50, energy = 5 },
        effect = { experience = 20, attributes = { concentrate = 1 } }
    },
    { title = "改日再来" }
}
```

事件的 `when` 控制整张事件牌。选项的 `when` 只控制该选项，必须返回布尔值。未满足时显示 `locked`。至少留一个不带条件、花费和交付的选项。铜钱可填 1 至 10000，精力可填 1 至 999，可与 `deliver` 组合。进入对决的选项支持条件，不能同时收取费用或交付物品。确认前重新检查条件，效果函数读取支付前的状态。

### 在选择前显示奖励

事件和选项可分别设置 `quality`，从 0 到 4 为普通、不寻常、稀有、史诗、传说，以游戏内配色为准。给选项加 `preview = true`，游戏会从固定效果表中提取铜钱、精力、武学阅历和六维的数值。费用和交付物品另列。物品、招式、计略和其他特殊效果可写在说明里。预览不会调用函数，使用动态效果时请用 description 描述奖励。

### 让行动直接引出剧情

```lua
return {
    hooks = {
        promoted = function(c)
            if c.identity == "内门弟子" then return { story = "inner-hall" } end
        end
    },
    encounters = {
        {
            id = "inner-hall", trigger = "manual", title = "内门初见", art = "长老",
            dialogue = { { speaker = "长老", text = "听说你想入藏书阁？" } },
            choices = { { title = "领命", preview = true, effect = { experience = 20 } } }
        }
    }
}
```

任何通用效果表都可用 `story` 指向本模组的 manual 事件。剧情排队等玩家返回周目主界面后播放，期间同一个 ID 只排一次。默认每周目一次，填 `once = false` 后每月最多一次。触发条件写在发起回调里。这类事件和 linked 一样可直接进入对话与选项。自动出现的 random 和 scheduled 合计最多八个，包含 manual 与 linked 共可写十六个。

## 把多个事件连起来

`dialogue` 按顺序播放最多八段对话，再出现选择。每段 `text` 可写最多 240 字的文本，也可用返回文本的函数。用 `speaker` 指定说话人，用 `portrait` 指定已有角色立绘名称，或填 `hero = true` 使用当前主角。主角不填 speaker 时自动显示姓名。

```lua
encounters = {
    {
        id = "door", title = "叩门", description = "夜雨中亮起一盏灯。",
        trigger = "scheduled", first_turn = 5,
        dialogue = { { speaker = "门房", text = "来者何人？" } },
        choices = { { title = "报上姓名", next = "hall" }, { title = "离开" } }
    },
    {
        id = "hall", trigger = "linked", title = "入堂",
        dialogue = { { hero = true, text = function(c) return minihero.text("在下", c.hero, "。") end } },
        choices = { { title = "行礼", effect = { trust = 1 } } }
    }
}
```

普通选项填 `next`。对决在 `duels` 条目里填 `win_next` 和 `loss_next`，可只填一边。目标必须是同模组的 linked 事件。它只从前一段进入，不填模式、月份、间隔、once 或 when。脚本启用时会检查缺失入口和循环跳转。当前段完成后保存后续段 ID，同月读档会从未完成段的第一句重新进入。

## 控制事件频率和随机性

| 字段 | 写法与含义 |
| --- | --- |
| `chance` | 1 至 100 的整数，同一周目、同一个月、同一个事件只判定一次，默认 100 |
| `weight` | random 事件的相对权重，1 至 100，默认 1。若只有两条符合条件，权重 3 和 1 的入选机会约为三比一 |
| `cooldown` | 完成后跳过的完整月份数。例如第 4 月完成，填 2 则最早第 7 月再次出现 |
| `max_times` | 该周目最多完成次数，1 至 100000。与 cooldown 任填一项即默认可以重复，不可再写 once = true |
| `c.times.market` | 本模组事件 market 在当前存档的已完成次数。旧存档只有完成月份时按一次计算 |
| `c.roll("letter", 100)` | 从 1 到 100 掷一次骰。第一个参数按模组 ID 的规则取名，第二个参数是 1 至 100000 的整数。同周目、同月、同模组、同名同面数会得到相同结果。需要不同判定就换名字 |

```lua
{
    id = "market", title = "赶集", description = "渡口多了几个摊贩。",
    trigger = "random", first_turn = 7, chance = 70, weight = 3, cooldown = 1, max_times = 3,
    choices = {
        { title = "摸彩", effect = function(c)
            if c.roll("prize", 10) == 1 then return { money = 50 } end
            return { money = 5 }
        end }
    }
}
```

## 奖励、修炼和配方

- 效果表可写 `items = { { item = "小还丹" }, { item_id = "sand", count = 2 } }`，最多四种，每种 1 至 20 件，不和单件写法混用。可填 `experience` 增加 0 至 500 武学阅历，`attributes` 每项增加 0 至 5。
- `crafts.requires` 与 `items.shop_requires` 都是本模组标记的精确匹配表，例如 `{ courier = 1, refused = 0 }`。未设置的标记按 0 比较。多项需同时满足。
- `shop_last_turn` 是最后一个允许出售的月份，`shop_every` 从起售月开始计间隔。例如第七月开始、间隔 2、截至第十一月，只在第七、九、十一月上架。
- `crafts.money_cost` 为 0 至 10000。制作时先判断原料、精力和铜钱，再调用 `reward`，函数可读制作前的库存和技艺等级，`c.action` 是工作名称。返回 nil 也会消耗成本。
- `trainings.reward` 在修炼结业后触发。`items.on_use` 在使用基础效果并扣除一件道具后触发。两者可写效果表或返回效果表的函数，`c.action` 为本模组修炼或道具 ID。附加脚本效果只在启用模组时运行。纯材料不能填 on_use。
- `duels.win` 和 `duels.loss` 也支持函数。回调可读 `c.action` 对决 ID、`c.choice` 对应选项序号、`c.won`、`c.battle_experience` 和 `c.battle`。

## 按照玩家行动推进剧情

以下回调写在 `hooks` 里。表中的 `c` 是回调参数。除了本模组专属的两种通知，所有启用的模组都可以响应玩家行为。

| 回调 | 执行时机与字段 |
| --- | --- |
| `item_bought`、`item_sold` | 商店购买或背包出售成功后，`c.action` 是道具名，`c.price` 是本次交易单价 |
| `craft_finished` | 本模组的配方产物入包、技艺经验增加后。action 是配方 ID，price 是制作费 |
| `encounter_finished` | 本模组的事件完成后。action 是事件 ID，`c.choice` 从 1 开始。对决选项还可读 `c.won` |
| `training_session` | 每次练功扣除精力后，action 是修炼名。最后一次也会触发，结业通知沿用 training_finished |
| `promoted` | 门派身份晋升后，action 是新身份 |

`c.year` 和 `c.month` 分别从 1 开始，`c.turn` 是累计月份。`c.deadline` 是本局期限。`c.identity`、`c.reputation` 和 `c.next_rank` 分别是门派身份、声望和下次晋升要求的声望，最高身份的门槛为 0。`c.stage`、`c.experience`、`c.skill_slots`、`c.energy_limit`、`c.mood_limit` 可读取境界阶段、当前阶段阅历、上阵槽位数以及精力和心情上限。

```lua
hooks = {
    promoted = function(c)
        if c.identity == "内门弟子" then
            return { skill_slots = 1, extra_event = true, upgrade_events = true }
        end
    end
}
```

`skill_slots` 填 1 或 2，增加后最多四个招式槽。其余两个布尔字段分别让下月常规事件多选一次、提升下月事件品质。同月多次设置同类奖励不叠加。

事件牌和选项的 `description` 可写成返回文本的函数，分别最多 240 和 220 字。事件条件、对话、描述和选项效果里的 `c.action` 是事件 ID，选项内可以读取 `c.choice`。linked 段直接展示对话和选项，不展示独立事件卡。用 `dialogue` 写它的正文。

## 写一场连战

过雪关 演示连战、对手计略、选招和分支尾声。进入通常模式，第七至十月可挑战。胜利后到角色页装配「寒松不折」，楼玄生路线会优先匹配隐藏尾声。

| 接口 | 用法 |
| --- | --- |
| `duels.moves`、`stage_opponents.moves` | 填本模组招式 ID 列表，与原版 skills 合计最多四招。对手会用，不会直接教给玩家 |
| `duels.tactics`、`stage_opponents.tactics` | 最多四个本模组计略 ID |
| `duels.reinforcements` | 按顺序列出最多三名其他对决的 ID。不能引用自身或再带援军的对手。只用援军角色配置，整场成败、奖励、对白与后续由首场定义决定 |
| `effect.move_choices` | 用本模组招式 ID 生成任选奖励。与 skill_choices 合计最多四招，原版在前，跳过已学和已计划招式。选中加入修炼计划，练完才学会 |
| `techniques.replace_move` | 用本模组招式替换玩家出战的原版招式，不能同时填 replace_with。不会改写存档里的上阵名称 |
| `techniques.mode`、`stage_opponents.mode`、`portraits.mode` | 限定通常模式 normal 或本包自建模式 ID。换招和追加对手还支持 requires 标记条件 |
| `c.equipped_skills`、`c.tactics`、`c.equipped_tactics` | 按显示名称查询已上阵招式、已拥有计略、已装配计略 |

`battle_started`、`battle_finished`、对决胜负函数和对决中手动使用的 `items.on_use` 可以读取 `c.battle`。先检查它存在，再读取 `enemy`、`enemy_id`、`turn`、`health`、`max_health`、`mana`、`max_mana`。对方四项数值加 `enemy_` 前缀。turn 是玩家战斗行动轮次。

### 招式与计略

招式可补充以下字段。

| 字段 | 效果 |
| --- | --- |
| `ready`、`accurate` | 填 true 可开场就绪、命中判定时忽略闪避 |
| `uses` | 每战可用 1 至 20 次，不填则不限次 |
| `heal_on_hit`、`mana_on_hit` | 命中时按上限恢复气血、内力，各为 0 至 30 的整数百分比。影子追加施展不重复恢复，内力恢复发生在扣招式费用前 |
| `low_health_bonus` | 自身气血不高于一半时的额外威力百分比，0 至 100 |

顶层 `tactics` 最多八条，必须填 `id`、`name`、`description` 和至少一种非零效果。可用 `quality`、`art` 指定品质和图标。通过效果表的 `tactic` 发放一项，获得后装配才生效。`heroes.starting_tactics` 可列最多四个 ID，开局按顺序装入空位，未装入的仍会学会。

```lua
tactics = {
    { id = "winter", name = "寒松不折", description = "气血不高于一半时减伤两成。",
      health_below = 50, guard = 20 }
}
```

- `damage_bonus` 为增伤 0 至 50%，`guard` 为减伤 0 至 30%。`opening_cooldown` 在开场缩短 0 至 4 回合冷却。
- `turn_heal` 和 `turn_mana` 按上限恢复气血 0 至 10%、内力 0 至 15%。`every` 填 1 至 20，每逢第 N 个自身回合开始时生效，默认每回合。
- `health_below` 可限制以上效果只在当前气血不超过指定上限比例时生效，填 1 至 100，默认 100。

## 让结局记住选择

`finales.prelude` 写对决前的旁白。`finales.endings` 最多四项，按顺序选择第一项 `when` 返回 true 的结局，无条件结局只能放最后。每项至少填写 `victory` 胜利对白或 `epilogue` 旁白尾声中的一项，每段最多 480 字，换行用 Lua 的 `\n`。未匹配时沿用原流程，包括旧模组填写自定义 entrance 后直接结算的行为。胜利结局的 action 是终局关卡 ID。

## 随包携带插图

选项优先使用自己的 `art`，省略时沿用事件的插图。没有可用插图时，普通选项用「机缘」，对决选项用「对决」。想让同一事件的选项容易区分，可以像听潮驿那样分别指定「抄写秘籍」「湖边」「返回」。

在已有的 `manifest.json` 的 `assets` 列表登记文件名，把文件放在模组的 `assets` 文件夹。在招式、道具、修炼、配方、计略、事件或选项上写 `art = "asset:keeper.png"`，在对话行写 `portrait = "asset:keeper.png"`。沿用原版图名时省略前缀。每包共用八张自带图的额度，文件名仅用小写英文字母、数字、短横线、下划线和 .png 或 .jpg 后缀。角色与对决本身的 portrait、模式的 art_file 仍直接填文件名。

## 可改写的完整底稿

示例清单和脚本必须配套。带 assets 的包请向玩家索取原始 ZIP，纯文本作品应清除所有外部资源引用。任务演示可把 asset:watch.png 换为内置图名“湖边”。

### manifest.json

```json
{
  "apiVersion": 1,
  "id": "guide.spiritpill",
  "title": "灵芝丸",
  "author": "工坊教学示例",
  "version": "1.0.0",
  "description": "通常模式第七至十月商店出售灵芝。第七月起可用两份灵芝制作战斗回血的灵芝丸，首次制作奖励五十铜钱。"
}
```

### main.lua

```lua
return {
    items = {
        {
            id = "spirit-herb", name = "灵芝", description = "制作灵芝丸的药材。",
            material = true, shop_price = 10, shop_first_turn = 7,
            shop_last_turn = 10, shop_mode = "normal"
        },
        {
            id = "spirit-pill", name = "灵芝丸", description = "战斗中使用，恢复最大气血的20%。",
            battle = { health_percent = 20 }
        }
    },
    crafts = {
        {
            id = "make-spirit-pill", name = "制药", action = "制作灵芝丸",
            description = "用两份灵芝制成灵芝丸，首次成功另得50铜钱。",
            mode = "normal", first_turn = 7, energy_cost = 20, experience = 100,
            ingredients = { { item_id = "spirit-herb", count = 2 } },
            reward = function(c)
                if c.flags.pillmade ~= 1 then
                    return { item_id = "spirit-pill", money = 50, flags = { pillmade = 1 } }
                end
                return { item_id = "spirit-pill" }
            end
        }
    }
}
```

交付前核对玩家需求、完整文件和相反分支的测试方法。只实现这次指定的玩法。
