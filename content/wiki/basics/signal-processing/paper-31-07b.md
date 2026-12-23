{
  "title": "抽样函数的矩形谱",
  "description": "中南大学 2021 年 · 第三题(1)（2）",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-31/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

求 \(f(t)=\sin(200\pi t)/(200\pi t)\) 的傅里叶变换并画图。

![抽样函数的矩形谱](/images/signal819/papers/paper-31-07b.svg)

<div class="solve-flow" aria-label="推导顺序"><span>确定半宽</span><span>按分母调高度</span><span>谱面积校验</span></div>

## 原理与推导

已知半宽 \(a\)、单位高度的矩形谱逆变换为 \(\sin(at)/(\pi t)\)。代入 \(a=200\pi\)，题目分母还多一个系数二百，故矩形高度也要除以二百。

\[
F(\omega)=\tfrac1{200}[u(\omega+200\pi)-u(\omega-200\pi)]
\]

## 结论与核对

在正负 \(200\pi\) 之间画高 \(1/200\) 的平台，外部归零。矩形面积除以 \(2\pi\) 为一，恰等于 \(f(0)\)。

---

[← 上一问](/wiki/basics/signal-processing/paper-31-07/)　[全卷目录](/wiki/basics/signal-processing/paper-31/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-31-08/)
