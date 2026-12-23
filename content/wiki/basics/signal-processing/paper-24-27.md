{
  "title": "第一次混频的两份矩形",
  "description": "西安邮电大学 2021 年 · 第四题(2)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-24/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

输入 \(\sin t/(\pi t)\) 乘 \(\cos1000t\)，求首次输出谱。

<div class="solve-flow" aria-label="推导顺序"><span>基带</span><span>正负千搬移</span><span>高度减半</span></div>

## 原理与推导

输入谱 \(F\) 宽二高一，余弦展开成两个权重各半的复指数。

\[
Y_1=[F(\omega-1000)+F(\omega+1000)]/2.
\]

## 结论与核对

在 \(999<|\omega|<1001\) 各有一块高二分之一的矩形，基带暂时为空。

---

[← 上一问](/wiki/basics/signal-processing/paper-24-26/)　[全卷目录](/wiki/basics/signal-processing/paper-24/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-24-28/)
