---
title: RDC-100
description: 差分 TTL 直线读头，支持三种栅距。10 nm 档在 10 MHz 条件下最高 0.4 m/s。
wiki: true
wiki_type: model
catalog_type: 直线光栅
catalog_form: 编码模块
wiki_rank: 825
lastmod: '2026-12-22'
related_companies:
- 荣德
search_aliases:
- Roundss
- 长春荣德光学
- RDC100
official_url: https://www.roundssencoder.com/download.asp
model_card: true
interface_terms: "差分 TTL A、B、Z"
datasheet_url: https://www.roundssencoder.com/news_images/20261203090307197.pdf
datasheet_label: 查看数据手册
---

## 核心参数

| 参数 | 数值与适用条件 |
| --- | --- |
| 栅距 | 20、40 或 80 µm |
| 分辨率 | 滤波后最细 10 nm |
| 接口 | 差分 TTL A、B、Z |
| 供电 | 5 V ±10% |
| 速度 | 10 MHz 下 50 nm 档 2 m/s，5 µm 档 24 m/s |
| 工作温度 | 10 至 40 °C |

## 速度表要沿同一行读

自动增益调节稳定信号幅度，ADC 采样后进行细分与滤波。细分越密，相同速度下需要处理的边沿越多。10 nm 档以 0.4 m/s 运动，每秒对应四千万个位置步进。

按四边沿换算，10 MHz 正交周期正好给出四千万步。升到 5 µm 档以后，手册上限只有 24 m/s，不能再按电子带宽线性外推。

## 官方资料

[开放式增量钢带尺 · PDF 第 2–3 页](https://www.roundssencoder.com/news_images/20261203090307197.pdf)
