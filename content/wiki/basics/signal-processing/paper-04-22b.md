{
  "title": "在复平面标出零点和极点",
  "description": "北京邮电大学 2021 年 · 第五题第2小题（2）",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-04/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

已知离散系统 \(h[n]=0.8^nu[n]\)，画系统函数的零极点图。

![在复平面标出零点和极点](/images/signal819/papers/paper-04-22b.svg)

<div class="solve-flow" aria-label="推导顺序"><span>原点空圈</span><span>实轴零点八画叉</span><span>标记圆外</span></div>

## 原理与推导

将右边等比序列的变换 \(1/(1-0.8z^{-1})\) 的分子分母同时乘 \(z\)。分子为零时是零点，分母为零且未约去时是极点。

\[
H(z)=\frac z{z-0.8}
\]

## 结论与核对

原点画空圈，正实轴零点八处画叉。以原点为心、半径零点八的圆外是收敛域。原点虽在域外，仍是该有理函数的零点。

---

[← 上一问](/wiki/basics/signal-processing/paper-04-22/)　[全卷目录](/wiki/basics/signal-processing/paper-04/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-04-23/)
