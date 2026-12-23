{
  "title": "因果条件下两个极点都要保留",
  "description": "广州大学 2021 · 信号与系统 · 题册第 45 页 · 原题 四2(2b) · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-09/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

给 \(H=1/[(s-2)(s+1)]\)，要求因果，求 \(h\)。

<div class="solve-flow" aria-label="推导顺序"><span>因果右展开</span><span>两指数相减</span><span>增长项占优</span></div>

## 原理与推导

因果性排除负时间支撑，故两个极点均作右边展开，公共收敛域为 \(\Re s>2\)。正二处留数 \(1/3\)，负一处为 \(-1/3\)。

## 结论与核对

\[
h=\tfrac13(e^{2t}-e^{-t})u(t).
\]

 正时间有增长项，因果但不稳定。零点右极限为零，符合分母比分子高两阶。

---

广州大学 2021 · 信号与系统 · 题册第 45 页 · 原题 四2(2b) · 条件重述。本卷参考解见答案册 PDF 第 45–52 页。

[← 上一问](/wiki/basics/signal-processing/paper-09-34/)　[全卷目录](/wiki/basics/signal-processing/paper-09/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-09-36/)
