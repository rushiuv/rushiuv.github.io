{
  "title": "正弦抽样核调制后的矩形频谱",
  "description": "西安理工大学 2020 年 · 第6题(b)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-23/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

\(f(t)=\sin t/t\)，载波 \(s(t)=\cos3t\)，求乘积的频谱并画图。

![正弦抽样核调制后的矩形频谱](/images/signal819/papers/paper-23-11.svg)

<div class="solve-flow" aria-label="推导顺序"><span>原矩形谱</span><span>双向搬移</span><span>幅度减半</span><span>两带分离</span></div>

## 原理与推导

基带谱是高度 \(\pi\)、半宽 1 的矩形。余弦分成正负频率指数，每支幅度一半，原矩形分别移向正负 3。

\[
Y(\omega)=\tfrac12[F(\omega-3)+F(\omega+3)]
\]

## 结论与核对

在 −4 至 −2、2 至 4 各画高 \(\pi/2\) 的矩形，带外归零。两块面积之和为 \(2\pi\)，反演零点得到 1。

---

[← 上一问](/wiki/basics/signal-processing/paper-23-10/)　[全卷目录](/wiki/basics/signal-processing/paper-23/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-23-12/)
