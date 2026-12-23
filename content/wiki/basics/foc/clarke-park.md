---
title: "Clarke 与 Park 从三路电流得到两个可控量"
weight: 3
description: "把三根相线里的电流投影到随转子旋转的两条轴上，分清励磁和出力。"
layout: "foc-lesson"
foc: true
aliases: ["/topics/foc/clarke-park/"]
stage: "从电机到旋转磁场"
lastmod: '2026-12-14'
---

**台架示例。** 假设转子电角为零，三根相线测到 +0.10、-0.05、-0.05 A，Clarke 得横向 0.10 A、纵向 0；Park 此时得到 d 轴 0.10 A、q 轴 0。若电流矢量没变而转子朝正方向转过电角 90 度，读数就变成 d 轴 0、q 轴 -0.10 A。变的是你看它的方向。

先看三个电流数：A 相是 4 A，B 相和 C 相都是 −2 A。它们不是三个同方向的推力，三组线圈在电机里指向不同方向。B、C 方向对称，两者的纵向效果抵消，留下横向效果。这就能用「横向多少、纵向多少」两个数说明三相的合力。Clarke 变换做的就是这个合成。

Park 再做一次换坐标：把横轴沿着转子 N 极方向放，把纵轴放在超前 90 度的位置。**电流和磁场本身没有转走，只是用跟转子一起转的两根轴读同一根箭头。** 沿转子方向的那部分叫 \(d\)，垂直方向叫 \(q\)。对本教程的表贴电机，调节 \(q\) 轴电流就能直接调节主要出力。

固定坐标轴 \(\alpha\) 指向 A 相。将 A、B、C 的轴摆在 \(0^\circ\)、\(120^\circ\)、\(240^\circ\)，把各相电流沿这些轴作矢量和。用 \(2/3\) 缩放，使平衡正弦三相的峰值等于二维矢量的模。前面 4 A、−2 A、−2 A 的例子，三相投到横轴是 4、1、1 A，相加得 6 A，乘 2/3 回到 4 A。这个系数统一读数的尺度，方向仍由两轴的比例决定。得到幅值不变的 Clarke 变换

$$
i_\alpha=\tfrac23(i_a-\tfrac12i_b-\tfrac12i_c),\qquad
i_\beta=\tfrac{\sqrt3}{3}(i_b-i_c).
$$

在 \(i_a+i_b+i_c=0\) 时，简化成 \(i_\alpha=i_a\)，\(i_\beta=(i_a+2i_b)/\sqrt3\)。这个简式要求两电流来自同一有效时刻。先进 ADC 的原始值要先在零电流时去偏置，再乘有符号增益和分流器比例，最后才送进变换。

<figure><a href="/images/foc/frames.webp" aria-label="查看大图，固定坐标与转子坐标下看到的是同一个电流矢量。"><img loading="lazy" src="/images/foc/frames.webp" alt="固定坐标与转子坐标下看到的是同一个电流矢量。"></a><figcaption>固定坐标与转子坐标下看到的是同一个电流矢量。</figcaption></figure>

转子磁链指向的轴叫 \(d\)，逆时针超前 \(90^\circ\) 的轴叫 \(q\)。矢量投影到这两个轴得到 Park 变换。逆变换恢复固定坐标

$$
\begin{aligned}
i_d&=i_\alpha\cos\theta_e+i_\beta\sin\theta_e,&
i_q&=-i_\alpha\sin\theta_e+i_\beta\cos\theta_e,\\
v_\alpha&=v_d\cos\theta_e-v_q\sin\theta_e,&
v_\beta&=v_d\sin\theta_e+v_q\cos\theta_e.
\end{aligned}
$$

从固定坐标到三相的逆 Clarke 为 \(v_a=v_\alpha\)，\(v_b=-v_\alpha/2+\sqrt3 v_\beta/2\)，\(v_c=-v_\alpha/2-\sqrt3 v_\beta/2\)。三相共模可由调制器另选。上述缩放下，平衡系统瞬时功率是 \(\tfrac32(v_di_d+v_qi_q)\)。若改用功率不变缩放，电流、转矩和 PI 的单位与数值应整套重算。

**手算检查。** \(i_{abc}=(4,-2,-2)\,\mathrm A\) 时，\(i_{\alpha\beta}=(4,0)\,\mathrm A\)；电角为 \(30^\circ\) 时，\(i_{dq}=(3.464,-2.000)\,\mathrm A\)。再用逆变换恢复原三相。\(q\) 的正负在这里就是最简单的单元测试，可以先排除相序、公式转置和度／弧度混用。
