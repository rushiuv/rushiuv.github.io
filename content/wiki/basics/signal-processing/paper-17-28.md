{
  "title": "从双边带中减去内侧半谱",
  "description": "南京大学 2021 年 · 第九题第1小题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-17/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

\(X\) 在 \([-\omega_m,\omega_m]\) 内为高 1 的偶对称拱形谱。令 \(v=x\cos\omega_ct\)，\(\omega_c=3\omega_m\)，从 \(v\) 减去它通过截止 \(\omega_c\) 单位低通的输出，画结果。

![从双边带中减去内侧半谱](/images/signal819/papers/paper-17-28.svg)

<div class="solve-flow" aria-label="推导顺序"><span>余弦搬移</span><span>低通取内侧</span><span>原信号相减</span><span>留外侧</span></div>

## 原理与推导

余弦调制生成两个高 0.5 的拱形谱，中心在正负载频。减去低通结果相当于只留下绝对频率大于载频的外侧半段。

## 结论与核对

正侧从 \(3\omega_m\) 附近的 0.5 降至 \(4\omega_m\) 的零，负侧镜像。式为

\[
G=\tfrac12[X(\omega-\omega_c)+X(\omega+\omega_c)]\mathbf1_{|\omega|>\omega_c}
\]

---

[← 上一问](/wiki/basics/signal-processing/paper-17-27/)　[全卷目录](/wiki/basics/signal-processing/paper-17/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-17-29/)
