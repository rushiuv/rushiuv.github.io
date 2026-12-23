{
  "title": "初值决定极零图的比例因子",
  "description": "四川大学 2020 年 · 第五题第1小题(a)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-20/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

系统零点在原点，极点在 \(-1\pm j\sqrt2\)，已知 \(h(0^+)=2\)，求系统函数。

<div class="solve-flow" aria-label="推导顺序"><span>零点写分子</span><span>极点写分母</span><span>初值定增益</span></div>

## 原理与推导

零点决定分子含 \(s\)，共轭极点组成 \((s+1)^2+2\)。正时间初值不为零，对应这里的右边展开。用初值定理确定最高次系数之比。

## 结论与核对

\[
H(s)=\frac{2s}{s^2+2s+3}
\]

分母常数为 \(1+2=3\)，不可把虚部直接相加。

---

[← 上一问](/wiki/basics/signal-processing/paper-20-27/)　[全卷目录](/wiki/basics/signal-processing/paper-20/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-20-29/)
