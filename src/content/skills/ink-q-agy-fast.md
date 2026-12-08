---
name: 反重力加速
slug: ink-q-agy-fast
category: 工具
summary: 用于 Antigravity 的延迟、额度管理和工具调用优化插件。
link: https://github.com/INK-Q/agy-fast/blob/main/README.zh-CN.md
source: github
installed: true
addedAt: 2026-12-03
install: "npx -y agy-fast install"
rating: 3
---

## 适用场景与用法

面向 Google Antigravity 的合规延迟、Token 额度与工具调用加速插件

## 示例提示词

> 按项目说明整理功能开关和适用版本，列出可重复的对照任务。

## 注意事项

实际耗时受网络与服务负载影响。

## 收录原文

agy-fast 是一款面向 Google Antigravity（CLI agy、Desktop 2.0 与 IDE）的零依赖、合规本地 MCP 加速插件。它通过将高频代码搜索、多语言符号大纲提取、跨文件原子编辑与并发构建/测试合并为单次本地调用，并在会话启动时一次性注入 <50 ms 的工作区快照，显著降低任务耗时、Token 折算额度与上传流量——仅基于官方扩展接口运行，不修改客户端程序，也不绕过 Antigravity 的内置安全校验。
