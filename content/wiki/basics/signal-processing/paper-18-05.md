{
  "title": "频谱积分应读取哪个时刻",
  "description": "清华大学 2022 年 · 第一题第5小题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-18/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

三角波从 \((-1,0)\) 升到 \((1,2)\) 再降至 \((3,0)\)，求全频谱积分。

<div class="solve-flow" aria-label="推导顺序"><span>定位时间原点</span><span>读高度一</span><span>乘二圆周率</span></div>

## 原理与推导

在傅里叶逆变换里令时间为零，所有相位因子都归一。图中零时刻在上升边中点，高度为一。

\[
\int_{-\infty}^\infty F(j\omega)d\omega=2\pi f(0).
\]

## 结论与核对

选 A，\(2\pi\)。三角形面积四给的是零频值，不能代替时域零点。

---

[← 上一问](/wiki/basics/signal-processing/paper-18-04/)　[全卷目录](/wiki/basics/signal-processing/paper-18/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-18-06/)
