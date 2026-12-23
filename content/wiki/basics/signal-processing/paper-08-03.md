{
  "title": "时变系数会破坏线性吗",
  "description": "广东工业大学 2021 · 信号与系统 · 题册第 40 页 · 原题 一3(a) · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-08/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

零状态下 \(y[k]-ky[k-1]+y[k-2]=f[k]\) 是否线性？

<div class="solve-flow" aria-label="推导顺序"><span>两组方程</span><span>线性组合</span><span>合并同类项</span></div>

## 原理与推导

设两组输入各自满足方程。把第一组方程乘常数 \(a\)，第二组乘 \(b\)，再逐项相加。系数 \(k\) 对两组都一样，可以提出，得到输出 \(ay_1+by_2\) 对应输入 \(af_1+bf_2\)。

## 结论与核对

系统线性。系数随时间变化，但没有随信号幅值变化。若指定非零固定初值，还要另行处理初始响应。

---

广东工业大学 2021 · 信号与系统 · 题册第 40 页 · 原题 一3(a) · 条件重述。本卷参考解见答案册 PDF 第 41–44 页。

[← 上一问](/wiki/basics/signal-processing/paper-08-02/)　[全卷目录](/wiki/basics/signal-processing/paper-08/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-08-04/)
