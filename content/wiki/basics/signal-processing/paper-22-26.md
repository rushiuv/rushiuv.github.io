{
  "title": "两积分器如何选择输出节点",
  "description": "武汉理工大学 2021 年 · 第八题(4)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-22/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

为 \(H=s/(s^2+3s+2)\) 画不含微分器的实现框图。

![两积分器如何选择输出节点](/images/signal819/papers/paper-22-26.svg)

<div class="solve-flow" aria-label="推导顺序"><span>输入减两路反馈</span><span>第一积分取输出</span><span>再积分回馈</span></div>

## 原理与推导

令两个串联积分器的输出依次为 \(v,w\)，输入加法器计算 \(e-3v-2w\)。于是 \(\dot v=e-3v-2w\)，\(\dot w=v\)。消去 \(w\) 可得

\[
V/E=s/(s^2+3s+2)
\]

## 结论与核对

在第一个积分器之后取 \(r=v\)。若取第二个积分器输出，分子将变为一。

---

[← 上一问](/wiki/basics/signal-processing/paper-22-25/)　[全卷目录](/wiki/basics/signal-processing/paper-22/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-22-27/)
