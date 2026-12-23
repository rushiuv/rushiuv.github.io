{
  "title": "公共积分器后的两条支路",
  "description": "华北电力大学 2021 · 信号与系统 · 题册第 58 页 · 原题 二7 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-12/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

公共冲激响应 \(u(t)\) 之后，一路直达，另一路串联 \(2\delta(t-2)\) 和 \(e^{-2t}u(t)\)，两路相加，求总响应。

<div class="solve-flow" aria-label="推导顺序"><span>公共积分</span><span>支路延迟加倍</span><span>两路相加</span></div>

## 原理与推导

直达支路给阶跃。另一路先对衰减指数从零积分得到 \((1-e^{-2t})/2\)，再延迟两秒并乘二。

## 结论与核对

\[
h=u(t)+(1-e^{-2(t-2)})u(t-2).
\]

 开始两秒输出为一，最后趋向二，支路不能漏掉公共积分器。

---

华北电力大学 2021 · 信号与系统 · 题册第 58 页 · 原题 二7 · 条件重述。本卷参考解见答案册 PDF 第 62–68 页。

[← 上一问](/wiki/basics/signal-processing/paper-12-17/)　[全卷目录](/wiki/basics/signal-processing/paper-12/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-12-19/)
