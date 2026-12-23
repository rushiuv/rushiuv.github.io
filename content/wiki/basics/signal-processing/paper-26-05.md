{
  "title": "带通系统对低频正弦的相移",
  "description": "西南交通大学 2021 年 · 第一题第5小题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-26/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

\(H(j\omega)=j\omega/(6-\omega^2+5j\omega)\)，输入 \(10\cos t\)，求稳态输出。

<div class="solve-flow" aria-label="推导顺序"><span>代入一弧度每秒</span><span>复数化简</span><span>叠加幅相</span></div>

## 原理与推导

在 \(\omega=1\) 代入得 \(H(j)=j/(5+5j)=(1+j)/10\)。模为 \(\sqrt2/10\)，相位为正 45°。系统对复指数的作用只改变幅度和初相。

## 结论与核对

选 A，

\[
y(t)=\sqrt2\cos(t+\pi/4)
\]

分母相角 45° 要从分子的 90° 中减掉。

---

[← 上一问](/wiki/basics/signal-processing/paper-26-04/)　[全卷目录](/wiki/basics/signal-processing/paper-26/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-26-06/)
