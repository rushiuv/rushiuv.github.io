{
  "title": "由双指数响应恢复微分方程",
  "description": "南昌大学 2021 · 信号与系统 · 题册第 73 页 · 原题 一1 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-16/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

\(h(t)=\tfrac32(e^{-2t}+e^{-4t})u(t)\)，输入 \(x\)，输出 \(y\)。写系统微分方程。

<div class="solve-flow" aria-label="推导顺序"><span>指数转分式</span><span>通分</span><span>还原导数</span></div>

## 原理与推导

右边指数分别对应 \(1/(s+2)\) 和 \(1/(s+4)\)。通分得 \(H=(3s+9)/(s^2+6s+8)\)。分母作用于输出，分子作用于输入。

\[
y''+6y'+8y=3x'+9x
\]

## 结论与核对

右端含输入导数。以静态值核对，直流增益 \(9/8\) 正好等于冲激响应总面积。

---

南昌大学 2021 · 信号与系统 · 题册第 73 页 · 原题 一1 · 条件重述。本卷参考解见答案册 PDF 第 83–88 页。

[全卷目录](/wiki/basics/signal-processing/paper-16/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-16-02/)
