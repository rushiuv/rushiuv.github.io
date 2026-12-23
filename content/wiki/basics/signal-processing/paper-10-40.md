{
  "title": "递推系数决定稳定区间",
  "description": "国防科技大学 2021 · 信号与系统 · 题册第 51 页 · 原题 六2 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-10/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

因果系统 \(y[n]-ay[n-1]=x[n]\)，讨论实数 \(a\) 对稳定性的影响。

<div class="solve-flow" aria-label="推导顺序"><span>一次激励</span><span>逐拍乘系数</span><span>检查绝对和</span></div>

## 原理与推导

单位样值触发后，首拍为一，其后连续乘 \(a\)。脉冲响应的绝对和是几何级数。

\[
\sum_{n=0}^\infty|a|^n=\frac1{1-|a|},\quad |a|<1
\]

## 结论与核对

仅在 \(-1<a<1\) 时稳定。边界正一会持续累加，负一会交替而不衰减，均不能绝对求和。

---

国防科技大学 2021 · 信号与系统 · 题册第 51 页 · 原题 六2 · 条件重述。本卷参考解见答案册 PDF 第 53–57 页。

[← 上一问](/wiki/basics/signal-processing/paper-10-39/)　[全卷目录](/wiki/basics/signal-processing/paper-10/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-10-41/)
