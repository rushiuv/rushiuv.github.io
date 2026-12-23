{
  "title": "延迟输入时初始响应不能跟着平移",
  "description": "华南理工大学 2021 · 信号与系统 · 题册第 63 页 · 原题 九(3) · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-13/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

\(y^{(3)}+6y''+11y'+6y=x\)，初值依次一、负一、一，输入 \(4e^{-4(t+1)}u(t-1)\)，求全响应。

<div class="solve-flow" aria-label="推导顺序"><span>分离初始量</span><span>延时外部输入</span><span>两响应叠加</span></div>

## 原理与推导

先把输入写成 \(4e^{-8}e^{-4(t-1)}u(t-1)\)。对单位右边指数 \(e^{-4t}u(t)\)，部分分式给零状态响应 \(g=e^{-t}(1-e^{-t})^3u(t)/6\)。初值单独激励出 \(e^{-t}\)。

\[
y(t)=e^{-t}+4e^{-8}g(t-1),\quad t\ge0
\]

## 结论与核对

第一秒只有初始模态。输入指数写的是 \(t+1\)，故开启时已衰减到 \(4e^{-8}\)。

---

华南理工大学 2021 · 信号与系统 · 题册第 63 页 · 原题 九(3) · 条件重述。本卷参考解见答案册 PDF 第 69–74 页。

[← 上一问](/wiki/basics/signal-processing/paper-13-22/)　[全卷目录](/wiki/basics/signal-processing/paper-13/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-13-24/)
