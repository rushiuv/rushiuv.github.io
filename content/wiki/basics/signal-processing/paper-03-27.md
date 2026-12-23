{
  "title": "翻转压缩时冲激面积如何改变",
  "description": "北京交通大学 2017 · 信号与系统 · 题册第 21 页 · 原题 三3(3) · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-03/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

原波形在 \((-1,1)\) 为 \(-t\)，在 \((1,3)\) 为负一，其余为零，另在 2 处有单位冲激。画 \(x(-2t-1)\)。

![翻转压缩时冲激面积如何改变](/images/signal819/papers/paper-03-27.svg)

<div class="solve-flow" aria-label="推导顺序"><span>负二起平台</span><span>负一点五加冲激</span><span>负一起上升</span><span>零处回零</span></div>

## 原理与推导

把原横坐标 \(v\) 换成 \(t=-(v+1)/2\)。原来的 \(3,1,-1\) 依次落到 \(-2,-1,0\)。先从 \(-2\) 到 \(-1\) 画负一平台，再从 \((-1,-1)\) 沿 \(2t+1\) 到 \((0,1)\)，随后回零。

## 结论与核对

另加

\[
\delta(-2t-3)=\tfrac12\delta(t+3/2).
\]

 横轴反向不会使冲激变负，压缩才使面积减半。

---

北京交通大学 2017 · 信号与系统 · 题册第 21 页 · 原题 三3(3) · 条件重述。本卷参考解见答案册 PDF 第 11–18 页。

[← 上一问](/wiki/basics/signal-processing/paper-03-26/)　[全卷目录](/wiki/basics/signal-processing/paper-03/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-03-28/)
