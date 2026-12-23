{
  "title": "整流后出现哪些谱线",
  "description": "国防科技大学 2021 · 信号与系统 · 题册第 50 页 · 原题 三3(2) · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-10/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

输入 \(\cos t\) 经过绝对值系统，求输出频率成分。

<div class="solve-flow" aria-label="推导顺序"><span>半周期重复</span><span>基频加倍</span><span>全部偶次谐波</span></div>

## 原理与推导

每平移 \(\pi\)，余弦变号而绝对值相同，所以基角频率变成二。由偶函数余弦展开，正整数 \(k\) 对应的系数为

\[
a_k=\frac4\pi\frac{(-1)^{k+1}}{4k^2-1}
\]

这些系数均非零。

## 结论与核对

包含直流及 \(2,4,6,\ldots\) rad/s，双边谱还含对应负频率，赫兹值为 \(k/\pi\)。

---

国防科技大学 2021 · 信号与系统 · 题册第 50 页 · 原题 三3(2) · 条件重述。本卷参考解见答案册 PDF 第 53–57 页。

[← 上一问](/wiki/basics/signal-processing/paper-10-27/)　[全卷目录](/wiki/basics/signal-processing/paper-10/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-10-29/)
