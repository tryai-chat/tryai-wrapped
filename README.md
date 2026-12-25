# TryAI 年度报告本地采集器 | TryAI Annual Wrapped Collector

本机只读扫描 AI Agent 的用量日志，零依赖、单文件，几秒生成 `tryai-wrapped-v1` JSON；上传后在浏览器生成 5 幕年度报告、扑克牌称号卡与分享海报。

> English: A zero-dependency, single-file local collector for AI agent usage logs. It scans supported agent logs read-only, produces a `tryai-wrapped-v1` JSON in seconds, and lets TryAI generate your 5-act annual report, poker title card, and share poster in the browser.

仅输出用量元数据（时间、模型名、Token 四桶），不输出对话正文、代码、路径或账号信息，不联网。

> Privacy: Metadata only — timestamps, model names, and token buckets. No conversation text, code, file paths, or accounts. No network upload.

## 快速开始 | Quick Start

```bash
node tryai-wrapped.mjs --year 2026
# 需要落盘文件时 | Optional output file:
node tryai-wrapped.mjs --year 2026 --out tryai-wrapped-data.json
```

把输出的 JSON 上传到：<https://api.tryaigc.cn/wrapped>

Upload the JSON here: <https://api.tryaigc.cn/wrapped>

## 支持来源 | Supported Sources

Codex、Claude Code、Antigravity、Gemini CLI、Grok、OpenCode、OpenClaw、DeepSeek Harness、Cline、Roo Code、Kilo Code、Kimi CLI、Qwen Code（共 13 类）。

Codex, Claude Code, Antigravity, Gemini CLI, Grok, OpenCode, OpenClaw, DeepSeek Harness, Cline, Roo Code, Kilo Code, Kimi CLI, Qwen Code (13 sources).

## 模型阵营 | Model Families

型号按小写包含匹配归类：openai、anthropic、gemini、grok、deepseek、glm、kimi、muse、domestic、other。

Models are classified by case-insensitive substring matching: openai, anthropic, gemini, grok, deepseek, glm, kimi, muse, domestic, other.

## 数据自洽校验 | Consistency

`totals.tokens` = daily 求和 = input + cacheRead + cacheWrite + output；`families` 各值与 daily 列汇总一致。

`totals.tokens` must equal both the daily sum and input+cacheRead+cacheWrite+output; each family total must equal its daily column sum.

## 环境要求 | Requirements

- Node.js ≥ 20.19（低版本走内置回退扫描）
- Node.js ≥ 20.19 recommended; older versions fall back to built-in scanning.

## 下载 | Download

- GitHub 直链（提示词默认）：<https://raw.githubusercontent.com/tryai-chat/tryai-wrapped/main/tryai-wrapped.mjs>
- TryAI 站内同源脚本地址随当前访问域名动态生成，例如 `https://<当前站点>/collectors/tryai-wrapped.mjs`。

页面提示词分「脚本直连（推荐）」与「纯文本提示词（无 Node 兜底）」两版；直连版只执行本脚本并原样返回 JSON，不让大模型自行计算。

TryAI 年度报告：<https://api.tryaigc.cn/wrapped>
