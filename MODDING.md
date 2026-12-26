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

## 玩家填写

我想做的玩法：
在哪个模式、哪一月或哪场战斗：
玩家怎么获得，什么时候触发，触发几次：
不满足条件时怎样处理：
已有文件或素材：
预期在游戏中能观察到什么：

# 可直接安装的最小样例

## manifest.json

```json

{
  "apiVersion": 1,
  "id": "lesson.first-oar",
  "title": "借桨 · 起步篇",
  "author": "小小侠客模拟器2",
  "version": "1.0.0",
  "description": "通常模式第四月选「以掌作桨」，习得回舟掌。"
}

```

## main.lua

```lua

return {
    moves = {
        {
            id = "oar", name = "回舟掌", art = "基础剑法",
            description = "开场就绪。命中回气血上限的 8%，每战两次。",
            power = 130, mana = 60, cooldown = 2,
            ready = true, uses = 2, heal_on_hit = 8
        }
    },
    -- 在这里加入计略、模式、对决和终局
    encounters = {
        {
            id = "lesson", mode = "normal", trigger = "scheduled",
            first_turn = 4, last_turn = 4,
            title = "借桨", description = "船夫把桨扔进江心。你拿什么划船？",
            choices = {
                { title = "以掌作桨", effect = { move = "oar" } },
                { title = "绕路回家", effect = { money = 10 } }
            }
        },
        -- 在这里加入渡口剧情
    }
}

```

# 字段白名单与读取范围

下面按表列出字段。数组上限按包计算。省略时的内部值有时不能显式填写。类型提示只列直接可读出的规则，条件、互斥与引用还要查对应章节。

## resources（最多 8 项）

id、name、description、art、max

- name：必填文本 ≤16

- description：必填文本 ≤160

- max：整数 1–99，省略时 10

- art：文本 ≤80

- id：必填标识，3–64 字符，小写字母开头，后续可用小写字母、数字、点、短横线和下划线

## animations（最多 8 项）

id、file、columns、rows、frames、fps、size

- columns：整数 1–16，省略时 1

- rows：整数 1–16，省略时 1

- file：必填文本 ≤64

- fps：整数 6–60，省略时 30

- size：整数 8–220，省略时 80

- id：必填标识，3–64 字符，小写字母开头，后续可用小写字母、数字、点、短横线和下划线

- frames：整数 1 至 min(64, columns × rows)，省略时取上限。图集须为可整分的 PNG

## statuses（最多 8 项）

id、name、description、art、positive、duration、max_stacks、turn_damage、turn_heal、turn_mana、outgoing、incoming、quality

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

- id：必填标识，3–64 字符，小写字母开头，后续可用小写字母、数字、点、短横线和下划线

- quality：整数 0–4，默认 0，依次为普通、不寻常、稀有、史诗、传说

## 状态变更 status

id、target、stacks、remove

- target：self 或 enemy，默认 enemy

- remove：填 true 时清除全部层数，不可再填 stacks

- stacks：整数 1–10，省略时 1

- id：必填标识，3–64 字符，小写字母开头，后续可用小写字母、数字、点、短横线和下划线

## 战斗回调结果

status、memory、heal、mana、armor、attack、cast、cooldown、wish、wish_power、wish_bonus、curse、curse_layers、accelerate、trigger_curses、resources、burst、burst_damage、choices、prompt、auto、vfx、vfx_target、sound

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

- burst：文本 ≤64

- burst_damage：整数 1–100，省略时 25

- prompt：文本 ≤20

- vfx：文本 ≤64

- sound：文本 ≤64

- vfx_target：self 或 enemy，默认 enemy

- status：状态变更表，引用本包 statuses.id

- memory：本场标记表，一次最多 8 个，整数 −1000 至 1000，0 清除

- resources：本包资源 ID 到变化量的表，正数增加、负数消耗、0 清空

- choices：战斗选项数组，2–4 项，不可嵌套

- auto：自动选项序号从 1 开始，0 随机，默认 1，仅配合 choices

## 战斗 choices

title、description、effect、art、frame

- title：必填文本 ≤16

- description：必填文本 ≤96

- art：文本 ≤70

- frame：jade、violet、azure、amber 之一，留空按位置分色

- effect：必填战斗结果表，不可再放 choices

## companions（最多 8 项）

id、name、description、portrait、assist、min_bond、every、power、heal、mana、armor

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

- id：必填标识，3–64 字符，小写字母开头，后续可用小写字母、数字、点、短横线和下划线

## effect.companion

id、action、bond、deploy

- action：meet、bond、recruit、dismiss、deploy、rest 之一

- bond：整数 -100–100，省略时 0

- deploy：布尔值，省略时 false

- id：必填标识，3–64 字符，小写字母开头，后续可用小写字母、数字、点、短横线和下划线

## duels（最多 4 项）

id、name、intro、power、skills、moves、tactics、portrait、faces_left、win、loss、win_next、loss_next、reinforcements、plan

- intro：文本 ≤240

- power：整数 0–8000，省略时 600

- win_next：文本 ≤64

- loss_next：文本 ≤64

- id：必填标识，3–64 字符，小写字母开头，后续可用小写字母、数字、点、短横线和下划线

- name：必填角色姓名，至少两个字，长度 ≤20

- skills：原版招式名称列表，与 moves 合计最多 4 项

- moves：本包招式 ID 列表，与 skills 合计最多 4 项

- tactics：本包计略 ID 列表，最多 4 项

- portrait：已登记的立绘文件名，≤64 字符

- faces_left：布尔值，仅在提供立绘时填写，图中人物朝左填 true

- plan：敌方出招函数，返回从 1 起的槽位，0 调息，nil 沿用原策略

- win：全队战胜后的周目效果表或函数

- loss：战败后的周目效果表或函数

- reinforcements：列表，最多 3 个本包其他对决 ID，不能再带援军

## modes（最多 4 项）

id、title、description、art_file、opening、finale、finale_turn、enemy_bonus、reward_bonus_percent、start

- title：必填文本 ≤20

- description：必填文本 ≤240

- art_file：文本 ≤64

- opening：文本 ≤240

- finale：文本 ≤64

- finale_turn：整数 13–120

- enemy_bonus：整数 0–12，省略时 0

- reward_bonus_percent：整数 0–100，省略时 0

- id：必填标识，3–64 字符，小写字母开头，后续可用小写字母、数字、点、短横线和下划线

- start：开局时结算的周目效果表

## tactics（最多 8 项）

id、name、description、art、quality、damage_bonus、guard、health_below、turn_heal、turn_mana、every、opening_cooldown、hooks

- name：必填文本 ≤20

- description：必填文本 ≤180

- art：文本 ≤70

- damage_bonus：整数 0–50，省略时 0

- guard：整数 0–30，省略时 0

- health_below：整数 1–100，省略时 100

- turn_heal：整数 0–10，省略时 0

- turn_mana：整数 0–15，省略时 0

- every：整数 1–20，仅配合 turn_heal 或 turn_mana

- opening_cooldown：整数 0–4，省略时 0

- id：必填标识，3–64 字符，小写字母开头，后续可用小写字母、数字、点、短横线和下划线

