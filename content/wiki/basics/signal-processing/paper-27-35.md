{
  "title": "两个衰减模态与稳定性",
  "description": "长安大学 2021 年 · 第四题第4小题(2)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-27/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

因果系统 \(H(z)=z(z-0.65)/[(z-0.3)(z-0.5)]\)，求单位样值响应并判断稳定性。

![两个衰减模态与稳定性](/images/signal819/papers/paper-27-35.svg)

<div class="solve-flow" aria-label="推导顺序"><span>分式拆分</span><span>确定右边序列</span><span>检查单位圆</span></div>

## 原理与推导

把 \(H/z\) 拆为两个一阶分式。在两极点分别代入去因子后的式子得到 \(1.75,-0.75\)。因果条件要求取右边序列，收敛域为 \(|z|>0.5\)。

## 结论与核对

\[
h[k]=(1.75\cdot0.3^k-0.75\cdot0.5^k)u[k]
\]

两项均绝对可和，系统稳定，首样值为 1。

---

[← 上一问](/wiki/basics/signal-processing/paper-27-34/)　[全卷目录](/wiki/basics/signal-processing/paper-27/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-27-36/)
