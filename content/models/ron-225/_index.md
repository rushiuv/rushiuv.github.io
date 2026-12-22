---
title: RON 225
description: 带轴承增量角度编码器，9000 线经内部二倍插值后输出每圈 18000 个 TTL 周期。
wiki: true
wiki_type: model
catalog_type: 光学角度
catalog_form: 完整编码器
wiki_rank: 840
lastmod: '2026-12-22'
related_companies:
- 海德汉
search_aliases:
- HEIDENHAIN
- RON225
official_url: https://www.heidenhain.com/
model_card: true
interface_terms: "TTL"
datasheet_url: https://heidenhain.atechauthority.com/storage/img/pdocuments/Angle_Prod.pdf
datasheet_label: 历史目录
---

## 核心参数

| 参数 | 数值与适用条件 |
| --- | --- |
| 物理刻线 | 9000 线 |
| 每圈输出 | 18000 周期 |
| 接口 | TTL |
| 系统精度 | ±5″ |
| 周期内误差 | 限值 1.4″ |

## 控制器每圈应该填多少

若参数栏要求 A 相周期数，填 18000。若计数器在 A、B 上升沿和下降沿都计数，每圈得到 72000 次计数。两种设置相差四倍。

用手转一圈并读取累计值，能直接发现计数模式配错。以上依据历史目录，维护旧设备还要核对铭牌 ID。

## 官方资料

[角度编码器目录 2015 年版 · 第 31、43 页，渠道存档](https://heidenhain.atechauthority.com/storage/img/pdocuments/Angle_Prod.pdf)
