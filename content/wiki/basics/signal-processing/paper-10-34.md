{
  "title": "输入与系统极点重合",
  "description": "国防科技大学 2021 · 信号与系统 · 题册第 50 页 · 原题 四4 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-10/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

前向 \(g=e^tu(t)\)，负反馈 \(K=2\)，输入 \(e^{-t}u(t)\)，求零状态响应。

<div class="solve-flow" aria-label="推导顺序"><span>闭环极点负一</span><span>输入极点重合</span><span>时间乘指数</span></div>

## 原理与推导

反馈使闭环极点移到负一，恰好与输入变换极点相同。二者相乘得 \(Y=1/(s+1)^2\)。卷积时两指数的自变量互补，乘积恒为 \(e^{-t}\)。

\[
y(t)=u(t)\int_0^te^{-t}d\tau=te^{-t}u(t)
\]

## 结论与核对

输出先升后降，在一秒处取峰值 \(1/e\)。重极点使指数前多一个时间因子。

---

国防科技大学 2021 · 信号与系统 · 题册第 50 页 · 原题 四4 · 条件重述。本卷参考解见答案册 PDF 第 53–57 页。

[← 上一问](/wiki/basics/signal-processing/paper-10-33/)　[全卷目录](/wiki/basics/signal-processing/paper-10/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-10-35/)
