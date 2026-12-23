{
  "title": "复合时间函数求导的频谱",
  "description": "清华大学 2022 年 · 第二题第1小题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-18/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

已知 \(f_1\) 的谱 \(F_1(\omega)\)，求 \(\frac{d}{dt}f_1(2t-1)\) 的谱。

<div class="solve-flow" aria-label="推导顺序"><span>时间压缩</span><span>延迟半秒</span><span>整体微分</span></div>

## 原理与推导

先写成 \(f_1(2(t-1/2))\)，尺度变换将频率变量除二、幅度除二，延迟半秒再乘线性相位。最后对整段波形微分。

## 结论与核对

\[
Y=\tfrac{j\omega}2 e^{-j\omega/2}F_1(\omega/2).
\]

 复合函数的链式因子已经包含在整体求导内，不要再乘一次二。

---

[← 上一问](/wiki/basics/signal-processing/paper-18-17/)　[全卷目录](/wiki/basics/signal-processing/paper-18/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-18-19/)
