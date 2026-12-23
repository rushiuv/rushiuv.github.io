{
  "title": "周期信号相乘为何得到系数卷积",
  "description": "北京工业大学 2021 · 信号与系统 · 题册第 12 页 · 原题 23 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-01/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

两个周期为 \(T\) 的信号分别有指数级数系数 \(X_k,Y_k\)。证明它们的乘积在第 \(k\) 次谐波上的系数为两列系数的卷积。

<div class="solve-flow" aria-label="推导顺序"><span>谐波两两相乘</span><span>下标相加</span><span>筛选和为目标的组合</span><span>累加系数</span></div>

## 原理与推导

记基频为 \(\Omega=2\pi/T\)。一支 \(p\) 次谐波乘一支 \(q\) 次谐波，指数的相位相加，落在 \(p+q\) 次。将乘积乘 \(e^{-jk\Omega t}\) 后在一周期取平均，只有 \(p+q=k\) 的组合可以留下。

\[
Z_k=\sum_{q=-\infty}^\infty X_{k-q}Y_q
\]

有限级数直接成立，周期平方可积信号也可由有限部分和取极限。

## 结论与核对

让两路都取余弦。正负一次交叉产生两份四分之一的直流，同号配对各产生一份四分之一的二次谐波，与倍角公式一致。

---

北京工业大学 2021 · 信号与系统 · 题册第 12 页 · 原题 23 · 条件重述。本卷参考解见答案册 PDF 第 2–7 页。

[← 上一问](/wiki/basics/signal-processing/paper-01-29/)　[全卷目录](/wiki/basics/signal-processing/paper-01/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-01-31/)
