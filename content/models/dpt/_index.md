---
title: DPT
description: 一套中空磁编码器读取两个轴的位置，每轴 24 位，标称精度 ±0.01°。
wiki: true
wiki_type: model
catalog_type: 旋转磁编
catalog_form: 编码模块
wiki_rank: 829
lastmod: '2026-12-22'
related_companies:
- 金钢科技
search_aliases:
- KingKong
- 双编码器
- 双轴
official_url: https://kingkong.tech/encoder/DPT
model_card: true
---

## 核心参数

| 参数 | 数值与适用条件 |
| --- | --- |
| 单圈分辨率 | 每轴 24 位 |
| 绝对精度 | 每轴 ±0.01°，约 ±36″ |
| 感应方式 | 图案式磁环，多霍尔采样 |
| 转速 | 当前产品页标示 ≥20000 rpm，需核版本 |

## 两个轴分别标定

多个霍尔元件测量磁环的空间磁场分布，再用各自的标定数据解出角度。装在减速关节两侧时，两个角度分别描述输入轴和输出轴，各有独立的零点。

v0.5 手册列 8000 rpm。产品页同时出现单侧径向宽度 7.5 mm 与间隙 7 mm 两个标注。结构设计应以所选内径和固定方式的尺寸图为准，转速按同一版手册核实。

## 官方资料

[DPT 双轴编码器产品页](https://kingkong.tech/encoder/DPT)

[DPT 磁双编码器手册 v0.5](https://kingkong.tech/files/DPT%E7%A3%81%E5%8F%8C%E7%BC%96%E7%A0%81%E5%99%A8%E6%95%B0%E6%8D%AE%E6%89%8B%E5%86%8Cv0.5.pdf)