- quality：整数 0–4，默认 0，依次为普通、不寻常、稀有、史诗、传说

- hooks：战斗事件表，需实际装配且效果仍有效

## moves（最多 8 项）

id、name、description、art、power、mana、cooldown、quality、ready、uses、accurate、heal_on_hit、mana_on_hit、low_health_bonus、on_hit、hooks

- name：必填文本 ≤24

- description：必填文本 ≤240

- art：文本 ≤70

- power：整数 10–400，省略时 100

- mana：整数 0–800，省略时 75

- cooldown：整数 0–8，省略时 2

- ready：布尔值，省略时 false

- accurate：布尔值，省略时 false

- uses：整数 1–20，省略表示不限次数，不能填 0

- heal_on_hit：整数 0–30，省略时 0

- mana_on_hit：整数 0–30，省略时 0

- low_health_bonus：整数 0–100，省略时 0

- id：必填标识，3–64 字符，小写字母开头，后续可用小写字母、数字、点、短横线和下划线

- quality：整数 0–4，默认 0，依次为普通、不寻常、稀有、史诗、传说

- on_hit：状态变更表，引用本包 statuses.id

- hooks：仅可用 cast、hit、miss、critical、after_cast、kill

## trainings（最多 8 项）

id、name、description、art、sessions、energy_cost、experience、attribute、attribute_gain、skill、quality、type、reward

- attribute：文本 ≤24

- type：文本 ≤16

- name：必填文本 ≤24

- description：必填文本 ≤240

- art：文本 ≤70

- sessions：整数 1–5，省略时 3

- energy_cost：整数 1–50，省略时 25

- experience：整数 0–500，省略时 25

- attribute_gain：整数 0–5，省略时 1

- skill：文本 ≤60

- id：必填标识，3–64 字符，小写字母开头，后续可用小写字母、数字、点、短横线和下划线

- quality：整数 0–4，默认 0，依次为普通、不寻常、稀有、史诗、传说

- reward：周目效果表或返回该表的函数

## crafts（最多 6 项）

id、name、action、description、art、first_turn、energy_cost、experience、reward、mode、ingredients、requires、money_cost

- name：必填文本 ≤20

- action：必填文本 ≤20

- description：必填文本 ≤96

- art：文本 ≤70

- first_turn：整数 1–100000，省略时 7

- energy_cost：整数 1–50，省略时 20

- experience：整数 1–500，省略时 100

- mode：文本 ≤64

- money_cost：整数 0–10000，省略时 0

- id：必填标识，3–64 字符，小写字母开头，后续可用小写字母、数字、点、短横线和下划线

- reward：周目效果表或返回该表的函数

- requires：标记条件表，要求指定标记全部相等

- ingredients：材料数组，最多 4 种，见用料与交付

## 用料与交付

item、item_id、count

- item：文本 ≤60

- item_id：文本 ≤64

- count：整数 1–20，省略时 1

## items（最多 8 项）

id、name、description、art、quality、use、battle、material、shop_price、shop_first_turn、shop_mode、sell_price、shop_last_turn、shop_every、shop_requires、on_use

- shop_first_turn：整数 1–100000，省略时 1

- shop_price：整数 0–100000，省略时 0

- material：布尔值，省略时 false

- name：必填文本 ≤24

- description：必填文本 ≤240

- art：文本 ≤70

- shop_every：整数 1–100000，省略时 1

- shop_mode：文本 ≤64

- sell_price：整数 0–10000，省略时 0

- id：必填标识，3–64 字符，小写字母开头，后续可用小写字母、数字、点、短横线和下划线

- quality：整数 0–4，默认 0，依次为普通、不寻常、稀有、史诗、传说

- use：背包使用效果表，见 items.use

- battle：战斗回复表，至少一项非零，见 items.battle

- shop_last_turn：大于等于 shop_first_turn，不超过 100000

- shop_requires：上架所需标记表，需正数 shop_price

- on_use：使用后执行的周目效果表或函数，纯材料不可填

## items.use

energy、mood、trust、experience、money、message

- energy：整数 0–20，省略时 0

- mood：整数 0–20，省略时 0

- trust：整数 0–20，省略时 0

- experience：整数 0–500，省略时 0

- money：整数 0–1000，省略时 0

- message：文本 ≤180

## items.battle

health_percent、mana_percent

- health_percent：整数 0–100，省略时 0

- mana_percent：整数 0–100，省略时 0

## finales（最多 3 项）

stage、description、entrance、omen、mode、prelude、endings

- prelude：文本 ≤480

- stage：必填文本 ≤64

- description：文本 ≤240

- entrance：文本 ≤480

- omen：文本 ≤480

- mode：文本 ≤64

- endings：最多 4 个结局，按顺序匹配，无条件项放最后

## finales.endings

when、victory、epilogue

- victory：文本 ≤480

- epilogue：文本 ≤480

- when：函数，必须返回 true 或 false

## main.lua

hooks、encounters、heroes、difficulties、techniques、portraits、stage_opponents、modes、moves、trainings、crafts、items、finales、duels、tactics、quests、companions、statuses、battle_hooks、resources、animations、sects、settings

- hooks：周目回调 · 事件名到效果的映射表

- encounters：奇遇、剧情与选项 · 条目数组，最多 16 项

- heroes：新增可选侠客 · 条目数组，最多 6 项

- difficulties：新难度 · 条目数组，最多 8 项

- techniques：修改或替换原版招式 · 条目数组，最多 12 项

- portraits：原版角色换图 · 条目数组，最多 8 项

- stage_opponents：原版对决追加对手 · 条目数组，最多 8 项

- modes：新周目模式 · 条目数组，最多 4 项

- moves：自创招式 · 条目数组，最多 8 项

- trainings：修炼项目 · 条目数组，最多 8 项

- crafts：技艺与配方 · 条目数组，最多 6 项

- items：道具与商品 · 条目数组，最多 8 项

- finales：原版终局改写 · 条目数组，最多 3 项

- duels：独立对决 · 条目数组，最多 4 项

- tactics：计略 · 条目数组，最多 8 项

- quests：任务与目标页 · 条目数组，最多 12 项

- companions：同行伙伴 · 条目数组，最多 8 项

- statuses：战斗状态 · 条目数组，最多 8 项

- battle_hooks：全局战斗回调 · 事件名到效果的映射表

- resources：战斗资源 · 条目数组，最多 8 项

- animations：战斗图集 · 条目数组，最多 8 项

- sects：自建门派 · 条目数组，最多 4 项

- settings：脚本预设 · 条目数组，最多 8 项

## encounters（最多 16 项）

id、title、description、art、first_turn、last_turn、every、when、choices、trigger、once、mode、dialogue、chance、weight、cooldown、max_times、quality

- id：必填标识，3–64 字符，小写字母开头，后续可用小写字母、数字、点、短横线和下划线

- first_turn：整数 1–100000，省略时 1

- every：整数 1–100000，省略时 1

- trigger：random（默认）、scheduled、manual、linked 之一

- title：必填文本 ≤40

- art：文本 ≤70

- mode：文本 ≤64

- weight：整数 1–100，省略时 1

- chance：整数 1–100，省略时 100

- cooldown：整数 0–100000，省略时 0

