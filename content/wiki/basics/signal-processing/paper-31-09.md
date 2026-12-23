{
  "title": "临界采样为何只剩一个冲激",
  "description": "中南大学 2021 年 · 第三题(3)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-31/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

用 \(T=1/200\) 秒的单位冲激列采样 \(\mathrm{Sa}(200\pi t)\)，求采样信号及其谱图。

![临界采样为何只剩一个冲激](/images/signal819/papers/paper-31-09.svg)

<div class="solve-flow" aria-label="推导顺序"><span>样点对准零点</span><span>仅原点保留</span><span>平坦频谱</span></div>

## 原理与推导

在第 \(n\) 个样点，信号为 \(\sin(n\pi)/(n\pi)\)。除原点按极限取一外，其余点全为零。冲激列乘信号时各冲激保留该处权重。

\[
y(t)=\delta(t),\qquad Y(\omega)=1
\]

## 结论与核对

全频轴画高度一的水平线。频域也可核对，各矩形恰好首尾相接，高度为 \(200/200\)。

---

[← 上一问](/wiki/basics/signal-processing/paper-31-08/)　[全卷目录](/wiki/basics/signal-processing/paper-31/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-31-10/)
