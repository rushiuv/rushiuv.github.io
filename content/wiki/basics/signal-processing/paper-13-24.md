{
  "title": "三阶因果系统的稳定性",
  "description": "华南理工大学 2021 · 信号与系统 · 题册第 64 页 · 原题 九(4) · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-13/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

判断 \(y^{(3)}+6y''+11y'+6y=x\) 给定的因果系统是否稳定。

<div class="solve-flow" aria-label="推导顺序"><span>三个负根</span><span>指数衰减</span><span>绝对可积</span></div>

## 原理与推导

零初态下，系统函数的分母是 \((s+1)(s+2)(s+3)\)。每个极点都在左半平面，右边冲激响应是三个绝对可积指数的线性组合。

\[
h(t)=\tfrac12e^{-t}(1-e^{-t})^2u(t)
\]

## 结论与核对

稳定。响应非负，绝对积分可直接用 \(H(0)=1/6\) 核对。

---

华南理工大学 2021 · 信号与系统 · 题册第 64 页 · 原题 九(4) · 条件重述。本卷参考解见答案册 PDF 第 69–74 页。

[← 上一问](/wiki/basics/signal-processing/paper-13-23/)　[全卷目录](/wiki/basics/signal-processing/paper-13/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-13-25/)