- max_times：整数 1–100000，不需要时省略该字段

- when：函数，必须返回 true 或 false

- quality：整数 0–4，默认 0，依次为普通、不寻常、稀有、史诗、传说

- description：文本 ≤240 或返回文本的函数，自动事件必填

- last_turn：整数 first_turn 至 100000，省略时 100000

- choices：必填选项数组，1–4 项，至少一个无条件免费出口

- once：布尔值，manual 与不重复的 scheduled 默认一次。linked 不填。true 不可配 cooldown 或 max_times

- dialogue：最多 8 段对话，按数组顺序播放

## encounters.dialogue

speaker、text、portrait、hero

- hero：布尔值，省略时 false

- portrait：文本 ≤70

- speaker：文本 ≤24

- text：必填文本 ≤240，或返回文本的函数

## encounters.choices

title、description、art、effect、duel、deliver、when、locked、cost、next、quality、preview

- preview：仅固定的 effect 表可设 true，函数不支持预览

- duel：本包对决 ID，不能同写 effect、next、cost、deliver

- next：指向 trigger 为 linked 的剧情 ID，禁止循环

- title：必填文本 ≤28

- description：文本 ≤220 或返回文本的函数

- art：文本 ≤70

- locked：文本 ≤60

- effect：周目效果表或返回该表的函数

- when：函数，必须返回 true 或 false

- quality：整数 0–4，默认 0，依次为普通、不寻常、稀有、史诗、传说

- deliver：材料数组，最多 4 种，不可与 duel 同时填写

- cost：费用表，填写 money 或 energy，不可与 duel 同用

## choice.cost

money、energy

- money：整数 1–10000，不需要时省略该字段

- energy：整数 1–999，不需要时省略该字段

## heroes（最多 6 项）

id、name、template、attributes、portrait、faces_left、starting_skills、starting_moves、starting_tactics、mode、start

- template：必填文本 ≤40

- mode：文本 ≤64

- id：必填标识，3–64 字符，小写字母开头，后续可用小写字母、数字、点、短横线和下划线

- name：必填角色姓名，至少两个字，长度 ≤20

- portrait：已登记的立绘文件名，≤64 字符

- faces_left：布尔值，仅在提供立绘时填写，图中人物朝左填 true

- start：开局时结算的周目效果表

- attributes：六维调整表，见 hero.attributes

- starting_skills：原版招式名称列表，与 starting_moves 合计最多 4 招

- starting_moves：本包招式 ID 列表，与 starting_skills 合计最多 4 招

- starting_tactics：本包计略 ID 列表，最多 4 项

## difficulties（最多 8 项）

id、title、description、base_level、enemy_bonus、reward_bonus_percent

- title：必填文本 ≤26

- description：必填文本 ≤240

- base_level：整数 -1–2，省略时 0

- enemy_bonus：整数 0–12，省略时 0

- reward_bonus_percent：整数 0–100，省略时 0

- id：必填标识，3–64 字符，小写字母开头，后续可用小写字母、数字、点、短横线和下划线

## techniques（最多 12 项）

name、replace_with、damage_percent、mana_percent、cooldown_delta、replace_move、mode、requires

- name：必填文本 ≤60

- replace_with：文本 ≤60

- damage_percent：整数 -50–100，省略时 0

- mana_percent：整数 -50–100，省略时 0

- cooldown_delta：整数 -2–4，省略时 0

- replace_move：文本 ≤64

- mode：文本 ≤64

- requires：标记条件表，要求指定标记全部相等

## portraits（最多 8 项）

target、file、faces_left、mode

- target：必填文本 ≤64

- mode：文本 ≤64

- faces_left：布尔值，仅在提供立绘时填写，图中人物朝左填 true

- file：必填，已登记的立绘文件名，≤64 字符

## stage_opponents（最多 8 项）

id、stage、name、power、skills、moves、tactics、portrait、faces_left、mode、requires、plan

- stage：必填文本 ≤64

- power：整数 0–8000，省略时 600

- mode：文本 ≤64

- id：必填标识，3–64 字符，小写字母开头，后续可用小写字母、数字、点、短横线和下划线

- name：必填角色姓名，至少两个字，长度 ≤20

- skills：原版招式名称列表，与 moves 合计最多 4 项

- moves：本包招式 ID 列表，与 skills 合计最多 4 项

- tactics：本包计略 ID 列表，最多 4 项

- portrait：已登记的立绘文件名，≤64 字符

- faces_left：布尔值，仅在提供立绘时填写，图中人物朝左填 true

- requires：标记条件表，要求指定标记全部相等

- plan：敌方出招函数，返回从 1 起的槽位，0 调息，nil 沿用原策略

## 周目效果 effect

money、energy、mood、trust、skill、message、item、item_count、flags、move、training、item_id、skill_choices、move_choices、items、experience、attributes、tactic、skill_slots、extra_event、upgrade_events、story、quest、companion、sect

- item：文本 ≤60

- item_id：文本 ≤64

- item_count：整数 1–20，省略时 1

- money：整数 -10000–10000，省略时 0

- energy：整数 -20–20，省略时 0

- mood：整数 -20–20，省略时 0

- trust：整数 -20–20，省略时 0

- skill：文本 ≤60

- message：文本 ≤180

- move：文本 ≤64

- training：文本 ≤64

- experience：整数 0–500，省略时 0

- tactic：文本 ≤64

- skill_slots：整数 1–2，不需要时省略该字段

- extra_event：布尔值，省略时 false

- upgrade_events：布尔值，省略时 false

- story：文本 ≤64

- flags：本包剧情标记表，每次最多 8 项，整数 −1000 至 1000，0 清除

- skill_choices：原版武学名数组，选中加入修炼计划，与 move_choices 合计最多 4 项

- move_choices：本包招式 ID 数组，选中加入修炼计划，与 skill_choices 合计最多 4 项

- items：最多 4 种道具的数组，不可和 item、item_id 混用

- attributes：六维增量表，每项为整数 0–5

- quest：任务操作表，见 effect.quest

- companion：伙伴操作表，见 effect.companion

- sect：门派操作表，见 effect.sect

## quests（最多 12 项）

id、title、description、target、steps、deadline、duration、visit

- deadline：整数 1–100000，不需要时省略该字段

- duration：整数 1–100000，不需要时省略该字段

- title：必填文本 ≤16

- description：必填文本 ≤96

- id：必填标识，3–64 字符，小写字母开头，后续可用小写字母、数字、点、短横线和下划线

- target：整数 1–9999，有 steps 时必须等于步骤数，省略时按步骤数或 1

- steps：最多 12 步，每步最多 48 字

- visit：目标页前往按钮，见 quests.visit

## quests.visit

title、story、art、when、locked

- story：必填文本 ≤64

- title：必填文本 ≤6

- art：文本 ≤96

- when：函数，必须返回 true 或 false

- locked：设置 when 时必填，最多 32 字，无 when 时不可填

## effect.quest

id、action、amount

- action：start、advance、complete、fail 之一

- amount：整数 1–9999，省略时 1

- id：必填标识，3–64 字符，小写字母开头，后续可用小写字母、数字、点、短横线和下划线

## sects（最多 4 项）

