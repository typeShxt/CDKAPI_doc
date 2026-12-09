---
title: "线路说明"
summary: "CDKAPI 的 Claude、OpenAI 与 Gemini 三种协议各自该填哪个 Base URL，地址写在客户端的哪个位置、如何核对，以及旧地址失效后按报错类型排查。"
icon: network
sort: 6
---

# 线路说明

CDKAPI 提供两条 API 线路，可按稳定性或延迟需求选择，再按客户端使用的协议配置 Base URL。

---

## API 地址

### Cloudflare 企业版线路

**`https://cdkapi.com`**

采用 Cloudflare 企业版，全球可访问性与稳定性更佳，推荐对稳定性要求较高的用户使用。

### 多节点负载均衡线路

**`https://cdkapi.com`**

多节点负载均衡线路，响应速度更快，推荐对延迟较敏感的业务使用。

---

![官网端点列表中的 cdkapi.com 负载均衡线路和 cdkapi.com Cloudflare 线路](/img/guides/endpoints-cloudflare-load-balancing.png)

*在官网复制所选线路的 BASE\_URL，再按客户端要求配置。*

## Base URL 配置

两条线路使用相同的路径规则。下面以教程默认的 `https://cdkapi.com` 为例；选择 Cloudflare 企业版线路时，将域名替换为 `https://cdkapi.com`，保留 `/v1` 或具体请求路径。

| 协议 | BASE\_URL | 适用客户端 |
| --- | --- | --- |
| Anthropic / Gemini | `https://cdkapi.com` | Claude Code、Gemini CLI |
| OpenAI 兼容 | `https://cdkapi.com/v1` | Codex、Grok Build |

::: info
客户端的配置示例请参阅对应的安装教程；API 请求路径（如 `/v1/images/generations`）保持不变。
:::

---

## 配置建议

1. **更新旧配置**：将旧 API 域名替换为上表中所选的端点，保留客户端所需的 `/v1` 或具体请求路径。
2. **检查协议**：Claude Code、Gemini CLI 使用根地址；Codex 的 Base URL 需要带 `/v1`；会自动补路径的客户端按其教程填写。
3. **使用代理时**：建议将所选端点的域名加入代理白名单，或关闭代理直连。

## 地址填在哪里，如何核对

从控制台[总览页的「API 信息」](https://cdkapi.com/dashboard/overview)或本文线路表复制 API 域名。`https://cdkapi.com/dashboard/overview` 是管理页面，不是 API 地址。

“根地址”“Base URL”和“完整请求地址”是不同层级。以同一线路为例：

| 用途 | 地址示例 |
| --- | --- |
| API 根地址 | `https://cdkapi.com` |
| OpenAI SDK / Codex 的 Base URL | `https://cdkapi.com/v1` |
| Chat Completions 完整请求 | `https://cdkapi.com/v1/chat/completions` |
| Responses 完整请求 | `https://cdkapi.com/v1/responses` |
| Anthropic Messages 完整请求 | `https://cdkapi.com/v1/messages` |

使用 curl 时填写完整请求地址；使用客户端时按它的字段规则填写。Cherry Studio 当前自定义服务商界面会补全路径，填写根地址后检查请求预览，详见[Cherry Studio 教程](/zh/tools/cherry-studio)。

**错误示例**：`/v1/v1/chat/completions` 表示版本前缀重复；`/v1/chat/completions/chat/completions` 表示完整路径被当成了 Base URL。不要只看输入框，能查看最终请求 URL 时一起核对。

## 更新旧地址

1. 记录当前服务商、协议和地址，方便恢复。
2. 在同一个服务商配置中替换域名，保留正确的 `/v1` 或其他协议路径。密钥和模型不必因为换线路而重新创建。
3. 保存配置，重新启动 CLI 或新建客户端会话。
4. 发送一个简短请求，在[用量日志](/zh/guides/usage)确认成功。该请求可能计费。
5. 若仍失败，记录错误和时间，避免连续反复重试。

线路切换只改变访问入口，不会自动修复模型权限、余额或错误密钥。使用代理时检查该域名的代理规则，选择实际可连接的路径。

## 按错误类型排查

| 表现 | 优先检查 |
| --- | --- |
| DNS、TLS 或连接超时 | 域名拼写、本机网络、代理与线路；不要关闭证书验证 |
| 401 | 密钥是否完整、启用且属于 CDKAPI；换线路不能修复错误 Key |
| 403 或模型不可用 | 分组、模型 ID、地区或客户端限制，结合具体错误文字判断 |
| 404 | 路径重复、协议选择、模型路由；不要一律当作网络问题 |
| 429 | 请求频率或服务容量，遵循返回提示并延迟重试 |
| 5xx | 保存时间和请求标识，查看服务状态，稍后有限重试或提交工单 |

浏览器直接打开 API 根地址没有聊天结果是正常的；接口通常需要正确方法、鉴权与请求体。根地址能打开也不能证明模型调用成功。
