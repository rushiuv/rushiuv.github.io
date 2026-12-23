{
  "title": "正负交替采样的双边三角谱",
  "description": "厦门大学 2020 年 · 第6题(1)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-19/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

输入谱为顶点 \((0,1)\)、底边 \([-\omega_m,\omega_m]\) 的三角形。冲激列间隔 \(T_s<\pi/(2\omega_m)\)，权重为 \((-1)^n\)。令 \(a=\pi/T_s\)，滤波通带 \(a<|\omega|<3a\)，画采样与输出频谱。

![正负交替采样的双边三角谱](/images/signal819/papers/paper-19-12.svg)

<div class="solve-flow" aria-label="推导顺序"><span>普通采样</span><span>平移半个谱周期</span><span>通带截出四半片</span></div>

## 原理与推导

交替符号等于在每个采样点乘 \(e^{jat}\)，使原本间距 \(2a\) 的各副本统一右移 \(a\)。

\[
F_p(\omega)=\frac1{T_s}\sum_kF(\omega-(2k+1)a)
\]

## 结论与核对

在所有奇数倍 \(a\) 处画峰高 \(1/T_s\) 的完整三角形。滤波后只剩 \(a,-3a\) 的右半和 \(-a,3a\) 的左半。

---

[← 上一问](/wiki/basics/signal-processing/paper-19-11/)　[全卷目录](/wiki/basics/signal-processing/paper-19/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-19-13/)
