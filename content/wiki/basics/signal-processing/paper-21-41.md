{
  "title": "从汇合点读取输出方程",
  "description": "天津大学 2021 年 · 第三题(2)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-21/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

图中三个积分器输出分别乘 \(1/2,5/6,4/3\) 接入同一节点，末端单位增益。写输出方程。

<div class="solve-flow" aria-label="推导顺序"><span>取三状态</span><span>各乘输出权重</span><span>汇总到末端</span></div>

## 原理与推导

按信号流图沿箭头到汇合点，把每条到达支路的值相加。所有输入路径都至少经过一个积分器，因此无外输入瞬时直达项。

## 结论与核对

\[
r=\lambda_1/2+5\lambda_2/6+4\lambda_3/3.
\]

 支路内部反馈影响状态随时间的变化，不再额外乘到输出。

---

[← 上一问](/wiki/basics/signal-processing/paper-21-40/)　[全卷目录](/wiki/basics/signal-processing/paper-21/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-21-42/)
