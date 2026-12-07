---
name: 反重力汉化
slug: qqxpee-antigravity2-cn
category: 工具
summary: 为 Antigravity 2.0 桌面界面提供简繁中文本地化。
link: https://github.com/qqxpee/antigravity2-cn
source: github
installed: true
addedAt: 2026-12-03
tags:
  - 工具
install: "直接下载 ZIP 压缩包后，点击本地安装"
---

## 适用场景与用法

第 1 步：获取汉化包（二选一）
方法 A：直接下载 ZIP 压缩包（推荐新手 📦）

点击本页右上角绿色的 Code 按钮，选择 Download ZIP。
将压缩包解压到本地任意目录（如 Downloads 文件夹）。
方法 B：通过 Git 克隆（方便后续更新 💻）

# 国内加速镜像（如镜像失效请更换其他可用代理）：
git clone https://mirror.ghproxy.com/https://github.com/qqxpee/antigravity2-cn.git

# 或使用官方地址（需本地代理）：
git clone https://github.com/qqxpee/antigravity2-cn.git
第 2 步：一键安装汉化
完全退出 Antigravity 软件（确保后台进程已关闭）。
进入解压或克隆后的 antigravity2-cn 目录，按系统运行对应脚本：
系统平台	一键安装（简体中文）	一键卸载（还原英文）
Windows	双击 双击安装中文汉化.bat	双击 双击卸载还原官方英文.bat
macOS	双击 双击安装中文汉化.command	双击 双击卸载还原官方英文.command
Linux	终端运行 ./install_linux.sh（繁体加 --tw）	终端运行 ./uninstall_linux.sh
Tip

Linux 若目标安装目录（如 /opt/antigravity）需要管理员权限，脚本会自动通过 sudo 提权并正确清理当前用户的 Electron 缓存。

按提示选择左上角品牌显示方式：
显示英文 Antigravity（默认推荐）：保留官方品牌名，避免左上角过长。
不显示品牌名：隐藏左上角品牌文字。
显示中文品牌名：显示“反重力智能编程”。
运行完成后重新启动 Antigravity 即可生效。

## 示例提示词

> 根据当前版本说明整理汉化前的检查项和恢复步骤。

## 注意事项

应用升级后重新确认兼容性。

## 收录原文

专为 2.0 新版 Electron 架构量身定制的零依赖中文汉化包。基于 ASAR 物理层动态包注入机制，完美汉化界面、系统菜单、任务栏托盘及设置面板，支持一键极速安装与无痕还原。