id、name、description、art、group、scripted、ranks

- group：文本 ≤64

- name：必填文本 ≤12

- description：必填文本 ≤64

- art：文本 ≤96

- scripted：布尔值，省略时 false

- id：必填标识，3–64 字符，小写字母开头，后续可用小写字母、数字、点、短横线和下划线

- ranks：身份数组 2–8 项，首项只写 name

## sects.ranks

name、reputation、level、requires、hint、reward

- name：必填文本 ≤10

- reputation：整数 0–100000，省略时 0

- level：整数 0–1000，省略时 0

- requires：标记条件表，要求指定标记全部相等

- reward：周目效果表或返回该表的函数

- hint：设置 requires 时提供提示，最多 40 字

## sects.ranks 首个身份

name

- name：必填文本 ≤10

## effect.sect

id、action、reputation

- action：join、leave、contribute、promote 之一

- reputation：整数 -10000–10000，省略时 0

- id：必填标识，3–64 字符，小写字母开头，后续可用小写字母、数字、点、短横线和下划线

## settings（最多 8 项）

id、name、description、choices、default

- name：必填文本 ≤12

- description：必填文本 ≤48

- id：必填标识，3–64 字符，小写字母开头，后续可用小写字母、数字、点、短横线和下划线

- choices：2–8 个不同的选项，各最多 10 字

- default：从 1 开始的选项序号，默认 1

## hooks

journey_start、round_start、action_finished、battle_started、battle_finished、reward_claimed、training_session、training_finished、item_used、item_bought、item_sold、craft_finished、encounter_finished、promoted、companion_assisted

- journey_start：周目效果表，或接收 c 并返回周目效果表或 nil 的函数

- round_start：周目效果表，或接收 c 并返回周目效果表或 nil 的函数

- action_finished：周目效果表，或接收 c 并返回周目效果表或 nil 的函数

- battle_started：周目效果表，或接收 c 并返回周目效果表或 nil 的函数

- battle_finished：周目效果表，或接收 c 并返回周目效果表或 nil 的函数

- reward_claimed：周目效果表，或接收 c 并返回周目效果表或 nil 的函数

- training_session：周目效果表，或接收 c 并返回周目效果表或 nil 的函数

- training_finished：周目效果表，或接收 c 并返回周目效果表或 nil 的函数

- item_used：周目效果表，或接收 c 并返回周目效果表或 nil 的函数

- item_bought：周目效果表，或接收 c 并返回周目效果表或 nil 的函数

- item_sold：周目效果表，或接收 c 并返回周目效果表或 nil 的函数

- craft_finished：周目效果表，或接收 c 并返回周目效果表或 nil 的函数

- encounter_finished：周目效果表，或接收 c 并返回周目效果表或 nil 的函数

- promoted：周目效果表，或接收 c 并返回周目效果表或 nil 的函数

- companion_assisted：周目效果表，或接收 c 并返回周目效果表或 nil 的函数

## battle_hooks

start、turn_start、turn_end、enemy_turn_start、enemy_turn_end、hit、hurt、dodge、miss、cast、enemy_cast、reinforcement、critical、kill、status_gain、enemy_status_gain、wish_resolved、curse_resolved、after_cast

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

## hero.attributes

strength、physique、speed、comprehension、concentrate、charm

- strength：侠客模板增减值 −5 至 5，周目奖励中只可增加 0 至 5

- physique：侠客模板增减值 −5 至 5，周目奖励中只可增加 0 至 5

- speed：侠客模板增减值 −5 至 5，周目奖励中只可增加 0 至 5

- comprehension：侠客模板增减值 −5 至 5，周目奖励中只可增加 0 至 5

- concentrate：侠客模板增减值 −5 至 5，周目奖励中只可增加 0 至 5

- charm：侠客模板增减值 −5 至 5，周目奖励中只可增加 0 至 5

# 基础接口与周目回调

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

# 模式、道具与周目内容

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

# 剧情、成长与连战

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

# 任务和同行伙伴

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

# 独立门派与传承

# 独立门派与传承

照江门演示了一条完整路线。在通常模式第四至六月遇到「江边灯火」时拜师。下月打开「目标」翻到照江门，申请成为内门弟子。再过一月，到旧渡口取谱，回到门派页申请执剑人，领取照江一剑。拒绝拜师后该周目不会再次招募。

模组门派与原版宗门可以共存。原版师门、传武堂、原版晋升通知继续读取原版身份。自建门派的身份、声望和传承由各模组分别保存。另一个模组也可以使用同一段门派 ID。

## 定义门派

```lua
return {
    sects = {
        {
            id = "cloud", name = "云山派", art = "湖边",
            description = "每月上山送信，积攒声望后可申请入内门。",
            ranks = {
                { name = "信使" },
                { name = "内门", reputation = 20, reward = { money = 50 } }
            }
        }
    },
    hooks = {
        journey_start = { sect = { id = "cloud", action = "join" } },
        round_start = function(c)
            local s = c.sects.cloud
            if s and s.member and s.rank == 1 then
                return { sect = { id = "cloud", action = "contribute", reputation = 10 } }
            end
        end
    }
}
```

每个模组最多定义四个门派。每个门派需提供唯一的 `id` 和 `name`，名称不超过 12 字，`description` 不超过 64 字。`art` 可用内置事件图片名或清单中登记的 `asset:文件名.png`。未填时使用默认图。

每派按 `ranks` 顺序设置 2 至 8 个不同的身份。入门身份只写 `name`，每个身份名最多 10 字。之后每一阶可添加以下条件和奖励。

| 字段 | 用途 |
| --- | --- |
| `reputation` | 门派声望门槛，0 至 100000，不低于前一阶。晋升不扣声望 |
| `level` | 主角当前等级门槛，0 至 1000 |
| `requires`、`hint` | 所有本包标记都要等于要求的数值。未设置的标记按 0 处理。配置条件时须填写 40 字以内的提示，写清玩家要做的事 |
| `reward` | 普通效果表或返回效果的函数。回调读到晋升前的状态，`c.action` 是门派 ID。可以发招式、物品、任务或设置标记，不能再执行门派操作 |

## 入门、积累声望与晋升

| 效果 | 行为 |
| --- | --- |
| `sect = { id = "cloud", action = "join" }` | 首次加入后出现在目标页。已在门内时不要重复加入 |
| `sect = { id = "cloud", action = "contribute", reputation = 10 }` | 增减声望，单次 -10000 至 10000，不能为 0。总量限定在 0 至 100000 |
| `sect = { id = "cloud", action = "promote" }` | 满足所有条件后升一阶。该效果表只能写 `sect`，其他奖励放到对应阶的 `reward` 中 |
| `sect = { id = "cloud", action = "leave" }` | 离开后保留身份和声望，重新加入从原进度继续 |

默认可在目标页直接申请晋升。若剧情需要安排比武考核，在门派上写 `scripted = true`，在获胜回调里先判断 `c.sects.cloud.can_promote` 再发晋升效果。该模式在目标页仅显示要求。除加入外的操作都要求角色已在门内。对无效状态执行操作会报告脚本错误。

