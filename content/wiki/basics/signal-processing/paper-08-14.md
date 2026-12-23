{
  "title": "阶跃响应可以直接积分验证",
  "description": "广东工业大学 2021 · 信号与系统 · 题册第 41 页 · 原题 三2(b) · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-08/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

两积分器反馈系统冲激响应为 \((2e^{-t}-e^{-2t})u(t)\)，求单位阶跃的零状态输出。

<div class="solve-flow" aria-label="推导顺序"><span>阶跃输入</span><span>累计响应</span><span>检查首尾</span></div>

## 原理与推导

卷积时单位阶跃只保留过去的响应，系统又因果，故积分区间为 0 至 \(t\)。两项积分依次为 \(2(1-e^{-t})\) 和 \(-(1-e^{-2t})/2\)。

## 结论与核对

\[
y(t)=(3/2-2e^{-t}+e^{-2t}/2)u(t)
\]

初值为零，终值为 1.5。正时间求导正好回到冲激响应。

---

广东工业大学 2021 · 信号与系统 · 题册第 41 页 · 原题 三2(b) · 条件重述。本卷参考解见答案册 PDF 第 41–44 页。

[← 上一问](/wiki/basics/signal-processing/paper-08-13/)　[全卷目录](/wiki/basics/signal-processing/paper-08/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-08-15/)
