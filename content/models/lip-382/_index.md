---
title: LIP 382
description: Zerodur 基体相位光栅，0.512 µm 栅距，模拟信号周期为 0.128 µm。
wiki: true
wiki_type: model
catalog_type: 直线光栅
catalog_form: 完整编码器
wiki_rank: 841
lastmod: '2026-12-22'
related_companies:
- 海德汉
search_aliases:
- HEIDENHAIN
- LIP382
official_url: https://www.heidenhain.com/
model_card: true
interface_terms: "约 1 Vpp"
datasheet_url: https://www.lg-motion.co.uk/wp-content/uploads/2021/09/heidenhain_exposed_linear_encoders_id208960_en.pdf
datasheet_label: 历史目录
---

## 核心参数

| 参数 | 数值与适用条件 |
| --- | --- |
| 栅距 | 0.512 µm |
| 信号周期 | 0.128 µm |
| 精度等级 | ±0.5 µm |
| 细分误差 | ±0.01 nm |
| 接口 | 约 1 Vpp |
| 速度 | 最高 7.6 m/min |
| 参考标记 | 无 |

## 一个栅距输出四个周期

相位光栅的栅距描述标尺上的图形间距。读头移动一个栅距，接收电路看到四个完整周期。插值器应按 0.128 µm 的电信号周期换算位移。

±0.01 nm 描述周期内插值误差。跨越多个周期后，标尺本身的基线误差仍存在。全行程定位要另看精度等级与标定曲线。

## 官方资料

[敞开式直线编码器目录 2021 年版 · 印刷第 42–43 页，渠道存档](https://www.lg-motion.co.uk/wp-content/uploads/2021/09/heidenhain_exposed_linear_encoders_id208960_en.pdf)
