{
  "title": "原点零点消去阶跃极点",
  "description": "武汉理工大学 2021 年 · 第八题(2)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-22/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

\(H=s/[(s+1)(s+2)]\)，输入单位阶跃，求初始静止时的响应。

<div class="solve-flow" aria-label="推导顺序"><span>消去零频极点</span><span>两指数相减</span><span>回到零</span></div>

## 原理与推导

阶跃贡献 \(1/s\)，恰好与系统分子相消。余下 \(1/[(s+1)(s+2)]\)，分式系数为一和负一。

\[
r=(e^{-t}-e^{-2t})u(t)
\]

## 结论与核对

起点和终点均为零，中间有正脉冲。系统不传直流，所以不能保持阶跃平台。

---

[← 上一问](/wiki/basics/signal-processing/paper-22-23b/)　[全卷目录](/wiki/basics/signal-processing/paper-22/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-22-25/)
