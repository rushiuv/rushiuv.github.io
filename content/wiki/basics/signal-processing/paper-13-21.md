{
  "title": "三阶系统的零状态响应",
  "description": "华南理工大学 2021 · 信号与系统 · 题册第 63 页 · 原题 九(1) · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-13/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

\(y^{(3)}+6y''+11y'+6y=x\)，初态为零，输入 \(e^{-4t}u(t)\)，求输出。

<div class="solve-flow" aria-label="推导顺序"><span>三阶系统</span><span>加输入极点</span><span>合并四个指数</span></div>

## 原理与推导

分母因式为 \((s+1)(s+2)(s+3)\)，再乘输入变换得到第四个极点负四。分别遮去各因子后代入极点得留数 \(1/6,-1/2,1/2,-1/6\)。

\[
y_{zs}=\tfrac16e^{-t}(1-e^{-t})^3u(t)
\]

## 结论与核对

展开即四个衰减指数。零点附近首项为 \(t^3/6\)，与输出及前两阶导数初值全零相符。

---

华南理工大学 2021 · 信号与系统 · 题册第 63 页 · 原题 九(1) · 条件重述。本卷参考解见答案册 PDF 第 69–74 页。

[← 上一问](/wiki/basics/signal-processing/paper-13-20/)　[全卷目录](/wiki/basics/signal-processing/paper-13/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-13-22/)
