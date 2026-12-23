{
  "title": "两极点外侧的右边响应",
  "description": "北京工业大学 2021 · 信号与系统 · 题册第 13 页 · 原题 26(1a) · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-01/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

令 \(q=z^{-1}\)，\(H=(1+q)^2/[(1-q/2)(1-q)]\)。先求 \(|z|>1\) 时的冲激响应。

<div class="solve-flow" aria-label="推导顺序"><span>同次长除</span><span>拆成两极点</span><span>两项都向右</span><span>加直接项</span></div>

## 原理与推导

分子分母同次，先长除得到 2，再比较常数和一次项。

\[
H=2+\frac8{1-q}-\frac9{1-q/2}
\]

外区允许两项都按 \(q\) 展开，常数 2 还要单独变成单位样值。

\[
h[n]=2\delta[n]+(8-9\cdot2^{-n})u[n]
\]

## 结论与核对

第零拍为 \(2+8-9=1\)，等于无穷远处的系统函数值。若漏了直接项，首样点会错。

---

北京工业大学 2021 · 信号与系统 · 题册第 13 页 · 原题 26(1a) · 条件重述。本卷参考解见答案册 PDF 第 2–7 页。

[← 上一问](/wiki/basics/signal-processing/paper-01-34/)　[全卷目录](/wiki/basics/signal-processing/paper-01/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-01-36/)
