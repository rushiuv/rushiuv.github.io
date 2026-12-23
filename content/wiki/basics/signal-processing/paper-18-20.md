{
  "title": "两个余弦半波的相位跳变",
  "description": "清华大学 2022 年 · 第二题第3小题(1)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-18/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

信号由两个正余弦半波构成，中心在零和二，均宽二高一。求谱相位。

<div class="solve-flow" aria-label="推导顺序"><span>单瓣实谱</span><span>两瓣相加</span><span>识别符号翻转</span></div>

## 原理与推导

单个半波为 \(g=\cos(\pi t/2)\) 限于 \([-1,1]\)，积分得 \(G=\pi\cos\omega/[(\pi/2)^2-\omega^2]\)。两份相加给

\[
F=2e^{-j\omega}\cos\omega\,G.
\]

 实系数正负由分母决定。

## 结论与核对

非零谱处，\(|\omega|<\pi/2\) 时相位 \(-\omega\)，外侧加 \(\pi\) 后按整圈折回。零谱点没有相位，不能只写线性部分。

---

[← 上一问](/wiki/basics/signal-processing/paper-18-19/)　[全卷目录](/wiki/basics/signal-processing/paper-18/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-18-21/)
