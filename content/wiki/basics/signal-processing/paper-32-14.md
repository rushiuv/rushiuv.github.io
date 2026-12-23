{
  "title": "余弦相乘为何只看相邻谐波",
  "description": "重庆邮电大学 2021 · 信号与系统 · 题册第 137 页 · 原题 11 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-32/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

周期信号的指数级数系数为 \(F_n\)，基频为 \(\omega_0\)。证明乘上 \(\cos\omega_0t\) 后第 \(n\) 项是左右邻项均值。

<div class="solve-flow" aria-label="推导顺序"><span>余弦两支</span><span>各移一格</span><span>锁定目标谐波</span><span>邻项求平均</span></div>

## 原理与推导

把余弦展开成正负一次谐波，各占一半。原来的第 \(k\) 项分别被搬到 \(k+1\) 和 \(k-1\)。反过来看目标位置 \(n\)，它只接收来自 \(n-1\) 与 \(n+1\) 的两份。

\[
F_{1,n}=\tfrac12(F_{n-1}+F_{n+1})
\]

## 结论与核对

令原信号为同频余弦，零次项便是两个二分之一再取平均，得到二分之一，与平方余弦的周期平均相符。

---

重庆邮电大学 2021 · 信号与系统 · 题册第 137 页 · 原题 11 · 条件重述。本卷参考解见答案册 PDF 第 183–188 页。

[← 上一问](/wiki/basics/signal-processing/paper-32-13/)　[全卷目录](/wiki/basics/signal-processing/paper-32/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-32-15/)
