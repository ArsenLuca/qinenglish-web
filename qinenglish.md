---
type: project
status: v1.1.1
---

# 沁.英语

给孩子每天一段听得懂的英语。沁.英语（QinEnglish）是一款离线优先的 Android 英语启蒙应用：把音频、视频、电子书放进手机指定文件夹，它每天自动整理当天的学习内容，孩子看完听完打个卡，攒够进度还能转一次幸运抽奖。

## 简介

沁.英语（QinEnglish）面向学龄前和小学生，运行在 Android 13 及以上的手机或平板上。它不依赖网络、不注册账号，所有学习内容都来自设备本地文件夹——家长把素材拷进对应日期目录，应用就会在当天把它们排进学习列表。

**它把「每天听一点」这件事，做成了一套孩子能自己完成的闭环：看、听、打卡、抽奖。**

**推荐设备：Android 平板与手机都能用，首推平板——大屏看视频、点按钮更从容，学习效果最佳。**

- 离线可用：零第三方依赖，素材读本地存储，不联网、不上传
- 原生轻量：纯 Java + 自绘界面，安装包仅约 4.2 MB
- 全龄友好：大按钮、大字号，孩子独立操作，家长用密码管理

**开源：项目源码托管在 GitHub，欢迎 Star、Fork 与参与：[github.com/ArsenLuca/QinEnglish](https://github.com/ArsenLuca/QinEnglish)。**

## 功能特性

沁.英语 围绕「每日学习」设计了几个相互配合的模块：

- 每日学习：自动扫描当天日期目录，把素材排成播放列表，支持音频和视频
- 播完打卡：单个素材播放完成自动打勾，全部完成后弹出庆祝页
- 看字读：内置阅读器，支持 PDF、EPUB、TXT、HTML，点词发音、录音跟读、小测、打卡
- 常驻素材：always/ 目录里的内容每天出现，排在列表最前，适合放儿歌、字母歌
- 学习进度：14 天打卡进度卡片，一眼看到最近两周的学习节奏
- 幸运抽奖：四扇区转盘，中奖概率 10% / 20% / 30% / 40%，当天全完成得 1 次机会
- 家长管理：默认密码 1234，可补打卡、撤销打卡、建日期目录、追加抽奖次数、改密码
- 每日提醒：每天 20:00 定时提醒开始学习

## 安装

1. 下载最新 APK：前往 Releases 下载 QinEnglish-1.1.1-release-signed.apk
2. 允许安装：首次安装需在系统设置里允许「安装未知来源应用」
3. 授予权限：启动后按提示授予通知、音频、视频等权限
4. 放入素材：把音频、视频或电子书文件拷入手机存储的 QinEnglish/ 目录即可开始

**安装要求：Android 13（API 33）及以上，旧系统无法安装。**

## 使用

把素材放到对应日期目录，应用会自动识别并排序：

```
/storage/emulated/0/QinEnglish/
├── always/            ← 常驻素材，每天出现
└── 20261208/          ← 当天素材，按文件名排序
```

- 音频格式：mp3、m4a、aac、wav、ogg、flac
- 视频格式：mp4、mkv、mov、avi、webm、3gp
- 阅读格式：pdf、epub、txt、html（互动网页可点词发音、录音跟读）
- 排序规则：always/ 目录内容优先，其余按文件名升序

## 下载

| 项目 | 内容 |
| --- | --- |
| 最新版本 | v1.1.1 |
| 安装包 | QinEnglish-1.1.1-release-signed.apk（约 4.2 MB） |
| 最低系统 | Android 13（API 33） |
| GitHub 直链 | [下载最新 APK](https://github.com/ArsenLuca/QinEnglish/releases/latest/download/QinEnglish-1.1.1-release-signed.apk) |

**下载最新版 v1.1.1：[下载最新 APK](https://github.com/ArsenLuca/QinEnglish/releases/latest/download/QinEnglish-1.1.1-release-signed.apk)。**

**网盘下载：[夸克网盘](https://pan.quark.cn/s/90f8c1369630) · [百度网盘](https://pan.baidu.com/s/1U0yLi8Rl833gPm3R4BU2UA?pwd=1234)（提取码：1234）。**
