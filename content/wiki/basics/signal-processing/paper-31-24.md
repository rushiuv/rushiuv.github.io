{
  "title": "两个局部积分反馈串联",
  "description": "中南大学 2021 年 · 第八题(1)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-31/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

两个串联积分器各自把输出乘负二、负三回到本级输入。求总传函。

<div class="solve-flow" aria-label="推导顺序"><span>首级负二反馈</span><span>后级负三反馈</span><span>总增益相乘</span></div>

## 原理与推导

令首级输出为 \(v\)，则 \(sV=F-2V\)，第二级 \(sY=V-3Y\)。每路局部反馈将原点极点移至相应负实数。

\[
H(s)=\frac1{(s+2)(s+3)}
\]

## 结论与核对

两路串联须乘传函，直流增益为二分之一乘三分之一，即六分之一。

---

[← 上一问](/wiki/basics/signal-processing/paper-31-23/)　[全卷目录](/wiki/basics/signal-processing/paper-31/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-31-25/)
