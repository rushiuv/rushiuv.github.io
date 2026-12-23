{
  "title": "右边指数与阶跃卷积",
  "description": "福州大学 2021 年 · 第三题第1小题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-07/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

\(f_1=e^{-\alpha t}u(t),f_2=u(t)\)，\(\alpha>0\)。求 \(f_1*f_2\)。

<div class="solve-flow" aria-label="推导顺序"><span>确定重叠</span><span>积分到当前</span><span>逼近总面积</span></div>

## 原理与推导

积分中的第一项要求 \(\tau\ge0\)，第二项要求 \(\tau\le t\)。只有 \(t\ge0\) 才有重叠，阶跃让已出现的指数面积全部保留。

\[
y(t)=u(t)\int_0^te^{-\alpha\tau}d\tau=\frac{1-e^{-\alpha t}}{\alpha}u(t)
\]

## 结论与核对

初值零，终值 \(1/\alpha\)。对结果求导应还原原指数，这也是检验卷积的方法。

---

[← 上一问](/wiki/basics/signal-processing/paper-07-09/)　[全卷目录](/wiki/basics/signal-processing/paper-07/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-07-11/)
