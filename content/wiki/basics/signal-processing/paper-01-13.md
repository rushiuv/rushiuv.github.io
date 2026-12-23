{
  "title": "两个卷积因子同时压缩",
  "description": "北京工业大学 2021 · 信号与系统 · 题册第 9 页 · 原题 13 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-01/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

已知 \(y=x*h\) 且非负时间上 \(y(t)=e^{-t}\)。求 \(x(2t)*h(2t)\) 在非负时间的值。

<div class="solve-flow" aria-label="推导顺序"><span>两路压缩</span><span>重叠区减半</span><span>积分换元</span><span>幅度也减半</span></div>

## 原理与推导

画出两条波形的重叠区，横向压缩一半时，重叠区的宽度也减半。把这个变化写进积分，令 \(v=2\tau\)。

\[
\int x(2\tau)h(2t-2\tau)d\tau=\tfrac12 y(2t)
\]

这里积分遍历整条实轴，系数来自微元的变化。

## 结论与核对

得到 \(\tfrac12 e^{-2t}\)。若原输出因果，完整表达式再乘 \(u(t)\)。仅把时间替换成两倍会多算一倍面积。

---

北京工业大学 2021 · 信号与系统 · 题册第 9 页 · 原题 13 · 条件重述。本卷参考解见答案册 PDF 第 2–7 页。

[← 上一问](/wiki/basics/signal-processing/paper-01-12/)　[全卷目录](/wiki/basics/signal-processing/paper-01/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-01-14/)
