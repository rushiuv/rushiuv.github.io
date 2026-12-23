{
  "title": "临界稳定的非衰减项",
  "description": "福州大学 2021 · 信号与系统 · 题册第 39 页 · 原题 七3 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-07/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

因果系统 \(H=1/(s^2+s+K-6)\) 处于临界稳定，求冲激响应。

<div class="solve-flow" aria-label="推导顺序"><span>虚部为零</span><span>原点单极点</span><span>响应保持常数</span></div>

## 原理与推导

将 \(s=j\omega\) 代入分母，虚部为 \(\omega\)，只能取零。实部随之给出 \(K=6\)。临界时 \(H=1/s-1/(s+1)\)。

\[
h(t)=(1-e^{-t})u(t)
\]

## 结论与核对

一个模态衰减，另一个保持为一。临界稳定描述自然模态，不能据此断言有界输入有界输出。

---

福州大学 2021 · 信号与系统 · 题册第 39 页 · 原题 七3 · 条件重述。本卷参考解见答案册 PDF 第 36–40 页。

[← 上一问](/wiki/basics/signal-processing/paper-07-20/)　[全卷目录](/wiki/basics/signal-processing/paper-07/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-07-22/)
