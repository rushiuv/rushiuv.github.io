{
  "title": "由输入与零状态输出求系统函数",
  "description": "华北电力大学 2021 · 信号与系统 · 题册第 58 页 · 原题 三3(2) · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-12/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

已知一次离散 LTI 实验的输入、输出，如何恢复系统函数？

<div class="solve-flow" aria-label="推导顺序"><span>去除初态</span><span>分别变换</span><span>有激励处相除</span></div>

## 原理与推导

先将初态清零，或扣除零输入输出。卷积变换成乘法，得到

\[
H(z)=Y_{zs}(z)/X(z).
\]

 这解释了为何实验需要覆盖关心的频带。

## 结论与核对

输入没有激发的频点不能直接作比值。若输入为零频单音，仅凭稳态测量通常无法确定整个频响。

---

华北电力大学 2021 · 信号与系统 · 题册第 58 页 · 原题 三3(2) · 条件重述。本卷参考解见答案册 PDF 第 62–68 页。

[← 上一问](/wiki/basics/signal-processing/paper-12-24/)　[全卷目录](/wiki/basics/signal-processing/paper-12/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-12-26/)
