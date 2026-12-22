---
title: SFM60
description: 多圈 HIPERFACE 电机反馈，覆盖 4096 圈，过程通道每圈 1024 个正余弦周期。
wiki: true
wiki_type: model
catalog_type: 光学角度
catalog_form: 完整编码器
wiki_rank: 843
lastmod: '2026-12-22'
related_companies:
- 西克
search_aliases:
- SICK
- 施克
- HIPERFACE
official_url: https://www.sick.com/
model_card: true
interface_terms: "HIPERFACE"
datasheet_url: https://www.sick.com/media/docs/1/21/721/product_information_sfs_sfm60_motor_feedback_system_rotary_hiperface%C2%AE_en_im0054721.pdf
datasheet_label: 查看数据手册
---

## 核心参数

| 参数 | 数值与适用条件 |
| --- | --- |
| 多圈范围 | 4096 圈 |
| 绝对位置 | 总计 134217728 步 |
| 接口 | HIPERFACE |
| 转速 | 可靠产生绝对位置至 6000 rpm |
| 周期内非线性 | ±7″ |

## 从总步数拆出单圈数据

将总步数除以 4096 圈，每圈为 32768 步，即圈内 15 位加圈数 12 位。圈数范围增加了可追踪的行程，单圈字段仍按 15 位处理。

SFS60 与 SFM60 都有正余弦过程通道。替换时除了连接器和轴型，还需确认控制器能读取并保存多圈字段，尤其要检查跨零与重新上电。

## 官方资料

[SFS/SFM60 产品手册 8013671 · 第 2–5 页](https://www.sick.com/media/docs/1/21/721/product_information_sfs_sfm60_motor_feedback_system_rotary_hiperface%C2%AE_en_im0054721.pdf)
