---
title: JKN-8A
description: BiSS-C 绝对角度编码器，在 25 °C 的精度为 ±2″，电气允许转速 360 rpm。
wiki: true
wiki_type: model
catalog_type: 光学角度
catalog_form: 完整编码器
wiki_rank: 836
lastmod: '2026-12-22'
related_companies:
- 禹衡
search_aliases:
- Yuheng
- Optics
- JKN8A
official_url: https://www.yu-heng.cn/JKN-8A
model_card: true
interface_terms: "BiSS-C，0.125–10 Mbit/s"
datasheet_url: https://kt-sensors.ru/upload/iblock/806/jmd1uvi1niy5lgvw1tbt3lmvjp5p96h4.pdf
datasheet_label: 历史目录
---

## 核心参数

| 参数 | 数值与适用条件 |
| --- | --- |
| 单圈分辨率 | 20–29 位 |
| 绝对精度 | ±2″，25 °C |
| 接口 | BiSS-C，0.125–10 Mbit/s |
| 供电 | 3.6–14 V |
| 转速 | 电气 360 rpm，机械 3000 rpm |

## 转台需要在哪个速度下测角

29 位每格约 0.00241″。如此细的输出可减小量化台阶，整圈精度仍受光栅、轴系和装配影响。评估转台时应按各角位置的实测偏差验收。

机械允许转速表示结构约束。需要持续输出有效位置时应按电气限制核算，再确认串行帧长和采样周期。

## 官方资料

[禹衡俄文目录 · 第 10–11 页，KT Sensors 存档](https://kt-sensors.ru/upload/iblock/806/jmd1uvi1niy5lgvw1tbt3lmvjp5p96h4.pdf)
