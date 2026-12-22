---
title: EAM48
description: 多圈光学反馈。N5 和 I5 后缀分别对应 NRZ 与 BiSS-C，接收电路不同。
wiki: true
wiki_type: model
catalog_type: 旋转光编
catalog_form: 完整编码器
wiki_rank: 821
lastmod: '2026-12-22'
related_companies:
- 宜科
search_aliases:
- ELCO
- EAM48P9T
official_url: https://www.elcoautomation.com.cn/product/list_35.html
model_card: true
interface_terms: "N5 为 RS485，I5 为 RS422"
datasheet_url: https://www.elcoautomation.com.cn/upload/contents/2025/11/692562d437db3.pdf
datasheet_label: 查看数据手册
---

## 核心参数

| 参数 | 数值与适用条件 |
| --- | --- |
| 单圈分辨率 | N5 有 23 位版，I5 为 25 位 |
| 多圈位数 | 16 位 |
| 供电 | 5 V，无负载电流 ≤200 mA |
| 接口 | N5 为 RS485，I5 为 RS422 |
| 绝对精度 | N5 的 16/23 版本 ±80″ |
| 重复精度 | N5 的 16/23 版本 ±5″ |
| 通信 | N5 为 2.5 或 5 MHz，I5 时钟最高 10 MHz |

## 读懂订货码里的 16/25

前面的 16 记录整圈，后面的 25 描述圈内位置。I5 版把时钟与数据分成两对差分线，码值更新时间随分辨率变化，手册给出 ≤10 µs。系统延迟还包括读帧与控制器处理。

第 73 页 N5 的标题和订货码为 25 位，电气表却列 23 位。该版的分辨率与精度组合应向厂家核实。第 74 页 I5 的订货码与电气表一致。

## 官方资料

[编码器样册 · PDF 第 72–74 页](https://www.elcoautomation.com.cn/upload/contents/2025/11/692562d437db3.pdf)
