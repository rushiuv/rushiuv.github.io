{
  "title": "升余弦脉冲能量",
  "description": "北京邮电大学 2021 年 · 第三题第2小题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-04/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

\(\omega>0\)，\(|t|\le\pi/\omega\) 时 \(x=(1+\cos\omega t)/2\)，窗外为零，求能量。

![升余弦脉冲能量](/images/signal819/papers/paper-04-17.svg)

<div class="solve-flow" aria-label="推导顺序"><span>波形平方</span><span>整周期取平均</span><span>乘窗宽</span></div>

## 原理与推导

能量累加幅度平方。展开后常数项为四分之一，余弦一次项整周期平均为零，平方项平均再贡献八分之一。故窗内平均平方为八分之三。

\[
E=\frac{2\pi}{\omega}\cdot\frac38=\frac{3\pi}{4\omega}
\]

## 结论与核对

角频率翻倍时，峰值不变而脉冲宽度减半，能量也应减半。

---

[← 上一问](/wiki/basics/signal-processing/paper-04-16/)　[全卷目录](/wiki/basics/signal-processing/paper-04/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-04-18/)
