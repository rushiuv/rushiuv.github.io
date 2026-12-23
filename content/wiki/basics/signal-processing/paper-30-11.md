{
  "title": "把串联卷积和并联加减放在正确位置",
  "description": "中国石油大学 2021 年 · 第一题第10小题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-30/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

离散 LTI 系统上路先过 \(h_1\)，分路后用 \(h_2\) 的输出减去串联 \(h_3,h_4\) 的输出。另有独立的 \(h_5\) 支路与之相加。求总单位响应。

<div class="solve-flow" aria-label="推导顺序"><span>沿路径找串联</span><span>按符号合并</span><span>补独立支路</span></div>

## 原理与推导

让单位样值进入系统，串联意味着前一块的响应继续与下一块卷积。两条相减路径共用 \(h_1\)，可把它提到括号外。第五块直接接输入，不经过第一块。

## 结论与核对

\[
h=h_1*(h_2-h_3*h_4)+h_5
\]

星号表示离散卷积。令上路为零时应只剩 \(h_5\)。

---

[← 上一问](/wiki/basics/signal-processing/paper-30-10/)　[全卷目录](/wiki/basics/signal-processing/paper-30/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-30-12/)
