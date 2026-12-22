---
title: EcoMag BRIH
description: 磁式增量编码器，12 mm 盲孔，在 IP42 和 IP65 下有不同转速限制。
wiki: true
wiki_type: model
catalog_type: 旋转磁编
catalog_form: 完整编码器
wiki_rank: 845
lastmod: '2026-12-22'
related_companies:
- 堡盟
search_aliases:
- Baumer
- BRIH
official_url: https://www.baumer.com/us/en/p/39116
model_card: true
interface_terms: "A、B、N 与反相信号"
---

## 核心参数

| 参数 | 数值与适用条件 |
| --- | --- |
| 每圈脉冲 | 64–2048 PPR |
| 接口 | A、B、N 与反相信号 |
| 参考脉冲 | 宽度 90° |
| 输出频率 | ≤320 kHz |
| 转速 | IP42 最高 12000 rpm，IP65 最高 6000 rpm |
| 供电 | 5 V ±10% 或 10–30 V |

## 防护和输出频率共同限制转速

若选 2048 PPR，12000 rpm 时每相需要 409.6 kHz，超过 320 kHz。由带宽反推上限是 9375 rpm。IP65 版则先碰到 6000 rpm 的机械上限。

这组换算按每相周期定义 PPR。N 是参考信号，控制器应另外配置回零捕获，避免将其当作第三路位置数据。

## 官方资料

[EcoMag BRIH 产品页 · 电气和机械参数](https://www.baumer.com/us/en/p/39116)
