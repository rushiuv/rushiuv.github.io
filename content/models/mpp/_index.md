---
title: MPP
description: 大中孔单轴绝对磁编码器，按每套磁环和读头的磁场分布标定。
wiki: true
wiki_type: model
catalog_type: 旋转磁编
catalog_form: 编码模块
wiki_rank: 832
lastmod: '2026-12-22'
related_companies:
- 金钢科技
search_aliases:
- KingKong
- 大关节
official_url: https://kingkong.tech/encoder/MPP
model_card: true
---

## 核心参数

| 参数 | 数值与适用条件 |
| --- | --- |
| 单圈分辨率 | 24 位 |
| 测量对象 | 单轴绝对角 |
| 感应方式 | 分离式磁环，多磁敏元件 |
| 精度 | 产品页列 ±0.01° 至角秒级，按规格确认 |

## 重新配对后检查角度误差

图案磁环在不同角度产生可区分的磁场组合。定子上的多个磁敏元件同时取样，算法再结合出厂标定数据求角度。图案承担位置编码，实际测量的是磁场。

更换磁环或定子会改变配对条件。复装后先做整圈误差曲线，再检查重复回到同一点时的离散程度，两项测试各自保留。

## 官方资料

[MPP 大关节编码器产品页](https://kingkong.tech/encoder/MPP)
