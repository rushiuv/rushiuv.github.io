{
  "title": "从滑动时间窗读出冲激响应",
  "description": "北京航空航天大学 2021 · 通信类专业综合 · 题册第 16 页 · 原题 五2 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-02/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

某线性时不变系统的输出是 

\[
r(t)=\int_{t-4}^{t} e^{3(t-\tau)}e(\tau)\,d\tau
\]

其中 \(e(\tau)\) 表示输入。求单位冲激响应。

<div class="solve-flow" aria-label="推导顺序"><span>当前时刻</span><span>回看四秒</span><span>指数加权</span><span>截断窗</span></div>

## 原理与推导

令延迟 \(v=t-\tau\)，调换积分限后得到 

\[
r(t)=\int_0^4 e^{3v}e(t-v)\,dv
\]

对照卷积，延迟在 0 到 4 之间的输入才参与叠加，而且越早的样本权重越大。令输入为冲激也能直接看出，窗口必须覆盖原点。

## 结论与核对

按题面正指数，

\[
h(t)=e^{3t}[u(t)-u(t-4)]
\]

汇编解答按负指数计算，只有原式改为 \(e^{-3(t-\tau)}\) 才对应衰减窗。有限窗截断后，两种符号都给出绝对可积的响应。

---

北京航空航天大学 2021 · 通信类专业综合 · 题册第 16 页 · 原题 五2 · 条件重述。本卷参考解见答案册 PDF 第 8–10 页。

[← 上一问](/wiki/basics/signal-processing/paper-02-19/)　[全卷目录](/wiki/basics/signal-processing/paper-02/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-02-21/)
