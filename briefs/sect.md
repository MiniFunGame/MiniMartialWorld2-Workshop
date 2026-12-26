# 专题 · 门派、晋升与传承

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

### sects（最多 4 项）

- id：必填标识，3–64 字符，小写字母开头，后续可用小写字母、数字、点、短横线和下划线
- name：必填文本 ≤12
- description：必填文本 ≤64
- art：文本 ≤96
- group：文本 ≤64
- scripted：布尔值，省略时 false
- ranks：身份数组 2–8 项，首项只写 name

### sects.ranks

- name：必填文本 ≤10
- reputation：整数 0–100000，省略时 0
- level：整数 0–1000，省略时 0
- requires：标记条件表，要求指定标记全部相等
- hint：设置 requires 时提供提示，最多 40 字
- reward：周目效果表或返回该表的函数

### effect.sect

- id：必填标识，3–64 字符，小写字母开头，后续可用小写字母、数字、点、短横线和下划线
- action：join、leave、contribute、promote 之一
- reputation：整数 -10000–10000，省略时 0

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

## 可改写的完整底稿

示例清单和脚本必须配套。带 assets 的包请向玩家索取原始 ZIP，纯文本作品应清除所有外部资源引用。任务演示可把 asset:watch.png 换为内置图名“湖边”。

### manifest.json

```json
{
  "apiVersion": 1,
  "id": "example.ink-sect",
  "title": "照江门",
  "author": "小小侠客模拟器示例",
  "version": "1.0.0",
  "description": "通常模式第四月起在江边拜师，巡堤积累声望。在目标页申请晋升，寻回旧剑谱后学会照江一剑。"
}
```

### main.lua

```lua
local function disciple(c)
    local s = c.sects.ink
    return s ~= nil and s.member and s.rank < 3
end

return {
    sects = {
        {
            id = "ink", name = "照江门", art = "湖边",
            description = "一柄剑，一盏灯。每月守堤积二十声望。内门弟子可去旧渡口寻谱。",
            ranks = {
                { name = "守灯人" },
                { name = "内门弟子", reputation = 20,
                  reward = function(c)
                      return { money = c.sects.ink.reputation, message = "掌门交给你一把铜钥匙，可开旧渡口的木匣。" }
                  end },
                { name = "执剑人", reputation = 40, requires = { scroll = 1 }, hint = "在旧渡口寻回剑谱",
                  reward = { move = "river", message = "你点起长明灯，将照江一剑练到天明。" } }
            }
        }
    },
    moves = {
        { id = "river", name = "照江一剑", art = "基础剑法", description = "剑光映江，必中一击。",
          accurate = true, ready = true, mana = 35, power = 140, cooldown = 2 }
    },
    encounters = {
        {
            id = "lantern", title = "江边灯火", art = "湖边", trigger = "scheduled", mode = "normal",
            first_turn = 4, last_turn = 6, description = "守堤老人请你接下手里的灯。江水未退，灯火不可灭。",
            choices = {
                { title = "拜入照江门", description = "每月巡堤，在目标页查看晋升条件。", effect = { sect = { id = "ink", action = "join" } } },
                { title = "婉言谢绝", art = "返回" }
            }
        },
        {
            id = "sword", title = "旧渡口", art = "湖边", trigger = "scheduled", mode = "normal", once = false,
            when = function(c) return disciple(c) and c.sects.ink.rank == 2 and c.turn > c.sects.ink.promoted and c.flags.scroll ~= 1 end,
            description = "枯水时节，岸边的石缝里露出一只木匣。",
            choices = {
                { title = "用铜匙开匣", effect = { flags = { scroll = 1 }, message = "取回旧剑谱。去目标页向掌门复命。" } },
                { title = "稍后再来", art = "返回" }
            }
        }
    },
    hooks = {
        round_start = function(c)
            if disciple(c) then
                return { sect = { id = "ink", action = "contribute", reputation = 20 } }
            end
        end
    }
}
```

交付前核对玩家需求、完整文件和相反分支的测试方法。只实现这次指定的玩法。
