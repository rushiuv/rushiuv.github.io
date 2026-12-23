{
  "title": "两只不同宽度矩形的卷积梯形",
  "description": "电子科技大学 2021 · 信号与系统 · 题册第 32 页 · 原题 三 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-05/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

\(x(t)=u(t+2)-u(t-2)\)，求 \(x(2-2t)*x(t/2+1)\) 的波形和解析式。

![两只不同宽度矩形的卷积梯形](/images/signal819/papers/paper-05-13.svg)

<div class="solve-flow" aria-label="推导顺序"><span>开始重叠</span><span>完全覆盖</span><span>平台结束</span><span>分离</span></div>

## 原理与推导

解两个矩形的非零条件得区间 \([0,2]\) 与 \([-6,2]\)。卷积就是第一个区间与 \([t-2,t+6]\) 的重叠长度。初触在 −6，至 −4 时短矩形被完全覆盖，至 2 时开始离开，4 时完全分离。

## 结论与核对

依次连接 \((-6,0),(-4,2),(2,2),(4,0)\)。三段函数依次为 \(t+6,2,4-t\)，其余为零。面积为 16，与两矩形面积之积一致。

---

电子科技大学 2021 · 信号与系统 · 题册第 32 页 · 原题 三 · 条件重述。本卷参考解见答案册 PDF 第 26–29 页。

[← 上一问](/wiki/basics/signal-processing/paper-05-12/)　[全卷目录](/wiki/basics/signal-processing/paper-05/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-05-14/)
