{
  "title": "单边变换为何多出衰减",
  "description": "北京邮电大学 2021 · 信号与系统 · 题册第 24 页 · 原题 一1 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-04/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

求 \(e^{-3t}u(t-1)\) 的单边拉普拉斯变换。

<div class="solve-flow" aria-label="推导顺序"><span>阶跃开门</span><span>下限改一</span><span>累计尾部</span></div>

## 原理与推导

单边积分从零前开始，但阶跃把第一秒全部挡住。指数在开门时已经衰减至 \(e^{-3}\)，所以不能只给原变换乘一个延时因子。

\[
X(s)=\int_1^\infty e^{-(s+3)t}dt=\frac{e^{-(s+3)}}{s+3}
\]

## 结论与核对

收敛要求 \(\Re s>-3\)。代入零频得到面积 \(e^{-3}/3\)，正好是完整指数面积的 \(e^{-3}\) 倍。

---

北京邮电大学 2021 · 信号与系统 · 题册第 24 页 · 原题 一1 · 条件重述。本卷参考解见答案册 PDF 第 19–25 页。

[全卷目录](/wiki/basics/signal-processing/paper-04/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-04-02/)
