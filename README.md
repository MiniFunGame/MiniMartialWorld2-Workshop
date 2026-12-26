# 小小侠客模拟器2 · 创意工坊指南

![江湖行旅](media/bridge.webp)

想把自己的武学、剧情或玩法放进游戏？从一个小想法开始，先在新局里看到它生效。

## 从第一个模组开始

先下载下表中的示例，试着改一招武学或一段剧情。需要 AI 辅助时，可以参考下面的步骤。

1. 下载 [MODDING.md 完整开发文档](MODDING.md) 或一份专题文档作为附件。
2. 把下方的请求复制过去，换成你喜欢的名字和数值。
3. 收到作品后按下方步骤安装。没有附件时，把两段代码分别保存为 UTF-8 文件，文件名使用 manifest.json 和 main.lua。

> 按附件为《小小侠客模拟器2》制作一个新的纯文字模组。通常模式第四月遇到船夫，选择学逆潮掌或拿 30 铜钱。掌法威力 155%，命中恢复气血上限的 10%，不限次数。给我含单个作品文件夹的 ZIP，或分别给出清单和脚本的完整内容，再告诉我怎样测试两个选项。

| 想做的玩法 | 专题文档 | 可安装示例 |
| --- | --- | --- |
| 做一招武功，附带计略 | [武学与计略](briefs/moves.md) | [借桨](downloads/FirstOar.zip) · [青叶问道](downloads/GreenLeaf.zip) |
| 多次命中后选卡 | [战斗与选卡](briefs/battle.md) | [破云剑](downloads/CloudSword.zip) · [雷印引仙](downloads/StormSeal.zip) |
| 任务、委托、同行 | [任务与伙伴](briefs/journey.md) | [护送药童](downloads/HerbalEscort.zip) · [灯市巡夜](downloads/NightWatch.zip) |
| 拜师与晋升 | [独立门派](briefs/sect.md) | [照江门](downloads/InkSect.zip) |
| 开商店、做配方 | [道具与制作](briefs/shop.md) | [灵芝丸](downloads/SpiritPill.zip) |
| 做一整个周目 | [模式与结局](briefs/mode.md) | [北境来客](downloads/NorthernPass.zip) · [末班渡船](downloads/LastFerry.zip) |
| 新侠客与立绘 | [侠客与对手](briefs/hero.md) | [练武场改造](downloads/TrainingGround.zip) · [渡口来客](downloads/DockGuard.zip) |

已有作品可用 [精简约定](AI_GUIDE.md) 配合现有文件。查阅 [字段和对决标识](data/api.json) 或 [原版招式与道具](data/names.json) 时请保留原始大小写。

## 安装单个作品

在 Windows 上先启动一次游戏，再把这一行粘贴进文件资源管理器地址栏。缺少最后一级时，在上一级新建 LuaMods。

    %USERPROFILE%\AppData\LocalLow\Mini Martial World\小小侠客模拟器2\LuaMods

解压一个作品 ZIP。例如安装借桨，最终应当能直接打开这两个文件。

    LuaMods/FirstOar/manifest.json
    LuaMods/FirstOar/main.lua

打开主菜单「模组」，选中「借桨 · 起步篇」，点击「未启用」状态章。看到「已启用」后回首页，新开通常模式。第四月选择「以掌作桨」，在装配页查找回舟掌。请按其他作品各自的说明测试。

遇到「需处理」，先看右栏第一条报错。排除多套一层文件夹、错误的 .txt 扩展名和重复 ID。修改后刷新并重新启用，备份原存档，再开新局验证。分享时只打包作品目录，保留你有权分发的内容。

## 阅读整个网站

如果你正在看 GitHub 仓库首页，可用仓库主页中的网站链接访问图文版。也可以选择 Code → Download ZIP，完整解压后打开 index.html。整站包含所有教程、示例和检索数据，离线可用。带 index.html 的网站压缩包不能作为单个游戏模组安装。

本指南沿用 apiVersion 1。战斗扩展等功能需要游戏构建本身支持。网站不连接你的游戏或 AI 账号，不会自动安装或上传作品。
