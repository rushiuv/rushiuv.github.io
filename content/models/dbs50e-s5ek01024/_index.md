---
title: DBS50E-S5EK01024
description: 每圈 1024 脉冲的 HTL 推挽增量编码器，供电 7–30 V，六通道输出。
wiki: true
wiki_type: model
catalog_type: 光学增量角度
catalog_form: 完整编码器
wiki_rank: 844
lastmod: '2026-12-22'
related_companies:
- 西克
search_aliases:
- SICK
- 施克
- DBS50E
- '1060695'
official_url: https://www.sick.com/
model_card: true
interface_terms: "HTL 推挽，六通道"
datasheet_url: https://www.sick.com/media/pdf/7/77/077/dataSheet_DBS50E-S5EK01024_1060695_en.pdf
datasheet_label: 查看数据手册
---

## 核心参数

| 参数 | 数值与适用条件 |
| --- | --- |
| 每圈脉冲 | 1024 PPR |
| 供电 | 7–30 V |
| 接口 | HTL 推挽，六通道 |
| 输出频率 | ≤300 kHz |
| 负载电流 | ≤30 mA |
| 初始化时间 | 小于 3 ms |

## 先检查接收端能承受的电压

HTL 输出电平与供电有关。接到低压计数板前先按允许输入电压选择接收器，六根信号线的数量不能证明它能直接接 RS422。

以 6000 rpm 为例，每相频率为 102.4 kHz，四边沿计数率为 409.6 kHz。接收器的输入带宽和计数器的事件速率需要各算一次。

## 官方资料

[SICK 订货号 1060695 · 数据表第 2 页](https://www.sick.com/media/pdf/7/77/077/dataSheet_DBS50E-S5EK01024_1060695_en.pdf)