多个门派填写相同的非空 `group` 时，加入其中一个会自动离开本模组同组的其他门派。组名沿用模组 ID 格式。没有组名的门派可同时加入。一份存档最多记录 128 个自建门派，离开记录也计算在内。更新脚本时保留原门派 ID 和身份顺序，新增身份放在末尾。

## 查询进度

`c.sects.cloud` 在首次加入前为 `nil`。离开后记录仍在，需检查 `member`。

| 字段 | 说明 |
| --- | --- |
| `member`、`joined` | 是否在门内、首次加入的累计月份 |
| `rank`、`identity` | 从 1 起算的身份序号、当前身份名称 |
| `reputation`、`next_rank` | 当前声望、下一阶要求的声望。最高阶的门槛返回 0 |
| `promoted` | 最近晋升月份，尚未晋升时为 0 |
| `can_promote` | 在门内、有下一阶且所有条件满足。仅剧情晋升的门派也可用这个值判断 |

# 战斗状态与敌人策略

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

# 战斗选卡、祈愿与特效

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

# 脚本设置与默认值

当前简化面板没有设置切换按钮。可用默认值，需玩家自行控制时改用剧情选项或交付不同预设。

## 作者示例

```lua
return {
    settings = {
        {
            id = "gift", name = "起步盘缠",
            description = "仅在新开局时发放，读档不会补领。",
            choices = { "白手起家", "二十铜钱", "五十铜钱" },
            default = 2
        }
    },
    hooks = {
        journey_start = function(c)
            local money = { 0, 20, 50 }
            return { money = money[c.settings.gift] }
        end
    }
}
```

每个模组可提供最多 8 项设置。每项包含下列字段。

| 字段 | 约定 |
| --- | --- |
| `id` | 本包内唯一，遵守模组 ID 的格式 |
| `name` | 不重复的设置标题，最多 12 字 |
| `description` | 最多 48 字，建议说明何时生效、影响什么 |
| `choices` | 2 至 8 个不同的选项名称，每个最多 10 字 |
| `default` | 从 1 开始的选项序号，省略时用第一项 |

回调内从 `c.settings` 读取本包选择的序号。例如选择「五十铜钱」时，`c.settings.gift` 等于 3。每个模组只能读取自己的设置。回调可以用它改变任务分支、战斗策略和奖励。写入这张 Lua 表不会替玩家保存选项。

# 可直接改写的整包脚本

每个示例都是独立的 main.lua。使用 asset:、图集或音效时必须同时拿到对应 ZIP 的素材和清单。没有素材就去除可选引用，必填项改用已知内置资源。

## HerbalEscort · 护送药童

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

## SpiritPill · 灵芝丸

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

## NorthernPass · 北境来客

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

## CloudSword · 破云剑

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

## StormSeal · 雷印引仙

```json

{
  "apiVersion": 1,
  "id": "example.storm-seal",
  "title": "雷印引仙",
  "version": "1.0.1",
  "author": "小小侠客模拟器2",
  "description": "通常模式上阵混混拳法，进战换为引雷指。击中三次可选祈愿、催咒或追击。第四月在惊雷台试招。",
  "assets": [
    "seal.png",
    "chime.wav"
  ]
}

```

```lua

return {
    resources = {
        { id = "charge", name = "雷印", max = 2, art = "提升",
          description = "引雷指命中积累一印。持有两印时，再次命中可消耗两印选择招式。" }
    },
    animations = {
        { id = "seal", file = "seal.png", columns = 6, rows = 5, frames = 27, fps = 30, size = 78 }
    },
    statuses = {
        { id = "spark", name = "残电", description = "可用落雷引爆。", duration = 4, max_stacks = 3, art = "下降" }
    },
    moves = {
        {
            id = "finger", name = "引雷指", art = "夺魂针", power = 45, mana = 10,
            description = "必中。附加残电，积累雷印。满印时命中触发三选一。",
            ready = true, accurate = true, cooldown = 0, on_hit = { id = "spark" },
            hooks = {
                hit = function(c)
                    local b = c.battle
                    if b.shadow or b.enemy_health <= 0 then return nil end
                    if b.resources.charge < 2 then
                        return { resources = { charge = 1 }, curse = "bojia", sound = "chime.wav" }
                    end
                    return {
                        resources = { charge = -2 }, auto = 2, prompt = "雷印已满 · 选一式",
                        choices = {
                            { title = "请仙", art = "prayer", frame = "jade",
                              description = "愿力 +1\n向一位先贤祈愿",
                              effect = { wish = "choose" } },
                            { title = "落雷", art = "thunder", frame = "violet",
                              description = "每种咒触发 1 层\n引爆残电\n每层追加 30% 威力",
                              effect = { trigger_curses = true, burst = "spark", burst_damage = 30 } },
                            { title = "追电", art = "pursuit", frame = "azure",
                              description = "以 60% 威力追击\n再随机使出 1 招\n上阵的伤害招式",
                              effect = { attack = 60, cast = "random" } }
                        }
                    }
                end
            }
        }
    },
    techniques = { { name = "混混拳法", mode = "normal", replace_move = "finger" } },
    tactics = {
        { id = "echo", name = "雷应", art = "提升", description = "每次祈愿后获得一枚雷印，暴击时恢复 5% 内力。",
          hooks = { wish_resolved = { resources = { charge = 1 } }, critical = { mana = 5 } } }
    },
    hooks = { journey_start = { tactic = "echo" } },
    encounters = {
        { id = "test", title = "惊雷台", mode = "normal", trigger = "scheduled",
          first_turn = 4, last_turn = 8, once = false, art = "对决",
          description = "上阵混混拳法，入场后改用引雷指。对手前几回合只守不攻。",
          choices = { { title = "试招", duel = "master" }, { title = "离开" } } }
    },
    duels = {
        { id = "master", name = "听雷客", power = 500, skills = { "基础剑法" },
          plan = function(c)
              if c.battle.turn <= 4 then return 0 end
              return nil
          end,
          win = { money = 20 }, loss = { message = "你记住了雷声的节奏。" } }
    }
}

```

# 原版引用速查

原版可选侠客模板：沈砚秋、苏清漪、白洛尘、姜书兰、柳如烟

原版终局：FinalBossEvent、FinalBossEvent2、FinalBossEvent3

## 可发放的原版招式名称

