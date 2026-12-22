---
title: MPT
description: 单轴中空磁编码器，24M 和 24BM 的区别在主电断开后能否继续计圈。
wiki: true
wiki_type: model
catalog_type: 旋转磁编
catalog_form: 编码模块
wiki_rank: 831
lastmod: '2026-12-22'
related_companies:
- 金钢科技
search_aliases:
- KingKong
- MPT24M
- MPT24BM
official_url: https://kingkong.tech/encoder/MPT
model_card: true
datasheet_url: https://kingkong.tech/files/encoder/mpt/MPT%20Magnetic%20Encoder%20Datasheet%20v0.6.pdf
datasheet_label: 查看数据手册
---

## 核心参数

| 参数 | 数值与适用条件 |
| --- | --- |
| 单圈分辨率 | 24 位 |
| 绝对精度 | 规定装配条件下 ±0.01° |
| 供电 | 4.5–5.5 V，约 100 mA |
| 更新频率 | 50 kHz |
| 转速 | 主电 8000 rpm，备电 3000 rpm |
| 备电 | 24BM 为 2.7–3.6 V |

## 断电以后转动轴会怎样

24M 再上电时圈数重新计起。24BM 依靠备电继续记录转动。设备停机后若负载会拖动轴，需要按断电期间的最高速度选型。

可在跨零前切断主电，转过已知圈数再上电，同时核对圈内角和圈数。即便圈内读数相同，圈数仍可能相差一整圈。

## 官方资料

[磁编码器数据手册 v0.6 · 第 2、3、7、8 页](https://kingkong.tech/files/encoder/mpt/MPT%20Magnetic%20Encoder%20Datasheet%20v0.6.pdf)
