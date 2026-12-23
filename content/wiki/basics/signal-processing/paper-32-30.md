{
  "title": "同相支路的两座半圆谱",
  "description": "重庆邮电大学 2021 · 信号与系统 · 题册第 140 页 · 原题 19(2a) · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-32/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

实偶频谱为中心在零、半径 2 的上半圆，带外为零。上路输出 \(x_1=f(t)\cos4t\)，画频谱。

![同相支路的两座半圆谱](/images/signal819/papers/paper-32-30.svg)

<div class="solve-flow" aria-label="推导顺序"><span>中心半圆</span><span>左右平移四</span><span>高度减半</span><span>两峰同向</span></div>

## 原理与推导

余弦的两支指数各占一半，分别把原图向正负 4 搬移。移频不拉伸横坐标，所以每份宽度仍是 4。

\[
X_1(\omega)=\tfrac12[F(\omega-4)+F(\omega+4)]
\]

## 结论与核对

两份支集为 \([-6,-2]\) 和 \([2,6]\)，峰高都为 1。负频率一侧同样朝上，符合实偶时域乘积。

---

重庆邮电大学 2021 · 信号与系统 · 题册第 140 页 · 原题 19(2a) · 条件重述。本卷参考解见答案册 PDF 第 183–188 页。

[← 上一问](/wiki/basics/signal-processing/paper-32-29/)　[全卷目录](/wiki/basics/signal-processing/paper-32/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-32-31/)
