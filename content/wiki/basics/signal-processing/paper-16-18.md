{
  "title": "总传函恒定是否保证子系统稳定",
  "description": "南昌大学 2021 · 信号与系统 · 题册第 74 页 · 原题 15(2) · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-16/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

正反馈系统总增益二，反馈子系统 \(H_2=(s+3+k)/[2(s+3-k)]\)，按因果实现求稳定范围。

<div class="solve-flow" aria-label="推导顺序"><span>定位子系统极点</span><span>检查左半平面</span><span>排除临界值</span></div>

## 原理与推导

子系统的极点是 \(k-3\)，因此其自然模态为 \(e^{(k-3)t}\)。要使冲激响应尾部绝对可积，极点实部须严格为负。

\[
k<3
\]

## 结论与核对

\(k=0\) 时极零相消为常数也在范围内。总传函的代数消去不能保证内部每个支路均稳定。

---

南昌大学 2021 · 信号与系统 · 题册第 74 页 · 原题 15(2) · 条件重述。本卷参考解见答案册 PDF 第 83–88 页。

[← 上一问](/wiki/basics/signal-processing/paper-16-17/)　[全卷目录](/wiki/basics/signal-processing/paper-16/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-16-19/)
