{
  "title": "正反馈分母的稳定检查",
  "description": "清华大学 2022 年 · 第三题(2)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-18/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

二阶结构分母为 \(1-a_1z^{-1}-a_2z^{-2}\)。取 \(a_1=-1,a_2=2\)，前馈依次为一、二、一。判断稳定性。

<div class="solve-flow" aria-label="推导顺序"><span>代入系数</span><span>核对相消</span><span>单位圆有极点</span></div>

## 原理与推导

同乘 \(z^2\) 后有

\[
H=\frac{(z+1)^2}{z^2+z-2}=\frac{(z+1)^2}{(z+2)(z-1)}.
\]

 极点负二在单位圆外，正一正好在圆上，分子没有消去任何极点。

## 结论与核对

因果系统不稳定。即使允许非因果展开，单位圆上的极点也排除了绝对可和。

---

[← 上一问](/wiki/basics/signal-processing/paper-18-33/)　[全卷目录](/wiki/basics/signal-processing/paper-18/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-18-35/)
