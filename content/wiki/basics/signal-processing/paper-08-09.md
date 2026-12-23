{
  "title": "指数包络如何移动拉普拉斯极点",
  "description": "广东工业大学 2021 · 信号与系统 · 题册第 40 页 · 原题 一8 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-08/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

求 \(e^{-t}\sin(3t)u(t)\) 的拉普拉斯变换和收敛域。

<div class="solve-flow" aria-label="推导顺序"><span>正弦变换</span><span>复频移位</span><span>选右侧收敛域</span></div>

## 原理与推导

原来右边正弦对应 \(3/(s^2+9)\)。乘以衰减指数等价于变换核中把 \(s\) 换成 \(s+1\)，两个极点从虚轴移到实部 −1。

## 结论与核对

\[
X(s)=\frac3{(s+1)^2+9},\quad\Re s>-1
\]

阶跃决定取极点右侧，虚轴包含在内，符合衰减信号的绝对可积性。

---

广东工业大学 2021 · 信号与系统 · 题册第 40 页 · 原题 一8 · 条件重述。本卷参考解见答案册 PDF 第 41–44 页。

[← 上一问](/wiki/basics/signal-processing/paper-08-08/)　[全卷目录](/wiki/basics/signal-processing/paper-08/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-08-10/)
