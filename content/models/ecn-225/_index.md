---
title: ECN 225
description: 25 位单圈绝对角度编码器，EnDat 02 版另有 2048 线增量信号。
wiki: true
wiki_type: model
catalog_type: 光学角度
catalog_form: 完整编码器
wiki_rank: 839
lastmod: '2026-12-22'
related_companies:
- 海德汉
search_aliases:
- HEIDENHAIN
- ECN225
- ECN200
official_url: https://www.heidenhain.com/
model_card: true
interface_terms: "EnDat 22 或 EnDat 02"
datasheet_url: https://product.heidenhain.de/JPBC/image/HWP.DE/hlr-system/581_912-22.pdf
datasheet_label: 查看数据手册
---

## 核心参数

| 参数 | 数值与适用条件 |
| --- | --- |
| 单圈分辨率 | 25 位，33,554,432 个位置 |
| 系统精度 | ±10″ |
| 接口 | EnDat 22 或 EnDat 02 |
| 时钟 | 两版分别最高 8 MHz、2 MHz |
| 安装 | 20 或 50 mm 贯通空心轴 |
| 转速 | 电气允许 3000 rpm |

## 驱动器是否还需要正余弦输入

两版都能传输绝对位置。EnDat 02 另带约 1 Vpp 的 2048 线增量信号，EnDat 22 没有这一路。如果控制板依赖模拟通道估速，替换时必须保留对应版本。

2048 线描述一圈内模拟信号的周期数。把它乘以 25 位位置数会重复计算同一圈的位置。

## 官方资料

[ECN 200 系列产品资料 581 912-22 · 第 2 页](https://product.heidenhain.de/JPBC/image/HWP.DE/hlr-system/581_912-22.pdf)
