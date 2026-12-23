{
  "title": "阶跃通过衰减系统",
  "description": "西北工业大学 2020 年 · 第五题(5b)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-25/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

系统单位样值响应 \(h[k]=0.2^ku[k]\)，输入 \(u[k]\)，求零状态输出。

<div class="solve-flow" aria-label="推导顺序"><span>阶跃开启</span><span>累积样值</span><span>趋近直流增益</span></div>

## 原理与推导

阶跃与冲激响应卷积就是把每个已有样值累加起来。对非负下标得到有限几何和。

\[
y_f[k]=\sum_{m=0}^k0.2^m=\tfrac54-\tfrac14(0.2)^k
\]

## 结论与核对

零号输出一，零号以前为零，最终接近一点二五，与约简传函的直流增益相同。

---

[← 上一问](/wiki/basics/signal-processing/paper-25-22/)　[全卷目录](/wiki/basics/signal-processing/paper-25/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-25-24/)
