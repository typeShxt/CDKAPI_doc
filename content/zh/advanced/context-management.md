---
title: "Codex 上下文管理"
seoTitle: "Codex 上下文管理：开启方法与配置说明 | CDKAPI"
summary: "Codex 的实验性上下文管理怎么开：配置写在哪一行、文件放在什么位置、它想解决什么问题，以及官方把这个实验标记为暂不可用之后该怎么判断。"
keywords: "codex 上下文管理，codex context management，codex 配置"
icon: brands/codex-color.svg
sort: 0
---

# Codex 上下文管理：开启方法与使用说明

::: info
### 官方当前状态 {.ignore-header}

2026-11-10 复核：OpenAI 的[配置参考](https://learn.chatgpt.com/docs/config-file/config-reference)仍然列出 `features.context_management.experimental_mode`，但描述已改为「实验性上下文管理设置，该功能目前不可用」，原先介绍这项实验的模型指南章节也已下线。下面的写法仍然有效，但写上之后大概率不会生效。
:::

打开 Codex 的 `config.toml`，在文件顶部、所有 `[配置段]` 之前加上这一行：

```
features.context_management.experimental_mode = true
```

保存后重启 Codex，**新建一个任务**。如果已有这项配置，直接改成 `true`，不要重复添加。

## 配置文件在哪

默认路径是：

- macOS / Linux：`~/.codex/config.toml`
- Windows：`%USERPROFILE%\.codex\config.toml`

IDE 扩展里也可以点击齿轮，选择 **Codex Settings → Open config.toml**。找不到文件可以手动创建，注意别存成 `config.toml.txt`；用过自定义配置目录的话，以客户端实际读取的位置为准。[配置文档](https://learn.chatgpt.com/docs/config-file/config-basic)

如果文件里已经有 `[features.context_management]`，就改这一段：

```toml
[features.context_management]
experimental_mode = true
```

两种写法选一种。别把开头那行完整配置直接贴到其他配置段末尾，否则会被当成那个段里的设置。

## 它想解决什么

长任务里，Codex 通常需要压缩对话历史，把前面的内容概括成摘要。这个实验改用笔记和历史检索：跨上下文窗口保留要点，需要时再查同一任务里的早期消息和工具结果。[配置参考](https://learn.chatgpt.com/docs/config-file/config-reference)

经常让 Codex 连续处理较长任务、回头查之前的决定，可以关注这个功能。只是问几个问题或改几行代码，没必要专门折腾。

早期的官方模型指南曾说明适用 **GPT-6 Astra + ChatGPT Plus / Pro**，并注明 Business、Enterprise 发布时不适用；配置参考另外列过 Pro Lite。这些说明现在都已从官方文档移除，所以不要再按它们判断自己能不能用——以当前配置参考里的状态为准。

## 没生效怎么办

按上面的官方状态，现在写了不生效属于预期情况。如果你想确认不是自己的配置问题，再检查这几件事：

- 登录方式和客户端是否支持。
- 配置是否放对位置，有没有重复定义。
- 是否被项目配置、profile 或命令行参数覆盖。[配置优先级](https://learn.chatgpt.com/docs/config-file/config-basic)
- 重启后是否新建了任务。

启动没报错不代表已经启用。2026-09 的实测通过运行记录确认过实验组的窗口切换；日常使用时，不能只凭模型“记住了前文”来判断。当时还发现：CLI 0.150.1 不识别此配置，0.153.3 可以识别；这不代表最低支持版本就是 0.153.3。

想关闭，把原来的 `true` 改成 `false`，重启后新建任务即可。更多问题见 [Codex FAQ](/zh/faq/codex)。
