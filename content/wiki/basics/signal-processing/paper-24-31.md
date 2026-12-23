{
  "title": "从两个极点求冲激响应",
  "description": "西安邮电大学 2021 年 · 第五题(2)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-24/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

求因果 \(H=(2s+1)/(s^2+3s+2)\) 的冲激响应。

<div class="solve-flow" aria-label="推导顺序"><span>分母分解</span><span>取两留数</span><span>右边指数</span></div>

## 原理与推导

分母 \((s+1)(s+2)\)，在负一处的留数为负一，负二处为三。右边展开各自对应指数，故

\[
h=(3e^{-2t}-e^{-t})u(t).
\]

## 结论与核对

零时刻右极限为二，与 \(sH(s)\) 在无穷远的极限相同。慢衰减项系数负，尾部从负侧回零。

---

[← 上一问](/wiki/basics/signal-processing/paper-24-30/)　[全卷目录](/wiki/basics/signal-processing/paper-24/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-24-32/)
