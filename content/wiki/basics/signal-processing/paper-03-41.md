{
  "title": "把任意波形拆成冲激",
  "description": "北京交通大学 2017 · 信号与系统 · 题册第 23 页 · 原题 四3(1) · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-03/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

如何用连续时间单位冲激的加权叠加表示输入 \(x(t)\)？

<div class="solve-flow" aria-label="推导顺序"><span>波形切片</span><span>面积作为权重</span><span>积分重建</span></div>

## 原理与推导

用 \(\tau\) 标记原波形的每一个时刻，把该处的幅度乘极小区间宽度当作冲激面积，再令分割无限细。利用冲激抽取性质得到 

\[
x(t)=\int_{-\infty}^{\infty}x(\tau)\delta(t-\tau)d\tau.
\]

## 结论与核对

固定 \(t\) 时只有 \(\tau=t\) 有贡献。连续点逐点成立，含跳变时可按广义函数理解，不需要给冲激指定有限高度。

---

北京交通大学 2017 · 信号与系统 · 题册第 23 页 · 原题 四3(1) · 条件重述。本卷参考解见答案册 PDF 第 11–18 页。

[← 上一问](/wiki/basics/signal-processing/paper-03-40/)　[全卷目录](/wiki/basics/signal-processing/paper-03/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-03-42/)
