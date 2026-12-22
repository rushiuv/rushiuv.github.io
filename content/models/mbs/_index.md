---
title: MBS
description: 16 或 17 位绝对磁编码器，27 kHz 更新，提供普通多圈与备电计圈选项。
wiki: true
wiki_type: model
catalog_type: 旋转磁编
catalog_form: 编码模块
wiki_rank: 833
lastmod: '2026-12-22'
related_companies:
- 金钢科技
search_aliases:
- KingKong
- 电池多圈
official_url: https://kingkong.tech/encoder
model_card: true
interface_terms: "可选 SSI、BiSS-C、RS485 等"
datasheet_url: https://kingkong.tech/files/MBS%E7%A3%81%E7%BC%96%E7%A0%81%E5%99%A8%E6%95%B0%E6%8D%AE%E6%89%8B%E5%86%8Cv2.4.pdf
datasheet_label: 查看数据手册
---

## 核心参数

| 参数 | 数值与适用条件 |
| --- | --- |
| 单圈分辨率 | 16 或 17 位 |
| 重复精度 | 手册列 0 至 ±1 bit，随位数变化 |
| 转速 | 大于 20000 rpm |
| 更新频率 | 27 kHz |
| 接口 | 可选 SSI、BiSS-C、RS485 等 |

## 高速时每转更新多少次

以 20000 rpm 匀速运行，每秒约转 333.3 圈。按 27 kHz 计算，每圈约更新 81 次，两个采样时刻之间轴已转过约 4.44°。静态码步不能代替这个动态间隔。

多圈版断电后圈数重置，备电版能继续跟踪转动。确认控制器可读到的有效更新率后，再估算速度环采样余量。

## 官方资料

[磁编码器数据手册 v2.4 · 第 12 页](https://kingkong.tech/files/MBS%E7%A3%81%E7%BC%96%E7%A0%81%E5%99%A8%E6%95%B0%E6%8D%AE%E6%89%8B%E5%86%8Cv2.4.pdf)
