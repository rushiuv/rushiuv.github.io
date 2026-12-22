---
title: HMG10P-B EtherCAT
description: 重载磁式绝对编码器，13 位圈内位置与 16 位多圈计数通过 EtherCAT 读取。
wiki: true
wiki_type: model
catalog_type: 旋转磁编
catalog_form: 完整编码器
wiki_rank: 846
lastmod: '2026-12-22'
related_companies:
- 堡盟
search_aliases:
- Baumer
- HMG10P
- HMG10P-B
official_url: https://www.baumer.com/us/en/product-overview/rotary-encoders-angle-sensors/heavyduty-encoders-absolute/hmg10p-pmg10p/design-105-mm-hollow-shaft-or-cone-shaft-/hmg10p-b---ethercat/p/37005
model_card: true
interface_terms: "EtherCAT"
---

## 核心参数

| 参数 | 数值与适用条件 |
| --- | --- |
| 单圈分辨率 | 13 位，8192 个位置 |
| 多圈位数 | 16 位，65536 圈 |
| 接口 | EtherCAT |
| 供电 | 10–30 V |
| 启动时间 | 上电初始化 ≤500 ms |

## 启动时先确认总线数据有效

一圈分成 8192 格，每格约 0.04395°。即使把圈数和角度映射成一个连续整数，轴转一圈仍只增加 8192 个单位。

上电后，主站应等设备完成初始化、过程数据有效再启用位置环。同系列其他总线版本需要各自的设备描述文件。

## 官方资料

[堡盟产品页 37005 · EtherCAT 版本](https://www.baumer.com/us/en/product-overview/rotary-encoders-angle-sensors/heavyduty-encoders-absolute/hmg10p-pmg10p/design-105-mm-hollow-shaft-or-cone-shaft-/hmg10p-b---ethercat/p/37005)
