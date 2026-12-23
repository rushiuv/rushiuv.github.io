{
  "title": "积分器输入就是状态导数",
  "description": "天津大学 2021 年 · 第三题(1)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-21/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

三并联支路均由 \(e\) 驱动，积分器输出为 \(\lambda_1,\lambda_2,\lambda_3\)，后两支路分别有负二和负五自反馈。求状态方程。

<div class="solve-flow" aria-label="推导顺序"><span>公共输入</span><span>三路分别积分</span><span>局部负反馈</span></div>

## 原理与推导

每个 \(1/s\) 的输入等于该状态的时间导数。第一支无反馈，第二、三支反馈从自己的积分器输出返回各自输入求和点。

## 结论与核对

\[
\dot\lambda_1=e,\quad\dot\lambda_2=e-2\lambda_2,\quad\dot\lambda_3=e-5\lambda_3.
\]

 平行支路共用外输入，并非第二、三支由第一状态驱动。

---

[← 上一问](/wiki/basics/signal-processing/paper-21-39/)　[全卷目录](/wiki/basics/signal-processing/paper-21/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-21-41/)
