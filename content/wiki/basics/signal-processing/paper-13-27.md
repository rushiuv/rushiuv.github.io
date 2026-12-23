{
  "title": "一阶因果系统的零极点图",
  "description": "华南理工大学 2021 · 信号与系统 · 题册第 64 页 · 原题 十(3) · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-13/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

令 \(k=1\)，为 \(H=(1-z^{-1}/4)/(1+z^{-1}/3)\) 画零极点和因果收敛域。

![一阶因果系统的零极点图](/images/signal819/papers/paper-13-27.svg)

<div class="solve-flow" aria-label="推导顺序"><span>负实轴极点</span><span>正实轴零点</span><span>外侧收敛</span></div>

## 原理与推导

分子分母同时乘 \(z\)，得到 \((z-1/4)/(z+1/3)\)。因此实轴负三分之一处画叉，正四分之一处画空圈。

\[
|z|>1/3
\]

## 结论与核对

因果响应向右延伸，收敛域涂在极点圆外。零点位置不产生新的边界。

---

华南理工大学 2021 · 信号与系统 · 题册第 64 页 · 原题 十(3) · 条件重述。本卷参考解见答案册 PDF 第 69–74 页。

[← 上一问](/wiki/basics/signal-processing/paper-13-26/)　[全卷目录](/wiki/basics/signal-processing/paper-13/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-13-28/)
