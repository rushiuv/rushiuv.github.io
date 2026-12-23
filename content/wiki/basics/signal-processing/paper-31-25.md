{
  "title": "消去串联中间节点",
  "description": "中南大学 2021 年 · 第八题(2)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-31/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

两个积分支路分别满足 \(\dot v=f-2v,\dot y=v-3y\)，写输入与输出的微分方程。

<div class="solve-flow" aria-label="推导顺序"><span>后级解出中间量</span><span>求导</span><span>代入首级</span></div>

## 原理与推导

由后级可得 \(v=y'+3y\)，再求导得到 \(v'=y''+3y'\)。将两式代入首级 \(v'+2v=f\)。

\[
y''+5y'+6y=f
\]

## 结论与核对

特征多项式可还原为 \((s+2)(s+3)\)。两个一阶局部反馈形成二阶整体系统。

---

[← 上一问](/wiki/basics/signal-processing/paper-31-24/)　[全卷目录](/wiki/basics/signal-processing/paper-31/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-31-26/)
