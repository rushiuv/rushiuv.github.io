{
  "title": "全整数谐波梳乘余弦再低通",
  "description": "昆明理工大学 2021 · 信号与系统 · 题册第 67 页 · 原题 四2 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-14/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

\(f(t)=\sum_{n\in\mathbb Z}e^{jnt}\) 乘 \(\cos t\)，再通过 \(|\omega|<1.5\) 时为 \(e^{-j\pi\omega/3}\)、其余为零的滤波器。求时域输出。

<div class="solve-flow" aria-label="推导顺序"><span>整数谐波平移</span><span>每点相加为一</span><span>保留三项</span><span>合成余弦</span></div>

## 原理与推导

余弦把每个整数谐波向左右各移一格、幅度减半。任一整数位置都收到两份一半，系数仍为 1。低通只留 −1、0、1 三项，再分别乘相位因子。

## 结论与核对

\[
y(t)=1+2\cos(t-\pi/3)
\]

汇编只写出三条频谱线。题目要时域响应，还须把正负频率合为余弦。

---

昆明理工大学 2021 · 信号与系统 · 题册第 67 页 · 原题 四2 · 条件重述。本卷参考解见答案册 PDF 第 75–79 页。

[← 上一问](/wiki/basics/signal-processing/paper-14-23/)　[全卷目录](/wiki/basics/signal-processing/paper-14/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-14-25/)
