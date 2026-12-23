{
  "title": "把积分核改写成卷积",
  "description": "国防科技大学 2021 · 信号与系统 · 题册第 50 页 · 原题 三2(1) · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-10/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

\(y(t)=e^{-3t}\int_{-\infty}^tx(\tau)e^{3\tau}d\tau\)，求冲激响应。

<div class="solve-flow" aria-label="推导顺序"><span>合并指数</span><span>上限变阶跃</span><span>读卷积核</span></div>

## 原理与推导

将外部因子移入积分，两个指数合成 \(e^{-3(t-\tau)}\)。积分上限等价于窗口 \(u(t-\tau)\)，于是积分核只依赖时间差。

\[
h(t)=e^{-3t}u(t)
\]

## 结论与核对

也可令输入为冲激，上限跨过原点才得到贡献，验证阶跃不可漏。

---

国防科技大学 2021 · 信号与系统 · 题册第 50 页 · 原题 三2(1) · 条件重述。本卷参考解见答案册 PDF 第 53–57 页。

[← 上一问](/wiki/basics/signal-processing/paper-10-24/)　[全卷目录](/wiki/basics/signal-processing/paper-10/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-10-26/)