八卦掌、八荒震岳、八极崩、拔剑术、霸拳裂甲、百草回春、百川归海、百毒吞元、百花缭乱剑、百花乱拳、搬血咒、抱朴守中、抱元、暴怒、暴雨梨花式、杯中日月、背水、崩山式、碧磷蚀心剑、不动如山、藏锋、藏锋敛锐、藏剑式、察机、察机而动、沉钩断浪、沉渊钓月、趁势、趁虚而入、乘虚蹈隙、持盾猛击、赤砂掌、冲霄、冲虚剑法、除瘴术、穿花绕树、穿心剑、穿云碎月式、春风化雨、催发、催咒术、摧城破甲、摧城破甲式、摧岩劲、摧阵破军、错经改穴、大鹏展翅、大音希声、单刀直入、当头棒喝、电光石火、调和阴阳、叠浪掌、洞若观火、毒爆术、毒种、断霰、断玉分金、断岳、锻骨拳、夺魂针、夺命剑、夺命连环、夺髓济生、夺元补髓、夺元借命、夺元吸炁、峨眉剑法、翻云覆雨、翻云掌、返阳、防护、访仙、飞花穿柳式、飞花剑、飞燕还巢、飞燕剑法、飞燕探云、分波断浪、分光、分光化影、分光掠影、焚脉掌、风蚀、封元印、疯狗剑、凤舞九天、伏龙劲、伏脉藏机、拂袖、拂云手、浮光掠影、符剑术、釜底抽薪、腐骨劲、腐脉蚀心、腐生术、腐蚀、负岳式、刚力拳、刚柔并济、攻守合一、孤注一掷、固本培元、固甲凝罡、固元掌、观守兼备、观微、观微知著、观星、贯甲通神、归藏、归元纳炁、归元守一、归元真息、寒髓指、后发、厚积薄发、候仙铃、胡笳十八拍、化功蚀骨、化功掌、化骨掌、化劲纳元、化血锥、回春、回春化雨、回春术【初】、回春术【高】、回春术【极】、回春术【中】、回风拂柳、回风斩月、回光返照、回身斩、回元固本、混混飞踢、混混拳法、混元一气、混元掌、火凤还巢、惑心爪、机变无穷、基础剑法、激发潜能、极略、极限武装、急突、疾风骤雨、疾雷破山式、嫁祸术、坚守、剑心、截峰、截脉手、解毒、借力打力、借命咒、借水行舟、金城汤池、金刚剑法、金甲镇岳、金身百炼、金丝缚虎、金针渡气、金针渡气【初】、金针渡气【高】、金针渡气【极】、金针渡气【中】、金钟罩、紧急防护、紧急治疗【初】、紧急治疗【高】、紧急治疗【极】、紧急治疗【中】、惊风轮、惊鸿、惊雀式、惊神曲、镜湖倒月、九狱崩山、聚气成刃、聚元破、决心、绝意、开碑式、开碑碎石、开山裂石、开山掌、开天门、开阳、看破、空蝉、空谷幽兰、空山传响、叩天关、枯荣咒、狂风乱剑、狂怒一击、狂焰崩天、溃脉针、兰桂齐芳、离情借乱、力贯千钧、戾杀、敛芒、燎原、裂帛分金、裂风掌、裂骨拳、裂甲拳、裂石崩云、裂石掌、裂心匕、灵光一现、灵猴探爪、灵蛇剑法、灵蛇拳法、灵犀一指、流风回雪、流光、流云剑法、戮魂咒、乱星破、掠影、落日弩、梅花三弄、猛进、绵掌、妙语连珠、明心见性、鸣霄、谋断、谋而后动、逆脉封经、拈花一笑、怒火狂击、怒涛式、怒袭、怒血狂涛、排云掌、飘渺步、平沙落雁、泼风、破而后立、破釜沉舟、破甲式、破坚削韧、破军、破空锥、破脉掌、破脉针、破气散元、破元劲、破阵子、七步断魂式、七步斩魂、七弦乱情、七星借命、奇门遁甲、奇正相生、气贯长虹、千机百变、千机匣、千叶手、乾坤挪移、乾坤一掌、潜龙出渊、强势碾压、强袭、强效加固、抢攻、琴心剑胆、青莲剑诀、轻身术、倾海、倾祸覆厄、清商引、燃薪、燃血掌、人剑合一、锐意、润脉生息、三才剑、三花聚顶、三灾九难、散气诀、杀猪刀法、闪击、舍气守身、舍身猛击、舍身一击、摄魂引、神机百变、神仙一指、生生不息、狮子吼、十方俱灭、石肌术、蚀髓返阳、蚀心腐骨、蚀心掌、蚀心咒、蚀元摧脉、噬功大法、守护、顺水推舟、瞬身斩、死战不退、松涛引、苏秦背剑、溯光、碎骨劲、碎甲锤、索命式、锁骨一击、锁心锢神、踏波掠影、踏剑凌波、踏浪掌、踏云步、踏云诀、太极劲、太极拳、太素神剑、太素神针、太虚引脉、探云手、韬光蓄势、韬光养晦、天地同寿、天罡斗气、天罡破、天籁、天魔乱舞、天外飞仙、添香、挑弦式、铁壁、铁拳、铁索翻云、铁索横江、铁御、铁障崩山、通明、投石问路、万毒蚀心、万毒瘴、万法归宗、万剑归宗、忘仙一剑 、望气诀、问心、无常印、五毒掌、五行拳、五音俱乱、先声夺人、献生咒、袖里乾坤、袖刃穿心、虚实相生、虚舟、续脉通络、蓄而后发、蓄力【初】、蓄力【高】、蓄力【极】、蓄力【中】、玄罡护体、玄罡诀、玄甲淬锋、玄铁千钧剑、玄阴掌、悬壶截脉、血绫绞喉、血湮、血阳手、血战八荒、迅光突、迅剑式、阎王帖、雁回、阳关三叠、养息、养息还生、药王心经、一唱三叹、一念千秋、一闪、一阳来复、一指金刚法、移花接木、移花手、移星换斗、以静制动、以逸待劳、以战养战、意贯周身、意通百脉、阴蚕蚀骨、引毒术、引弩、引气法【初】、引气法【高】、引气法【极】、引气法【中】、引仙铃、饮海吞山、鹰爪手、盈虚化势、影遁、硬化【初】、硬化【高】、硬化【极】、硬化【中】、幽兰泣露、幽兰引、游龙掌、御气法、御势随形、御守式、月映万川、云龙三现、运巧化劲、凿山裂海、摘星手、沾衣、长门怨、鸩舞、镇关、镇气诀、镇岳式、震天掌、震岳崩山、直切、至柔化刚、种因布果、众妙归一、重剑无锋、诸业奉还、逐风步、追风掌、追风逐电、追魂锁命、追云逐月、诅咒缠身

## 可进入背包的原版道具名称

