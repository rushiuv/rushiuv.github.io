{
  "title": "整数谱线调制后如何重合",
  "description": "中国石油大学 2021 年 · 第五题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-30/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

把 \(\sum_{n=-\infty}^\infty e^{jnt}\) 乘 \(2\cos t\)，再经通带 \(|\omega|<1.5\) 内增益为 \(e^{-j\pi\omega/3}\)、带外为零的系统，求零状态输出。

<div class="solve-flow" aria-label="推导顺序"><span>谱线左右各移一格</span><span>重合加倍</span><span>取三条谱线</span><span>合并共轭对</span></div>

## 原理与推导

在广义函数意义下，乘 \(e^{jt}+e^{-jt}\) 使整数谱线各向左右搬一格。两列仍覆盖所有整数，每个频率的复系数变为 2。通带只留负一、零、正一，线性相位相当于延迟 \(\pi/3\)。

## 结论与核对

\[
y=2+2e^{j(t-\pi/3)}+2e^{-j(t-\pi/3)}=2+4\cos(t-\pi/3)
\]

正负一的谱线仍随时间振荡，不能只保留相移角。

---

[← 上一问](/wiki/basics/signal-processing/paper-30-18/)　[全卷目录](/wiki/basics/signal-processing/paper-30/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-30-20/)
