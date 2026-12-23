{
  "title": "三个不同指数模态的零状态响应",
  "description": "中南大学 2021 年 · 第八题(4)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-31/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

因果系统 \(H=1/[(s+2)(s+3)]\)，初始静止，输入 \(e^{-t}u(t)\)，求输出。

<div class="solve-flow" aria-label="推导顺序"><span>输入增加极点</span><span>留数分解</span><span>初值复核</span></div>

## 原理与推导

输入变换额外引入负一极点。对 \(1/[(s+1)(s+2)(s+3)]\) 分解，在三个极点的留数为半、负一、半。

\[
y(t)=\tfrac12e^{-t}(1-e^{-t})^2u(t)
\]

## 结论与核对

展开即 \(\tfrac12e^{-t}-e^{-2t}+\tfrac12e^{-3t}\)。零时刻幅度与斜率均为零，符合两级积分器初始静止。

---

[← 上一问](/wiki/basics/signal-processing/paper-31-26b/)　[全卷目录](/wiki/basics/signal-processing/paper-31/)　[多校试题](/wiki/basics/signal-processing/papers/)