八珍丸、白玉膏、百草护心饮、百草药酒、百花琼脂饮、碧海珍珠草、碧灵丹、冰花藤、补气丹、禅心玉、陈年女儿红、赤金矿石、赤血藤、赤阳宝珠、赤阳草、赤阳果、穿心镖、翠竹炖排骨、大补丸、大还丹、大力丸、定心莲、断魂镖、飞刀、飞蝗石、飞燕草、翡翠龙凤饺、风雷果、凤鸣珠、凤尾翎、感灵符、固元丹、贯力符、归灵丹、归元丹、龟鹤延寿丹、鬼门钉、桂花酿、桂花千层酥、寒露果、寒铁石、红烧肘子、猴儿酒、虎胆、虎骨丹、琥珀酱肘子、花雕醉鸡、化元饼、幻彩符、黄金酥、回春散、回气散、活络丸、活血丹、济生丸、江湖手札、椒麻鸡、鲛人泪、解毒丹、金疮药、金锭、金刚符、金光菊、金甲符、金剑符、金雷珠、金票、金钱镖、金丝玉露花、金纹鲈鱼、精工铸造法【初】、精工铸造法【高】、精工铸造法【极】、精工铸造法【中】、精铜矿石、九花露、九天兵策残章、九转还魂丹、九转灵丹、聚灵符、聚灵糕、聚气丹、矿工手记【初】、矿工手记【高】、矿工手记【极】、矿工手记【中】、来历不明的丹药、蓝鳞鱼、梨花针、莲子羹、流星砂、流星子、琉璃蜜枣、柳叶镖、柳叶飞花、龙凤糕、龙骨髓、龙虎金丹、龙虎髓、龙须面、龙血草、漫天花雨、梅花针、迷神绡、明目丸、明心经、宁心定神丹、凝气散、凝霜藤、糯米酒、破障丹、菩提子、麒麟血、千年蟠桃、千年血参、青鸾羽、青阳草、清心玉、人参、散灵符、丧魂帖、山椒鱼、烧刀子、蛇胆、神行符、生肌散、生肌续骨丹、蚀骨砂、嗜血珠、双生丸、双心莲、水剑符、水月荷、瞬行符、四海美食经【初】、四海美食经【高】、四海美食经【极】、四海美食经【中】、酥皮鸡、碎星镖、替身偶、天地灵髓、天机残卷、天王护心丹、铁矿石、铁莲子、铁皮草、通脉丸、透骨钉、万花蜜汤圆、万年寒玉、无影针、武道注解【初】、武道注解【高】、武道注解【极】、武道注解【神】、武道注解【中】、武圣遗书、悟道石、洗髓丹、逍遥丸、小还丹、熊胆、续命膏、玄黄紫晶、玄天露、玄武胆、玄银矿石、雪莲子、血参、血莲子、焰火辣子鸡、焰炙凤翅、养元丸、夜灵芝、医林拾遗【初】、医林拾遗【高】、医林拾遗【极】、医林拾遗【中】、易筋丹、阴阳丹、阴阳双果、银票、引气符、幽冥黑铁、玉龙雪莲、玉露琼浆、玉露香饼、玉髓石、玉髓芝、玉真散、陨星铁、造化丹、珍珠丸子、镇魂符、止血散、朱果、竹叶青、驻颜花、驻颜回春丹、壮骨丹、追魂砂、紫参散、宗师手记

## 可追加对手的原版对决 stage

第一年二月教学 · 练习人偶 → PracticeDummyEvent

第一年三月教学 · 同门新生 → SameSchoolFreshmanEvent

终局 · 星尽无晓 · 楼玄生 → FinalBossEvent

终局 · 倒坠天心 · 宗微 → FinalBossEvent2

终局 · 青月放影 · 温夜白 → FinalBossEvent3

第2年1月 · 以武会友 · 白鹤学徒 → PhaseStory_03_01

第2年2月 · 以武会友 · 青阳弟子 → PhaseStory_03_02

第2年7月 · 以武会友 · 短打鲁成 → PhaseStory_03_14

第2年10月 · 以武会友 · 余三春 → PhaseStory_03_19

第2年12月 · 以武会友 · 陆怀山 → PhaseStory_03_Boss

第2年1月 · 丐帮内斗 · 南舵丐徒 → PhaseStory_04_01

第2年2月 · 丐帮内斗 · 巡街棍客 → PhaseStory_04_04

第2年3月 · 丐帮内斗 · 南舵执事 → PhaseStory_04_05

第2年5月 · 丐帮内斗 · 过江棒客 → PhaseStory_04_09

第2年8月 · 丐帮内斗 · 守祠长老 → PhaseStory_04_16

第2年12月 · 丐帮内斗 · 裴守义 → PhaseStory_04_Boss

第2年2月 · 金刚寺失经 · 驿路匪首 → PhaseStory_12_03

第2年4月 · 金刚寺失经 · 卖经客 → PhaseStory_12_07

第2年6月 · 金刚寺失经 · 魔门严迟 → PhaseStory_12_11

第2年9月 · 金刚寺失经 · 护经剑客 → PhaseStory_12_17

第2年12月 · 金刚寺失经 · 江定波 → PhaseStory_12_Boss

第3年2月 · 苗疆蛊乱 · 青巾蛊卒 → PhaseStory_01_03

第3年4月 · 苗疆蛊乱 · 朱绳蛊卫 → PhaseStory_01_07

第3年5月 · 苗疆蛊乱 · 石药婆 → PhaseStory_01_09

第3年6月 · 苗疆蛊乱 · 铁臂蛊人 → PhaseStory_01_12

第3年9月 · 苗疆蛊乱 · 枯藤蛊偶 → PhaseStory_01_17

第3年10月 · 苗疆蛊乱 · 黑壳蛊将 → PhaseStory_01_19

第3年12月 · 苗疆蛊乱 · 乌长生 → PhaseStory_01_Boss

第3年1月 · 渡口供仙 · 拘丁差 → PhaseStory_11_01

第3年2月 · 渡口供仙 · 矿魈 → PhaseStory_11_03

第3年3月 · 渡口供仙 · 假帖刀手 → PhaseStory_11_04

第3年4月 · 渡口供仙 · 翻舟水贼 → PhaseStory_11_05

第3年12月 · 渡口供仙 · 霍从安 → PhaseStory_11_Boss

第3年2月 · 夺忆忘忧 · 掠人牙子 → PhaseStory_14_04

第3年4月 · 夺忆忘忧 · 忘亲武师 → PhaseStory_14_07

第3年7月 · 夺忆忘忧 · 夺忆庙徒 → PhaseStory_14_13

第3年9月 · 夺忆忘忧 · 谷长青 → PhaseStory_14_17

第3年12月 · 夺忆忘忧 · 闻故生 → PhaseStory_14_Boss

第4年1月 · 邪经试药 · 提箱药徒 → PhaseStory_06_01

第4年2月 · 邪经试药 · 夜诊邪医 → PhaseStory_06_02

第4年3月 · 邪经试药 · 药徒容七 → PhaseStory_06_05

第4年4月 · 邪经试药 · 血衣狂徒 → PhaseStory_06_07

第4年5月 · 邪经试药 · 药徒白苓 → PhaseStory_06_08

第4年12月 · 邪经试药 · 谷长生 → PhaseStory_06_Boss

第4年1月 · 栖梧寺借相入画 · 无颜画傀 → PhaseStory_10_02

第4年4月 · 栖梧寺借相入画 · 纸袍鬼 → PhaseStory_10_07

第4年5月 · 栖梧寺借相入画 · 黑签僧 → PhaseStory_10_08

第4年6月 · 栖梧寺借相入画 · 镜中魇 → PhaseStory_10_09

第4年6月 · 栖梧寺借相入画 · 描相僧 → PhaseStory_10_11

第4年9月 · 栖梧寺借相入画 · 千面罗汉 → PhaseStory_10_16

第4年9月 · 栖梧寺借相入画 · 背画金刚 → PhaseStory_10_17

第4年12月 · 栖梧寺借相入画 · 空相 → PhaseStory_10_Boss

第4年1月 · 西岭异仙 · 白首锄鬼 → PhaseStory_17_01

第4年2月 · 西岭异仙 · 护祠村丁 → PhaseStory_17_02

第4年2月 · 西岭异仙 · 黑杖祠祝 → PhaseStory_17_03

第4年4月 · 西岭异仙 · 白头刀客 → PhaseStory_17_07

