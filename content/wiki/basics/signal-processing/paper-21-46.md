{
  "title": "调制时相位直线也要平移",
  "description": "天津大学 2021 年 · 第五题(2)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-21/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

\(X\) 为原点居中的实非负三角谱，支撑 \([-1,1]\)，求 \(e^{j2t}x(1-2t)\) 相位。

<div class="solve-flow" aria-label="推导顺序"><span>读出半秒延迟</span><span>频移两单位</span><span>直线过二</span></div>

## 原理与推导

写 \(1-2t=-2(t-1/2)\)，平移产生 \(e^{-j\omega/2}\)。调制使整个复谱变量换成 \(\omega-2\)，因此相位不是仅有原直线斜率。

## 结论与核对

\[
\phi=1-\omega/2,\quad0<\omega<4.
\]

 在二处过零，零幅频点相位未定义。

---

[← 上一问](/wiki/basics/signal-processing/paper-21-45/)　[全卷目录](/wiki/basics/signal-processing/paper-21/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-21-47/)
