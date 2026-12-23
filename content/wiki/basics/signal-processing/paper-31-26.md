{
  "title": "两级局部反馈的冲激响应",
  "description": "中南大学 2021 年 · 第八题(3)（1）",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-31/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

因果 \(H=1/[(s+2)(s+3)]\)，求单位冲激响应。

<div class="solve-flow" aria-label="推导顺序"><span>两个留数</span><span>右边指数</span><span>相减形成脉冲</span></div>

## 原理与推导

在负二处去掉第一因子后余下一，在负三处去掉第二因子后余下负一。因果响应选两个右边指数，相减得到

\[
h(t)=(e^{-2t}-e^{-3t})u(t)
\]

## 结论与核对

两项在零时刻正好抵消，随后先上升再回落。零点处的右导数为一。

---

[← 上一问](/wiki/basics/signal-processing/paper-31-25/)　[全卷目录](/wiki/basics/signal-processing/paper-31/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-31-26b/)
