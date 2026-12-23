{
  "title": "从极点距离读出低频增强",
  "description": "清华大学 2022 年 · 第四题(4)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-18/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

分析 \(H=2/[s(s+1)(s+2)]\) 的幅频趋势。

<div class="solve-flow" aria-label="推导顺序"><span>低频积分增强</span><span>两折点</span><span>高频三次衰减</span></div>

## 原理与推导

将虚轴上的频率点到零、负一、负二三个极点的距离相乘，得到非零频率下的形式幅值

\[
\frac2{|\omega|\sqrt{1+\omega^2}\sqrt{4+\omega^2}}.
\]

 没有有限零点抵消分母。

## 结论与核对

随绝对频率增加单调下降，高频按三次反比减弱。零频发散，因此只有低通趋势，不是直流增益有限的稳定低通。

---

[← 上一问](/wiki/basics/signal-processing/paper-18-38/)　[全卷目录](/wiki/basics/signal-processing/paper-18/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-18-40/)
