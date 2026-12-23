---
title: "FOC 电角度延迟"
description: "把转速、极对数和反馈总延时换算成机械角与电角度滞后。"
weight: 3
layout: "lab-tool"
instrument: "latency"
---

机械滞后角 = 6 × 转速（rpm）× 延时（秒）。再乘极对数得到电角滞后。图中按匀速、无预测补偿计算未折回的幅值。把读角、传输、计算与输出生效的时间按同一时基合计，避免把数据更新周期重复加到总延时里。

[反馈与采样时刻 →](/wiki/basics/foc/timing/)
