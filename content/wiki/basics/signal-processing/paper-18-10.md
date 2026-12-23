{
  "title": "单点卷积的正负面积",
  "description": "清华大学 2022 年 · 第一题第10小题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-18/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

三角 \(x\) 经过 \((0,0),(1,1),(2,0)\)。\(h\) 在零至二为二，二至四为负一，其余零。求卷积在三的值。

<div class="solve-flow" aria-label="推导顺序"><span>翻移到三</span><span>左面积乘负一</span><span>右面积乘二</span></div>

## 原理与推导

仅需看 \(0\le\tau\le2\)。翻移后 \(h(3-\tau)\) 在前半段为负一，后半段为二。三角左右各有面积二分之一，故

\[
y(3)=-1/2+2/2=1/2.
\]

## 结论与核对

负权重乘的是三角左半边。先找到翻移后的断点 \(\tau=1\) 再积分，不必求整条卷积。

---

[← 上一问](/wiki/basics/signal-processing/paper-18-09/)　[全卷目录](/wiki/basics/signal-processing/paper-18/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-18-11/)
