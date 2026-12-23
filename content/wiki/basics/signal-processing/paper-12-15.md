{
  "title": "可变上限积分的线性",
  "description": "华北电力大学 2021 · 信号与系统 · 题册第 57 页 · 原题 二5(1) · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-12/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

检验 \(y(t)=\int_{-\infty}^{5t}f(v)dv\) 的线性。

<div class="solve-flow" aria-label="推导顺序"><span>相同上限</span><span>分拆积分</span><span>权重不变</span></div>

## 原理与推导

上限依赖时钟，不随输入幅度改变，因此对任意常数 \(a,b\)，积分 \(af+bg\) 时可拆为两项，且两项积分边界完全相同。

\[
S[af+bg]=aS[f]+bS[g].
\]

## 结论与核对

线性成立。若改成输入决定上限，通常就不能这样分拆。

---

华北电力大学 2021 · 信号与系统 · 题册第 57 页 · 原题 二5(1) · 条件重述。本卷参考解见答案册 PDF 第 62–68 页。

[← 上一问](/wiki/basics/signal-processing/paper-12-14/)　[全卷目录](/wiki/basics/signal-processing/paper-12/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-12-16/)
