---
title: SFS60
description: 单圈光学电机反馈，HIPERFACE 绝对位置与每圈 1024 周期的正余弦信号并存。
wiki: true
wiki_type: model
catalog_type: 光学角度
catalog_form: 完整编码器
wiki_rank: 842
lastmod: '2026-12-22'
related_companies:
- 西克
search_aliases:
- SICK
- 施克
- SFS60-HPAT4K02
official_url: https://www.sick.com/
model_card: true
interface_terms: "HIPERFACE"
datasheet_url: https://www.sick.com/media/docs/1/21/721/product_information_sfs_sfm60_motor_feedback_system_rotary_hiperface%C2%AE_en_im0054721.pdf
datasheet_label: 查看数据手册
---

## 核心参数

| 参数 | 数值与适用条件 |
| --- | --- |
| 绝对位置 | 单圈 32768 步 |
| 每圈输出 | 1024 个正余弦周期 |
| 接口 | HIPERFACE |
| 转速 | 可靠产生绝对位置至 6000 rpm |
| 积分非线性 | 典型 ±45″，定子联轴器无机械应力 |

## 上电读位置与运行时插值

上电时串行通道给出绝对位置。运行中，驱动器可以对正余弦通道继续细分。例如每周期做 12 位插值，每圈即有 1024 × 4096 个计数，等效 22 位。

这是接收端的插值算例。选驱动器先检查有无相应的模拟输入，不能仅凭 HIPERFACE 字样选 DSL 单电缆接口。

## 官方资料

[SFS/SFM60 产品手册 8013671 · 第 2–5 页](https://www.sick.com/media/docs/1/21/721/product_information_sfs_sfm60_motor_feedback_system_rotary_hiperface%C2%AE_en_im0054721.pdf)
