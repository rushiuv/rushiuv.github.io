---
title: JFT-10
description: 封闭式绝对直线光栅尺，测量长度可到 4240 mm，±3 µm 档只到 3040 mm。
wiki: true
wiki_type: model
catalog_type: 直线光栅
catalog_form: 完整编码器
wiki_rank: 834
lastmod: '2026-12-22'
related_companies:
- 禹衡
search_aliases:
- Yuheng
- Optics
- JFT10
- 绝对尺
official_url: https://www.yu-heng.cn/product/142.html
model_card: true
interface_terms: "列有 BiSS C、SSI、DRIVE-CLiQ 等"
datasheet_url: https://kt-sensors.ru/upload/iblock/806/jmd1uvi1niy5lgvw1tbt3lmvjp5p96h4.pdf
datasheet_label: 历史目录
---

## 核心参数

| 参数 | 数值与适用条件 |
| --- | --- |
| 测量长度 | 140–4240 mm，按目录分档 |
| 精度等级 | ±3 µm 仅至 3040 mm，另有 ±5 µm |
| 分辨率 | 2.5、5 或 10 nm |
| 速度 | 最高 180 m/min |
| 增量信号 | 约 1 Vpp，周期 40.96 µm |
| 供电 | 3.3–14 V，≤240 mA |
| 接口 | 列有 BiSS C、SSI、DRIVE-CLiQ 等 |

## 三米以上的行程怎么选

若有效行程是 3200 mm，目录中靠上的下一档是 3240 mm。它已超出 ±3 µm 的供货长度。此时要先确认整尺误差预算，再决定位置分辨率。

180 m/min 相当于 3 m/s。按 40.96 µm 周期折算，增量基波约 73.24 kHz。串行时钟另有限制，启用增量输出时需要单独核对。

## 官方资料

[禹衡俄文目录 · 第 6 页，KT Sensors 存档](https://kt-sensors.ru/upload/iblock/806/jmd1uvi1niy5lgvw1tbt3lmvjp5p96h4.pdf)
