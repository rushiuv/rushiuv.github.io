{
  "title": "平方抽样函数的三角谱",
  "description": "西南交通大学 2021 年 · 第四题(a)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-26/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

\(x(t)=20[\operatorname{Sa}(20t)]^2/\pi\)，其中 \(\operatorname{Sa}(v)=\sin v/v\)。画其幅度谱。

![平方抽样函数的三角谱](/images/signal819/papers/paper-26-22.svg)

<div class="solve-flow" aria-label="推导顺序"><span>两个矩形</span><span>重叠长度</span><span>三角形归一化</span></div>

## 原理与推导

单个抽样函数对应高 \(\pi/20\)、半宽 20 的矩形。平方后两个矩形频域卷积，重合长度为 \(40-|\omega|\)。乘原系数及卷积比例 \(1/(2\pi)\) 后峰值恰为 1。

## 结论与核对

\[
X=(1-|\omega|/40)_+
\]

依次连接 \((-40,0),(0,1),(40,0)\)，其余为零。

---

[← 上一问](/wiki/basics/signal-processing/paper-26-21/)　[全卷目录](/wiki/basics/signal-processing/paper-26/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-26-23/)
