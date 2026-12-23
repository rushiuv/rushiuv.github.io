{
  "title": "零极点旋转与指数加权",
  "description": "厦门大学 2020 年 · 第7题(1)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-19/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

第一系统零极点半径 \(3/4\)，第二系统半径 \(1/2\) 且整体旋转半周。两系统因果，要求 \(g[n]h_1[n]=h_2[n]\)，\(g\) 因果且绝对和三，求一个相容解。

<div class="solve-flow" aria-label="推导顺序"><span>半径缩小</span><span>转半周</span><span>检验绝对和</span></div>

## 原理与推导

乘 \(r^n\) 会把变换改成 \(H_1(z/r)\)，全部零极点乘 \(r\)。半径比为 \(2/3\)，相位差为半周，所以取 \(r=-2/3\)。

\[
g[n]=(-2/3)^nu[n]
\]

## 结论与核对

绝对和为 \(1/(1-2/3)=3\)。此解取两个系统首样点增益相同。仅凭零极点图与绝对和无法排除增益符号歧义。

---

[← 上一问](/wiki/basics/signal-processing/paper-19-15/)　[全卷目录](/wiki/basics/signal-processing/paper-19/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-19-17/)
