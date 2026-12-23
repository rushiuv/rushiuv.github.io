{
  "title": "用傅里叶对偶求洛伦兹型波形的频谱",
  "description": "广东工业大学 2021 · 信号与系统 · 题册第 40 页 · 原题 一5 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-08/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

按角频率约定求 \(1/(1+t^2)\) 的傅里叶变换。

<div class="solve-flow" aria-label="推导顺序"><span>双侧指数</span><span>得到有理谱</span><span>交换时频</span><span>调整常数</span></div>

## 原理与推导

从容易积分的 \(e^{-|t|}\) 出发，拆成两侧指数得到频谱 \(2/(1+\omega^2)\)。对偶性说明把这个频谱表达式当成时域信号，其变换是 \(2\pi e^{-|-\omega|}\)。原题只取其一半。

## 结论与核对

\[
X(j\omega)=\pi e^{-|\omega|}
\]

在原点等于原函数总面积 \(\pi\)，且保持实偶性。

---

广东工业大学 2021 · 信号与系统 · 题册第 40 页 · 原题 一5 · 条件重述。本卷参考解见答案册 PDF 第 41–44 页。

[← 上一问](/wiki/basics/signal-processing/paper-08-05/)　[全卷目录](/wiki/basics/signal-processing/paper-08/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-08-07/)
