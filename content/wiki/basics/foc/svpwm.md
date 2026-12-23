---
title: "逆变换和 SVPWM 把二维电压写进定时器"
weight: 4
description: "从期望电压算出三路 PWM 占空比，看看母线电压如何限制输出。"
layout: "foc-lesson"
foc: true
aliases: ["/topics/foc/svpwm/"]
stage: "从电机到旋转磁场"
lastmod: '2026-12-14'
---

**台架示例。** 12 V 台架上，某个开关点一周期有三成时间在母线高电平，理想平均值约 3.6 V。相与相之间的电压要用两个开关点作差；例如 30% 与 60% 两相之间的平均差是 -3.6 V。

到这里已经知道电机应该朝哪里出力。接下来要把这条命令送给三相桥。MCU 无法叫 MOS 管输出连续的 6 V，它可以改开关导通比例，让绕组在一小段时间里得到等效的平均电压。计算顺序是先把转子坐标电压转回三相，再为三个桥臂求占空比。

电流 PI 最终发出的是 \(v_d,v_q\)，经逆 Park、逆 Clarke 得到三相参考 \(v_a,v_b,v_c\)。最简单的正弦 PWM 用 \(D_i=1/2+v_i/V_{\mathrm{dc}}\)，内切圆半径是 \(V_{\mathrm{dc}}/2\)。在理想两电平桥的线性范围内，等效居中 SVPWM 可给三相加同一共模

$$
v_0=-\tfrac12(\max(v_a,v_b,v_c)+\min(v_a,v_b,v_c)),\qquad
D_i=\tfrac12+(v_i+v_0)/V_{\mathrm{dc}}.
$$

从几何上看，六个非零开关电压向量组成正六边形，两个零向量落在原点。一个 PWM 周期用相邻有功向量和零向量按时间合成平均值。居中共模把最高和最低占空比放在 50% 两侧等距。在线性完整圆内有 \(\lVert v_{\alpha\beta}\rVert\le V_{\mathrm{dc}}/\sqrt3\)，实际还需给死区、最小脉宽和 ADC 留余量。先按矢量幅值限幅，再做共模，避免逐相独立削顶引起矢量旋转；若采样窗口进一步压缩了可用占空比，需把实际可实现电压反馈给抗饱和。

<figure><a href="/images/foc/svpwm.webp" aria-label="查看大图，空间矢量与 24 V 占空比算例。"><img loading="lazy" src="/images/foc/svpwm.webp" alt="空间矢量与 24 V 占空比算例。"></a><figcaption>空间矢量与 24 V 占空比算例。</figcaption></figure>

**手算检查。** 取 \(v_d=0\)、\(v_q=6\ \mathrm V\)、\(\theta_e=30^\circ\)，逆变换得到 \(v_{abc}=(-3,6,-3)\ \mathrm V\)，共模 \(v_0=-1.5\ \mathrm V\)。在 24 V 母线下，占空比为 31.25%、68.75%、31.25%，\(v_{ab}=-9\ \mathrm V\)。实测用合适的电压探测条件核对门极死区和占空比；控制器实际写入方向要与定时器计数方式、有效电平定义一致。
