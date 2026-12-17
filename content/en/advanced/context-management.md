---
title: "Codex Context Management"
seoTitle: "Codex Context Management: Setup and Status | CDKAPI"
summary: "How to enable experimental Codex context management: the exact setting, where the config file lives, and what OpenAI marking it unavailable means for you."
keywords: "codex context management, codex config, codex setup"
icon: brands/codex-color.svg
sort: 0
---

# Codex context management: setup and usage

::: info
### Current upstream status {.ignore-header}

Rechecked 2026-11-10: OpenAI's [configuration reference](https://learn.chatgpt.com/docs/config-file/config-reference) still lists `features.context_management.experimental_mode`, but now describes it as "Experimental context-management setting. The feature is not currently available." The model-guide section that introduced the experiment has been removed. The setting below is still accepted, but it will most likely do nothing.
:::

Open your Codex `config.toml` and add this line at the top, before any `[section]` headers:

```
features.context_management.experimental_mode = true
```

Save, restart Codex, and **start a new task**. If the setting already exists, change it to `true` instead of adding it again.

## Where to find the file

The default paths are:

- macOS / Linux: `~/.codex/config.toml`
- Windows: `%USERPROFILE%\.codex\config.toml`

In the IDE extension, open the gear menu and select **Codex Settings → Open config.toml**. You can create a missing file yourself; make sure it is not saved as `config.toml.txt`. If you use a custom configuration directory, check the location your client actually reads. [Configuration docs](https://learn.chatgpt.com/docs/config-file/config-basic)

If the file already has a `[features.context_management]` section, edit it there:

```toml
[features.context_management]
experimental_mode = true
```

Use one form, not both. Pasting the full dotted setting beneath an unrelated section header makes it part of that section.

## What it tries to solve

During long tasks, Codex normally needs to compact earlier conversation into a summary. This experiment uses notes and history search: it carries key details across context windows and can look up earlier messages and tool results from the same task. [Configuration reference](https://learn.chatgpt.com/docs/config-file/config-reference)

It is worth considering if you regularly run longer tasks that revisit earlier decisions. For a few questions or a small edit, there is little reason to change your setup just for this.

An earlier version of the model guide described **GPT-6 Astra with ChatGPT Plus / Pro** and excluded Business and Enterprise at launch, while the configuration reference also listed Pro Lite. Both descriptions have since been removed from the official docs, so do not use them to judge your own eligibility — go by the status in the current configuration reference.

## If nothing changes

Given the upstream status above, no effect is now the expected outcome. If you still want to rule out a configuration mistake, check these:

- Your sign-in method and client support the feature.
- The setting is in the right section and is not duplicated.
- Project settings, a profile, or CLI options are not overriding it. [Configuration precedence](https://learn.chatgpt.com/docs/config-file/config-basic)
- You restarted and created a new task.

A successful startup does not prove activation. Testing in 2026-09 confirmed window transitions in the enabled group through runtime records; remembering an earlier detail alone is not proof. That testing also found that CLI 0.150.1 rejects this setting while 0.153.3 recognizes it, which does not establish 0.153.3 as the minimum supported version.

To turn it off, change the existing `true` to `false`, restart, and start a new task. See the [Codex FAQ](/en/faq/codex) for other questions.
