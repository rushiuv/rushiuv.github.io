{
  "title": "冲激采样后的箭头权重",
  "description": "北京邮电大学 2021 年 · 第三题第3小题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-04/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

升余弦 \(x=(1+\cos\omega t)/2\) 限于 \(|t|\le\pi/\omega\)，\(\omega>0\)。画 \(x(t)\delta(t-\pi/(2\omega))\)。

![冲激采样后的箭头权重](/images/signal819/papers/paper-04-18.svg)

<div class="solve-flow" aria-label="推导顺序"><span>定位冲激</span><span>读取半高</span><span>加权箭头</span></div>

## 原理与推导

冲激只保留乘子在落点的数值。该点相位为 \(\pi/2\)，余弦为零，信号恰在半高处。

\[
y(t)=\tfrac12\delta(t-\pi/(2\omega))
\]

## 结论与核对

在正半轴相应位置画向上箭头并标二分之一，标的是积分权重。乘法取样与卷积平移的图形不同。

---

[← 上一问](/wiki/basics/signal-processing/paper-04-17/)　[全卷目录](/wiki/basics/signal-processing/paper-04/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-04-19/)
