{
  "title": "由冲激响应还原微分方程",
  "description": "北京交通大学 2017 · 信号与系统 · 题册第 21 页 · 原题 三4(2) · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-03/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

已知 \(h(t)=(3e^{-t}-2e^{-3t})u(t)\)，建立输入输出微分方程。

<div class="solve-flow" aria-label="推导顺序"><span>指数相加</span><span>通分交叉相乘</span><span>幂次变导数</span></div>

## 原理与推导

变换两项并通分，有 \(Y/X=(s+7)/(s^2+4s+3)\)。将分母移至输出端，零状态下乘 \(s\) 对应求一次导数，乘平方对应二次导数。

\[
y''+4y'+3y=x'+7x.
\]

## 结论与核对

分子一次所以右边不能漏掉 \(x'\)。常值输入的稳态增益 \(7/3\) 与冲激响应积分一致。

---

北京交通大学 2017 · 信号与系统 · 题册第 21 页 · 原题 三4(2) · 条件重述。本卷参考解见答案册 PDF 第 11–18 页。

[← 上一问](/wiki/basics/signal-processing/paper-03-28/)　[全卷目录](/wiki/basics/signal-processing/paper-03/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-03-30/)
