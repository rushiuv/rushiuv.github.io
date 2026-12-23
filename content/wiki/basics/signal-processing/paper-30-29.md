{
  "title": "三点平均的零点与极点",
  "description": "中国石油大学 2021 年 · 第八题(3)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-30/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

求三点滑动平均 \(y[k]=(f[k]+f[k-1]+f[k-2])/3\) 的零极点。

<div class="solve-flow" aria-label="推导顺序"><span>改写正幂</span><span>求三次单位根</span><span>排除直流</span><span>数原点极点</span></div>

## 原理与推导

系统函数为 \((z^2+z+1)/(3z^2)\)。分子乘 \(z-1\) 可化为 \(z^3-1\)，因此零点是三次单位根中除 1 以外的两个。分子常数项非零，原点的分母因子无法消去。

## 结论与核对

\[
z_{0}=-1/2\pm j\sqrt3/2,\qquad z_p=0\ \text{二重}
\]

三个等间隔相量在零点频率上恰好合为零。

---

[← 上一问](/wiki/basics/signal-processing/paper-30-28/)　[全卷目录](/wiki/basics/signal-processing/paper-30/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-30-30/)
