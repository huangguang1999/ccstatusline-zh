# ccstatusline-zh

**🎨 Claude Code CLI 高度可定制状态栏格式化工具 — 中文汉化版**

_在终端中显示模型信息、Git 分支、Token 用量及其他实时指标_

> 本项目是 [ccstatusline](https://github.com/sirmalloc/ccstatusline) 的**中文汉化 Fork**，当前中文包版本为 **2.2.39**，同步至上游 **v2.2.34 / main@0c94df7**（2026-12-30 核对，新增提示缓存未命中、周额度耗尽计时和今日超额用量组件，支持细线进度条、Zed 链接及 256 色网格选色，移除终端宽度菜单）。用户界面保持中文，组件标识符、配置字段和纯值输出与上游兼容。
>
> 本次同步的完整上游提交：[`0c94df755665ed7794f082863821fd5f428cdf60`](https://github.com/sirmalloc/ccstatusline/commit/0c94df755665ed7794f082863821fd5f428cdf60)。后续同步以此提交为基线，中文包与上游版本号独立递增。

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](https://github.com/huangguang1999/ccstatusline-zh/blob/main/LICENSE)
[![Node.js Version](https://img.shields.io/node/v/ccstatusline.svg)](https://nodejs.org)

![Demo](https://raw.githubusercontent.com/huangguang1999/ccstatusline-zh/main/screenshots/demo.gif)

## 📚 目录

- [关于本项目](#-关于本项目)
- [功能特性](#-功能特性)
- [快速开始](#-快速开始)
- [Windows 支持](#-windows-支持)
- [使用方法](#-使用方法)
- [可用组件](#-可用组件)
- [配置界面（TUI）](#-配置界面tui)
- [API 文档](#-api-文档)
- [开发指南](#️-开发指南)
- [致谢](#-致谢)
- [许可证](#-许可证)

---

## 🌏 关于本项目

**ccstatusline-zh** 是 [ccstatusline](https://github.com/sirmalloc/ccstatusline) 的中文汉化版本。

ccstatusline 是一个优秀的 Claude Code CLI 状态栏格式化工具，支持 80+ 种可定制组件、Powerline 主题、交互式 TUI 配置界面等丰富功能。本项目在其基础上，将所有用户可见的英文文本直接替换为中文，包括：

- **103 个组件**的名称、描述、分类标签（含 v2.2.13 新增的 Voice Status / 周 Sonnet 用量 / 周 Opus 用量，v2.2.17 新增的超额用量占比 / 超额用量剩余，v2.2.20 新增的 Remote Control Status，v2.2.22 新增的缓存命中率 / 缓存读取 / 缓存写入 / 超额已用，v2.2.24 新增的缓存计时器 / Git CI 状态 / 沙箱状态，v2.2.26 新增的周 Fable 用量）
- **TUI 配置界面**的全部菜单项、帮助文本、提示信息、对话框
- **布局组件**（分隔符、弹性分隔符）的名称和描述
- **极简模式 / Minimalist Mode**、**模糊搜索组件选择器**、**Powerline 主题色延续**（v2.2.8）
- **上下文窗口**、**Git 文件状态系列**（已暂存 / 未暂存 / 未跟踪 / 干净）、**短条形百分比模式**、**GitLab 支持**、**Reset Timer 时区/IANA 选择**、**TUI 环绕导航**、**`refreshInterval` 配置**（v2.2.10）
- **Jujutsu VCS 系列**（书签 / 工作区 / 根目录 / 变更 / 增删 / 描述 / 修订）、**CompactionCounter 压缩计数**、**用量时间游标**、**Reset Timer 绝对时间戳**、**Powerline 端帽数量解锁**、**思考力度组件 xhigh 等级**（v2.2.12）
- **Voice Status 语音状态组件**、**周 Sonnet / 周 Opus 用量组件**、**Timer 短进度条**、**Hook 输出静默**（v2.2.13）
- **版本固定全局安装**（Pinned global install）、**管理安装 / 检查更新菜单**、**npm 仓库更新检测**、**固定安装版本不一致防错屏幕**（v2.2.14–v2.2.16）
- **超额用量占比 / 超额用量剩余组件**（按量付费月度超额额度，支持禁用时隐藏）、**用量 API 空值桶兼容**、**Git 命令旧版本兼容与 `--no-optional-locks` 锁规避**（v2.2.17–v2.2.18）
- **Git 子进程输出持久化缓存**（可配置 TTL，按 `.git/HEAD` / `.git/index` mtime 失效）、**`CCSTATUSLINE_WIDTH` 终端宽度覆盖**、**固定全局安装设为默认安装项**、**Windows 隐藏辅助进程窗口**（v2.2.19）
- **Remote Control Status 远程控制状态组件**、**渐变色前景色支持**、**周重置计时器星期显示模式**、**Windows npm shim 执行修复**、**超额用量单位换算修正**、**Input/Output Token 组件优先使用累计转录指标**、**UsageFetch 缓存隔离改进**（v2.2.20）
- **缓存命中率 / 缓存读取 / 缓存写入**（Cache Hit Rate / Cache Read / Cache Write）、**超额已用组件**（Extra Usage Used）、**压缩计数改用 compact_boundary 标记精准检测**（不再依赖上下文百分比推断）、**弹性分隔符 Powerline 路径修复**、**可覆盖字符字形（Glyph override）**、**每组件暗淡样式**（整体暗淡 / 括号暗淡）、**invalid settings.json 非破坏性恢复与警告**（v2.2.21–v2.2.22）
- **缓存计时器 / Git CI 状态 / 沙箱状态组件**、**单侧默认内边距**、**选择性 Powerline 对齐**、**Git 分支与根目录宽度限制**、**当前目录字符**、**可配置上下文窗口兜底值**、**可组合压缩指标**、**`--version` 参数**、**用量缓存与加载态修复**、**异步 Git PR/CI 检查刷新**（v2.2.23–v2.2.25）
- **周 Fable 用量组件**、**迁移账号的 `limits[]` 用量 API 兼容**、**压缩后上下文长度修正**、**隐藏组件分隔符保留**、**配置导入/导出及差异预览**（v2.2.26–v2.2.27）
- **Claude 服务状态及 48 小时故障历史**、**统一隐藏条件与旧配置自动迁移**、**按组件和数值类型设置显示精度**、**大转录文件流式读取与单次扫描**、**Git 冲突为零时的显示选项**、**用量锁与 Git 临时文件恢复修复**（上游 v2.2.28–v2.2.29）
- **自定义命令可选输出缓存与超时控制**、**终端宽度探测优化及失败结果缓存**、**更多 Git / Jujutsu 组件符号定制**、**重置计时器无数据时隐藏**、**macOS 按配置目录选取用量凭据**、**访问令牌刷新时保留用量缓存**、**模型周额度为零时正确显示**、**新配置默认使用完整终端宽度**、**Git 命令 5 秒超时**、**配置界面按需加载**（上游 v2.2.30 + main@35440e4）
- **可编辑组件文字前缀**、**Git Fork 自定义字符**、**自定义命令按显示宽度截断**、**主目录缩写边界修复**、**共享组件逻辑和搜索编辑器重构**（上游 main@3b60234）
- **会话费用速率 / 超额每日预算组件**、**按 `e` 编辑文字前缀**、**导入新增 Shell 命令时预览并确认**、**私有配置权限保留与损坏配置安装保护**、**Git 与终端输出安全加固**、**代理排除及请求总超时**、**缓存计时与中文宽度截断修复**（上游 v2.2.31–v2.2.32）
- **消费限额用量 / 消费限额金额组件**、**Claude 服务状态链接**、**8 位 ANSI 颜色与安全终端序列兼容**、**编辑器实时预览与光标闪烁**、**Vitest 5 与依赖更新**（上游 main@bed8501）
- **快速模式 / 超额用量限额 / 时段用量预测 / 时段额度耗尽计时组件**、**组件选择实时预览**、**当前目录链接与 Git 名称缩写**、**Powerline 保留手动分隔符**、**多配置用量缓存隔离**、**Token 去重与上下文计算修正**、**缓存真实到期时间与自动会话标题**（上游 main@30fcda3）
- **提示缓存未命中系列、周额度耗尽计时、周 Fable 额度耗尽计时、今日超额用量组件**、**细线进度条**、**Zed 链接模式**、**思考力度括号与分级颜色**、**256 色网格选色**、**移除终端宽度菜单并兼容旧配置**（上游 v2.2.34 / main@0c94df7）
- **非 Git 目录下沿用 Git 分支 / 工作树的自定义符号**、**补齐颜色名、Powerline 主题说明、地区与时区选项、安装与卸载确认、字体安装及配置错误提示的中文化**（中文包 2.2.39）
- **确认对话框** "是 / 否"
- **分类筛选** "全部" 等界面元素

内部标识符（如 settings.json 中的 widget type ID `"model"`、`"git-branch"` 等）保持英文不变，确保与上游版本的配置文件完全兼容。

### 与上游的差异

| 项目       | ccstatusline | ccstatusline-zh           |
| ---------- | ------------ | ------------------------- |
| 界面语言   | 英文         | 中文                      |
| 配置兼容性 | —            | ✅ 共用相同 settings.json |
| 功能差异   | —            | 功能一致；2.2.37 额外修复了用量时段回退扫描：不再跟随会话目录中的符号链接，扫描进度逐文件缓存并分次续扫，不再阻塞状态栏 |
| 同步版本   | 最新         | v2.2.34 / [main@0c94df7](https://github.com/sirmalloc/ccstatusline/commit/0c94df755665ed7794f082863821fd5f428cdf60)（中文包 2.2.39） |

---

## ✨ 功能特性

- **103 种可定制组件** — 模型、Git（含 PR / CI / 冲突 / 暂存 / Origin / Upstream / 工作树等细分组件）、Token、上下文、会话、费用、速度等
- **交互式 TUI 配置** — 按 `ccstatusline-zh setup` 启动可视化配置界面
- **Powerline 风格** — 内置多款 Powerline 主题，支持自定义分隔符，支持主题色跨行延续
- **极简模式** — 一键让所有组件切换到"无标签"模式，状态栏更精简
- **模糊搜索组件** — 添加组件时支持子串 / 首字母 / 模糊匹配，带实时高亮
- **Claude 账户邮箱** — 状态栏显示当前登录的 Claude 账户邮箱
- **多行布局** — 支持多行状态栏配置
- **实时预览** — 配置时即时预览效果
- **自定义颜色** — 每个组件支持独立的前景色和背景色设置
- **自定义命令 & 文本 & 符号** — 可嵌入自定义 Shell 命令输出、静态文本或单字符符号/Emoji
- **可点击链接** — 支持 OSC8 终端超链接（Git 分支、Git PR、仓库根目录等可配置）
- **跨平台** — 支持 macOS、Linux、Windows

---

## 🚀 快速开始

### 安装

通过 npm 全局安装：

```bash
npm install -g ccstatusline-zh
```

或者使用 Bun：

```bash
bun install -g ccstatusline-zh
```

> 💡 提示：v2.2.14 起 ccstatusline 增加了「固定版本全局安装」选项，TUI 中选择 **固定全局安装** 即可锁定当前版本，避免 `@latest` 跟随上游。详见 TUI 安装流程。

固定全局安装可省去每次状态栏重绘时的包解析。上游在 Windows 的测量显示，`bunx ...@latest` 每次都会重新解析版本标签，耗时高于固定版本；如果重绘延迟明显，优先使用固定全局安装。

### 配置 Claude Code

在 Claude Code 设置中添加状态栏配置。编辑 `~/.claude/settings.json`：

> 若技能组件始终显示无数据，请确认包装脚本名称包含 `ccstatusline`，并通过 `ccstatusline-zh "$@"` 传递参数；保存配置时会提示未能安装的 Hook（事件触发命令）。

> 如果状态栏只在某个目录为空，请检查 Claude Code 是否已信任该工作区。上游说明和排查方法见 [目录信任问题](docs/USAGE.md#status-line-empty-in-one-folder-but-fine-elsewhere)。

```json
{
  "statusLine": {
    "type": "command",
    "command": "ccstatusline-zh",
    "padding": 0,
    "refreshInterval": 10
  }
}
```

如果使用 `npx` 或 `bunx` 运行，可以使用以下命令：

```json
{
  "statusLine": {
    "type": "command",
    "command": "npx -y ccstatusline-zh@latest",
    "padding": 0
  }
}
```

> `refreshInterval` 仅在 Claude Code ≥ 2.1.97 时生效，TUI 中可设置为 `1-60` 秒，留空则不写入该字段。
>
> 其他支持的 `command` 取值：
> - `bunx -y ccstatusline-zh@latest`
> - `ccstatusline-zh`（用于自管理 / 全局安装）
>
> 如需固定版本，可在 TUI 安装时选择「固定全局安装」，TUI 会全局安装当前版本并将 `command` 写为 `ccstatusline-zh`。

### 启动配置界面

```bash
ccstatusline-zh setup
```

这将打开交互式 TUI 配置界面，你可以：

- 添加、删除、重新排列组件
- 设置颜色和样式
- 选择 Powerline 主题
- 实时预览状态栏效果

---

## 🪟 Windows 支持

ccstatusline-zh 完整支持 Windows 系统。安装方式相同：

```bash
npm install -g ccstatusline-zh
```

Windows 下 Claude Code 的配置路径为 `%USERPROFILE%\.claude\settings.json`。

---

## 📖 使用方法

### 基本用法

安装并配置 statusLine 后，ccstatusline-zh 会在每次 Claude Code 更新状态时自动运行。状态数据通过 stdin 以 JSON 格式传入。

### 隐藏条件与数值格式

在组件编辑器中按 `h` 打开该组件支持的隐藏条件，使用空格切换并按 Enter 保存。例如，无 Git 仓库、无用量数据、数值为零时可以隐藏组件；已有隐藏选项会自动迁移。装饰文本和符号还可跟随合并目标隐藏。

数值组件按 `.` 循环切换固定小数、紧凑和整数格式；全局覆盖菜单按 `n`，可分别设置令牌、速度、占比、内存和费用。全局设置优先于组件设置，`settings.json` 中还可通过 `decimals` 指定 0–6 位小数。

Claude 服务状态组件按 `h` 切换故障历史，按 `l` 可将组件链接到 status.claude.com。中文状态用于界面显示，纯值模式保留 `ok`、`minor` 等上游状态值，兼容脚本读取。

### 手动测试

```bash
cat scripts/payload.example.json | ccstatusline-zh
```

### 自定义配置文件路径

```bash
ccstatusline-zh --config /path/to/custom-settings.json
```

### 命令行参数

| 参数              | 说明                    |
| ----------------- | ----------------------- |
| `setup`           | 启动交互式 TUI 配置界面 |
| `--config <path>` | 指定自定义配置文件路径  |
| `--version`       | 显示版本号              |

---

## 🧩 可用组件

### 核心

| 组件     | 说明                                                  |
| -------- | ----------------------------------------------------- |
| 模型     | 显示当前 Claude 模型名称                              |
| 风格     | 显示当前输出风格                                      |
| 版本     | 显示 ccstatusline-zh 版本号                           |
| 思考力度 | 显示当前思考力度等级                                  |
| Vim 模式 | 显示当前 Vim 模式                                     |
| 语音状态 | 显示 Claude Code 语音输入是否启用（4 种格式 + Nerd 字体） |
| 快速模式 | 显示 Claude Code 快速模式是否启用，可在关闭时隐藏 |
| 沙箱状态 | 显示 Claude Code Bash 沙箱模式是否启用                |
| Claude 服务状态 | 显示官方服务状态，可附带最近 48 小时的彩色故障历史条 |

### Git

| 组件                    | 说明                                           |
| ----------------------- | ---------------------------------------------- |
| Git 分支                | 显示当前 Git 分支名，支持 GitHub 链接          |
| Git PR                  | 显示当前分支的 PR 信息（链接、状态、标题）     |
| Git CI 状态             | 显示当前分支 PR 的 GitHub CI 检查状态          |
| Git 变更                | 显示未提交的文件变更统计                       |
| Git 新增                | 显示未提交的新增行数                           |
| Git 删除                | 显示未提交的删除行数                           |
| Git 状态                | 汇总状态指示：+暂存 / *未暂存 / ?未跟踪 / !冲突 |
| Git 已暂存              | 存在已暂存变更时显示 +                         |
| Git 未暂存              | 存在未暂存变更时显示 *                         |
| Git 未跟踪              | 存在未跟踪文件时显示 ?                         |
| Git 冲突                | 显示合并冲突数量；为零时可隐藏或显示自定义干净标记 |
| Git 超前/滞后           | 显示相对 upstream 的提交领先/落后数            |
| Git SHA                 | 显示简短提交哈希                               |
| Git Origin 所有者/仓库  | 显示 origin 远程的 owner / repo                |
| Git Upstream 所有者/仓库 | 显示 upstream 远程的 owner / repo             |
| Git 是否 Fork           | 当仓库是 upstream 的 fork 时显示标识           |
| Git 根目录              | 显示 Git 仓库根目录名                          |
| Git 工作树              | 显示 Git 工作树信息                            |
| Git 工作树模式/名称/分支 | 工作树模式指示与详细信息                      |

### Token

| 组件       | 说明                |
| ---------- | ------------------- |
| 输入 Token | 显示输入 Token 数量 |
| 输出 Token | 显示输出 Token 数量 |
| 缓存 Token | 显示缓存 Token 数量 |
| 总 Token   | 显示 Token 合计     |

### 提示缓存

| 组件 | 说明 |
| --- | --- |
| 缓存过期重建量 | 缓存过期时下次请求需重建的 Token 数 |
| 缓存未命中 Token | 本会话未命中后重新缓存的 Token 数 |
| 缓存未命中次数 | 未命中次数及请求总数 |
| 最近缓存未命中 | 最近未命中的时间和可能原因 |

### Token 速度

| 组件     | 说明                        |
| -------- | --------------------------- |
| 输入速度 | 显示输入 Token 速度 (tok/s) |
| 输出速度 | 显示输出 Token 速度 (tok/s) |
| 总速度   | 显示总 Token 速度 (tok/s)   |

### 上下文

| 组件             | 说明                       |
| ---------------- | -------------------------- |
| 上下文长度       | 显示当前上下文 Token 数    |
| 上下文 %         | 显示上下文使用百分比       |
| 上下文 %（可用） | 显示可用上下文百分比       |
| 上下文进度条     | 以进度条形式显示上下文用量 |

### 会话

| 组件           | 说明                          |
| -------------- | ----------------------------- |
| 会话时钟       | 显示当前会话持续时间          |
| 会话费用       | 显示当前会话预估费用          |
| 会话费用速率   | 按实际 API 工作时长或完整会话时长计算每小时费用，所选时长满一分钟后显示 |
| 会话名称       | 显示 Claude Code 会话名称     |
| 会话用量       | 显示会话 API 用量             |
| 周用量         | 显示本周 API 用量             |
| 周 Sonnet 用量 | 显示本周 Sonnet 模型 API 用量 |
| 周 Opus 用量   | 显示本周 Opus 模型 API 用量   |
| 周额度耗尽计时 | 按本周平均速度预测周额度耗尽的剩余时间 |
| 周 Fable 额度耗尽计时 | 预测 Fable 周额度耗尽的剩余时间 |
| 今日超额用量 | 显示自 UTC 00:00 起的超额消费，包含其他设备 |
| 周 Fable 用量  | 显示本周 Fable 模型 API 用量  |
| 超额用量占比   | 显示超额用量（按量付费）占比       |
| 超额用量剩余   | 显示每月超额用量额度的剩余金额 |
| 超额用量限额 | 显示每月超额用量限额，未设置时显示无限额 |
| 超额每日预算   | 将月度剩余额度分摊到剩余 UTC 天数，可排除后续周末，当天始终计入 |
| 消费限额用量   | 显示 Claude 应用网关消费限额的已用百分比             |
| 消费限额金额   | 显示已消费金额与消费限额（美元）                     |
| 时段计时器     | 显示当前 5 小时时段已用时间   |
| 时段重置计时   | 显示时段重置窗口剩余时间      |
| 时段用量预测 | 根据近期速度预测 5 小时时段重置时的用量 |
| 时段额度耗尽计时 | 预计在重置前耗尽时，显示剩余可用时间 |
| 周重置计时     | 显示周重置剩余时间            |
| Claude 会话 ID | 显示当前 Claude 会话 ID       |
| Claude 账户邮箱 | 显示当前登录的 Claude 账户邮箱 |
| 技能           | 显示 Claude Code 技能调用信息 |
| 缓存计时器     | 显示提示词缓存 TTL 的剩余时间  |

### 环境

| 组件     | 说明                 |
| -------- | -------------------- |
| 当前目录 | 显示当前工作目录，可链接到文件管理器、VS Code 或 Cursor     |
| 终端宽度 | 显示终端列数         |
| 内存用量 | 显示系统内存使用情况 |

### 自定义

| 组件       | 说明                      |
| ---------- | ------------------------- |
| 自定义文本 | 显示用户自定义文本        |
| 自定义命令 | 执行 Shell 命令并显示输出 |
| 自定义符号 | 显示自定义单字符符号或 Emoji |
| 链接       | 显示可点击的终端超链接    |

### 布局

| 组件       | 说明                         |
| ---------- | ---------------------------- |
| 分隔符     | 组件之间的固定分隔符         |
| 弹性分隔符 | 自动填充剩余空间的弹性分隔符 |

---

## 🖥️ 配置界面（TUI）

运行 `ccstatusline-zh setup` 打开交互式配置界面。

### 主菜单功能

- **编辑状态栏** — 添加、删除、移动、配置组件
- **Powerline 设置** — 选择主题和自定义分隔符
- **全局样式覆盖** — 设置全局颜色、样式及默认内边距方向
- **终端选项** — 配置终端宽度和颜色级别
- **配置状态行** — 配置 Claude Code 状态行刷新间隔（Claude Code ≥ 2.1.97），以及 Git、自定义命令和终端宽度的缓存时长
- **导出配置** — 将当前配置保存为 JSON 文件，用于备份或分享
- **导入配置** — 从 JSON 文件加载配置并预览替换或合并后的差异；新增 Shell 命令会完整展示并要求确认，默认选择取消
- **安装到 Claude Code** — 选择自动更新 / 固定全局安装两种方式
- **管理安装** — 已固定安装时可检查 npm 更新、运行全局更新命令、卸载
- **检查更新** — 查询 npm 仓库最新版本并对比当前版本

### 快捷键

| 按键    | 功能      |
| ------- | --------- |
| `↑` `↓` | 导航      |
| `Enter` | 选择/确认 |
| `a`     | 添加组件  |
| `d`     | 删除组件  |
| `e`     | 编辑文字前缀或自定义内容 |
| `w`     | 组件选项  |
| `/`     | 搜索      |
| `q`     | 退出      |

组件选择器在移动高亮时实时预览，按 ESC 取消不会改动配置。Git 分支和工作树名称可按 `f` 使用 fish 风格缩写；当前目录按 `l` 切换链接。多字符槽编辑器按 `Shift+Tab` 切换全部清空或默认值。

会话用量可在达到 100% 时隐藏，时段重置计时可在未达 100% 时隐藏，二者配合可自动切换。用量预测需要足够的近期数据，无法预测时隐藏。启用 Powerline 只隐藏手动分隔符，关闭后恢复显示。

重置计时器可按 `h` 设置无数据时隐藏；日期模式下按 `f` 切换 12/24 小时格式，周重置计时器在时间模式下按 `o` 切换仅显示小时。

支持文字前缀的组件可按 `e` 修改数值前的文字。输入会原样保存，需要自行填写冒号和末尾空格；留空可隐藏前缀，按 `Tab` 恢复默认前缀。同一组件在不同显示模式下共用自定义前缀，纯值模式下不显示前缀，也不提供 `e` 快捷键。

自定义命令缓存默认关闭，可设置为 0–60 秒；终端宽度探测失败结果默认缓存 5 秒，可设置为 0–300 秒，填 0 关闭缓存。已检测到的宽度会在下次渲染时重新检测。新配置默认使用完整终端宽度，已有 `flexMode` 设置保持不变。

---

## 📡 API 文档

详细的 API 文档和 JSON Payload 格式说明请参考上游项目：

👉 [ccstatusline API Documentation](https://github.com/sirmalloc/ccstatusline#-api-documentation)

---

## 🛠️ 开发指南

### 环境要求

- [Bun](https://bun.sh/) >= 1.0
- Node.js >= 14.0.0

### 本地开发

```bash
# 克隆仓库
git clone https://github.com/huangguang1999/ccstatusline-zh.git
cd ccstatusline-zh

# 安装依赖
bun install

# 运行示例
bun run example

# 启动 TUI
bun run start setup

# 构建
bun run build

# 代码检查
bun run lint
```

### 项目结构

```
src/
├── ccstatusline.ts          # 入口文件
├── widgets/                 # 组件目录（103 个组件）
│   ├── Model.ts
│   ├── GitBranch.ts
│   ├── TokensInput.ts
│   ├── shared/              # 共享工具函数
│   └── ...
├── tui/                     # TUI 配置界面
│   ├── App.tsx
│   └── components/          # 界面组件
├── utils/                   # 工具函数
└── types/                   # 类型定义
```

---

## 🙏 致谢

- [ccstatusline](https://github.com/sirmalloc/ccstatusline) — 原始项目，由 [sirmalloc](https://github.com/sirmalloc) 开发维护
- [Claude Code](https://docs.anthropic.com/en/docs/claude-code) — Anthropic 的 CLI 编码助手
- [Ink](https://github.com/vadimdemedes/ink) — React 终端渲染框架

---

## 📄 许可证

本项目遵循 [MIT 许可证](LICENSE)，与上游项目保持一致。

---

<div align="center">

**如果这个汉化版对你有帮助，欢迎 ⭐ Star！**

[上游项目](https://github.com/sirmalloc/ccstatusline) · [问题反馈](https://github.com/huangguang1999/ccstatusline-zh/issues)

</div>
