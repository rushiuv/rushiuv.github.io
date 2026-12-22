---
title: SAR58K24
description: 无轴承反射式光编，外径 58 mm，单圈最高 24 位，可选同步或异步串行。
wiki: true
wiki_type: model
catalog_type: 旋转光编
catalog_form: 编码模块
wiki_rank: 823
lastmod: '2026-12-22'
related_companies:
- 荣德
search_aliases:
- Roundss
- 长春荣德光学
- SAR58
official_url: https://www.roundssencoder.com/download.asp
model_card: true
interface_terms: "同步 SSI、BiSS-C，异步可选 RS485 等"
datasheet_url: https://www.roundssencoder.com/news_images/20260603114425617.pdf
datasheet_label: 查看数据手册
---

## 核心参数

| 参数 | 数值与适用条件 |
| --- | --- |
| 单圈分辨率 | 10–24 位 |
| 绝对精度 | 24 位档 ±40″ |
| 转速 | 最高 3000 rpm |
| 安装 | 高 9 mm，轴径 10–24 mm |
| 接口 | 同步 SSI、BiSS-C，异步可选 RS485 等 |
| 工作温度 | −40 至 65 °C |

## 24 位帧能否每秒发送 2000 次

反射读头接收码盘返回的光。24 位档的码步约 0.077″，而整圈精度限值为 ±40″。两者分别决定输出能分几格和实际角度允许偏多少。

按 RS485 定时发送格式，17–24 位位置占三个字节，加上两字节帧头和一字节校验，8N1 每帧需要 60 位。115200 波特下理论上限为 1920 帧/秒。需要 2 kHz 时，应另核接口和发送模式。

## 官方资料

[分体绝对式编码器说明书 · PDF 第 2–5 页](https://www.roundssencoder.com/news_images/20260603114425617.pdf)
