---
title: RX2
description: 20 µm 栅距的开放式读头，RUS 可读增量，光学零位需配 RXS。
wiki: true
wiki_type: model
catalog_type: 直线光栅
catalog_form: 编码模块
wiki_rank: 850
lastmod: '2026-12-22'
related_companies:
- 榕树光学
search_aliases:
- LAMOTION
- 大连榕树光学
- RUS
- RXS
official_url: https://www.lamotion.cn/
model_card: true
interface_terms: "TTL 或 1 Vpp 正余弦"
datasheet_url: https://26115529.s21i.faiusr.com/61/ABUIABA9GAAgjOf2-gUoran55Ac.pdf
datasheet_label: 查看数据手册
---

## 核心参数

| 参数 | 数值与适用条件 |
| --- | --- |
| 栅距 | 20 µm |
| 测量长度 | 最长 40 m |
| 精度等级 | ±5 µm/m |
| 速度 | 最高 5 m/s |
| 接口 | TTL 或 1 Vpp 正余弦 |
| 分辨率 | TTL 可选 5、1、0.5、0.1、0.05、0.02 µm |

## 为什么有位置脉冲却不能回零

周期栅线提供位移增量，光学零位还依赖尺上的参考图案。读头能连续输出 A/B 信号，只证明周期测量链在工作。更换钢带后应单独验证参考标记。

若控制器接收 1 Vpp，细分在后级完成。选 TTL 时需写清输出步距，并按运动速度校验计数器带宽。

## 官方资料

[RX2 读数头手册 V1.13 · 第 2、9、10 页](https://26115529.s21i.faiusr.com/61/ABUIABA9GAAgjOf2-gUoran55Ac.pdf)
