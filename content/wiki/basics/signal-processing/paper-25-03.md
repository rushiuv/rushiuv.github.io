{
  "title": "用斜坡响应反求冲激响应",
  "description": "西北工业大学 2020 年 · 第一题第3小题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-25/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

初始静止 LTI 受到 \(tu(t)\) 激励，输出 \(y=t[u(t)-u(t-4)]/4\)，求 \(h\)。

<div class="solve-flow" aria-label="推导顺序"><span>斜坡二次求导</span><span>保留下降跳变</span><span>冲激导数</span></div>

## 原理与推导

输入二阶导数为冲激，所以 \(h=y''\)。输出在四秒从一跳回零，故一阶导为 \([u(t)-u(t-4)]/4-\delta(t-4)\)。再求导得

\[
h=\tfrac14[\delta(t)-\delta(t-4)]-\delta'(t-4)
\]

## 结论与核对

末项必须是冲激导数。与斜坡卷积后正好减去延迟阶跃，消除四秒以后的常数平台。

---

[← 上一问](/wiki/basics/signal-processing/paper-25-02/)　[全卷目录](/wiki/basics/signal-processing/paper-25/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-25-04/)