第4年7月 · 西岭异仙 · 田中谷傀 → PhaseStory_17_13

第4年9月 · 西岭异仙 · 诱祭使 → PhaseStory_17_18

第4年12月 · 西岭异仙 · 祁长青 → PhaseStory_17_Boss

第4年2月 · 晏无恕遗卷 · 劫卷刀客 → PhaseStory_19_03

第4年4月 · 晏无恕遗卷 · 掳书匪 → PhaseStory_19_07

第4年6月 · 晏无恕遗卷 · 臧凌 → PhaseStory_19_11

第4年7月 · 晏无恕遗卷 · 夺卷执事 → PhaseStory_19_13

第4年12月 · 晏无恕遗卷 · 顾承书 → PhaseStory_19_Boss

第5年1月 · 贼王出世 · 吊丧刀客 → PhaseStory_05_01

第5年3月 · 贼王出世 · 红布马贼 → PhaseStory_05_05

第5年4月 · 贼王出世 · 抢粮饿卒 → PhaseStory_05_06

第5年8月 · 贼王出世 · 守隘刀客 → PhaseStory_05_16

第5年10月 · 贼王出世 · 贼王亲随 → PhaseStory_05_19

第5年12月 · 贼王出世 · 申万魁 → PhaseStory_05_Boss

第5年1月 · 千机阁空殿朝拜 · 弃案木傀 → PhaseStory_15_01

第5年2月 · 千机阁空殿朝拜 · 纵火童偶 → PhaseStory_15_02

第5年2月 · 千机阁空殿朝拜 · 负货木傀 → PhaseStory_15_03

第5年4月 · 千机阁空殿朝拜 · 失心机师 → PhaseStory_15_07

第5年6月 · 千机阁空殿朝拜 · 百手工傀 → PhaseStory_15_11

第5年7月 · 千机阁空殿朝拜 · 守阶铁傀 → PhaseStory_15_14

第5年9月 · 千机阁空殿朝拜 · 奉龛铁卫 → PhaseStory_15_17

第5年12月 · 千机阁空殿朝拜 · 镇阙 → PhaseStory_15_Boss

第5年1月 · 怪蕈失驭 · 弃篓行尸 → PhaseStory_16_02

第5年3月 · 怪蕈失驭 · 敲锣尸 → PhaseStory_16_05

第5年6月 · 怪蕈失驭 · 假郎中 → PhaseStory_16_11

第5年7月 · 怪蕈失驭 · 背蕈尸 → PhaseStory_16_14

第5年10月 · 怪蕈失驭 · 引尸贼 → PhaseStory_16_19

第5年12月 · 怪蕈失驭 · 山腹尸君 → PhaseStory_16_Boss

第5年2月 · 黑雨索人 · 灰背狼怪 → PhaseStory_18_03

第5年3月 · 黑雨索人 · 白耳豺客 → PhaseStory_18_06

第5年4月 · 黑雨索人 · 旧裙山狐 → PhaseStory_18_07

第5年5月 · 黑雨索人 · 石嘴罴怪 → PhaseStory_18_10

第5年5月 · 黑雨索人 · 灰狼粮使 → PhaseStory_18_09

第5年7月 · 黑雨索人 · 披衣老豺 → PhaseStory_18_13

第5年7月 · 黑雨索人 · 黑豺头领 → PhaseStory_18_14

第5年9月 · 黑雨索人 · 人面狼将 → PhaseStory_18_17

第5年12月 · 黑雨索人 · 黑山君 → PhaseStory_18_Boss

第6年1月 · 承霄观请仙 · 持幡观徒 → PhaseStory_07_01

第6年2月 · 承霄观请仙 · 坛下泥鬼 → PhaseStory_07_03

第6年4月 · 承霄观请仙 · 赤枪执事 → PhaseStory_07_07

第6年5月 · 承霄观请仙 · 监刑长老 → PhaseStory_07_10

第6年8月 · 承霄观请仙 · 血衣疯道 → PhaseStory_07_16

第6年12月 · 承霄观请仙 · 沈无咎 → PhaseStory_07_Boss

第6年1月 · 红月入梦 · 迷灯客 → PhaseStory_13_01

第6年2月 · 红月入梦 · 梦游弟子 → PhaseStory_13_03

第6年12月 · 红月入梦 · 谢枕山 → PhaseStory_13_Boss

第6年2月 · 魔门残部合流 · 征饷刀客 → PhaseStory_20_03

第6年2月 · 魔门残部合流 · 叛徒阮直 → PhaseStory_20_04

第6年4月 · 魔门残部合流 · 内应黎矶 → PhaseStory_20_08

第6年7月 · 魔门残部合流 · 押徒使 → PhaseStory_20_13

第6年9月 · 魔门残部合流 · 黑旗寨主 → PhaseStory_20_17

第6年12月 · 魔门残部合流 · 韩造 → PhaseStory_20_Boss

第6年1月 · 太幽宫 · 掘坟力士 → PhaseStory_21_01

第6年2月 · 太幽宫 · 秉灯刑使 → PhaseStory_21_03

第6年2月 · 太幽宫 · 掘坟客 → PhaseStory_21_02

第6年4月 · 太幽宫 · 描骨道人 → PhaseStory_21_07

第6年7月 · 太幽宫 · 换骨武者 → PhaseStory_21_13

第6年10月 · 太幽宫 · 太幽剑使 → PhaseStory_21_19

第6年12月 · 太幽宫 · 执像使 → PhaseStory_21_Boss

第7年2月 · 伏渊魔剑 · 青衫剑侍 → PhaseStory_02_03

第7年3月 · 伏渊魔剑 · 守关剑客 → PhaseStory_02_05

第7年6月 · 伏渊魔剑 · 封祠长老 → PhaseStory_02_11

第7年10月 · 伏渊魔剑 · 断潮剑卫 → PhaseStory_02_19

第7年11月 · 伏渊魔剑 · 顾寒铮 → PhaseStory_02_Boss

第7年1月 · 北朔入关 · 朔军探卒 → PhaseStory_08_01

第7年4月 · 北朔入关 · 收编武师 → PhaseStory_08_08

第7年5月 · 北朔入关 · 朔庭刀尉 → PhaseStory_08_10

第7年8月 · 北朔入关 · 乌披铁骑 → PhaseStory_08_16

第7年10月 · 北朔入关 · 北朔前军统领 → PhaseStory_08_19_Vanguard

第7年11月 · 北朔入关 · 赫连朔 → PhaseStory_08_Boss

第7年1月 · 宫中求丹 · 掳徒校尉 → PhaseStory_09_01

第7年2月 · 宫中求丹 · 京畿武卒 → PhaseStory_09_03

第7年5月 · 宫中求丹 · 试丹御医 → PhaseStory_09_09

第7年8月 · 宫中求丹 · 丹狱戟卫 → PhaseStory_09_15

第7年11月 · 宫中求丹 · 裴延年 → PhaseStory_09_Boss

# 交付前再核对

以玩家的需求为准，示例只作语法参考。逐条列出需求和实际触发方式，特别检查未接任务、拒绝、过期、重复、旧存档等路径。返回可直接保存的完整文件与游戏内测试步骤。
