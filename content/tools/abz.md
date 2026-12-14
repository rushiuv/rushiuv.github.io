---
title: "ABZ 频率与最高转速"
description: "用每圈线数、单相信号带宽和接收端计数上限，找出先到的限制。"
weight: 4
layout: "lab-tool"
instrument: "abz"
---

P 是每圈 A 相的完整周期数。A、B 各自频率为 P × rpm / 60，四倍频计数率是它的 4 倍。Z 按每圈一次。两项限值分别换算成 rpm 后取小值。结果只覆盖信号链，实际还受机械额定转速、传感器跟踪能力、脉宽和相位误差限制。

[编码器输出接口 →](/wiki/basics/interfaces/)
