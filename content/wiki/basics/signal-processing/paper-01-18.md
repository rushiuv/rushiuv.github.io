{
  "title": "从外侧收敛域读出因果序列",
  "description": "北京工业大学 2021 · 信号与系统 · 题册第 10 页 · 原题 17 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-01/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

求 \(X(z)=1/(1-0.5z^{-1})\) 在 \(|z|>0.5\) 下的逆变换。

<div class="solve-flow" aria-label="推导顺序"><span>外侧收敛</span><span>展开负幂</span><span>读出右边序列</span></div>

## 原理与推导

给定区域使 \(0.5z^{-1}\) 的模小于 1，可以按这个量展开。每多乘一次，序号就往未来推一拍，系数缩小一半。

\[
X(z)=1+0.5z^{-1}+0.25z^{-2}+\cdots
\]

## 结论与核对

\(x[n]=0.5^nu[n]\)。把前三项代回 \(x[n]-0.5x[n-1]\)，只在原点留下单位样值。

---

北京工业大学 2021 · 信号与系统 · 题册第 10 页 · 原题 17 · 条件重述。本卷参考解见答案册 PDF 第 2–7 页。

[← 上一问](/wiki/basics/signal-processing/paper-01-17/)　[全卷目录](/wiki/basics/signal-processing/paper-01/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-01-19/)
