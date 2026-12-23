{
  "title": "同步解调的低通截止范围",
  "description": "广东工业大学 2021 · 信号与系统 · 题册第 41 页 · 原题 四1(2) · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-08/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

原基带宽 \(\omega_M\)，两次同频余弦相乘后通过增益 2、截止 \(\omega_1\) 的低通，怎样无失真恢复原信号？

<div class="solve-flow" aria-label="推导顺序"><span>保证基带完整</span><span>避开最近副本</span><span>增益恢复</span></div>

## 原理与推导

中央谱高度减半，增益 2 可恢复。通带必须容纳整个基带，因此下界是 \(\omega_M\)。最近一份搬移谱中心在 \(2\omega_c\)，其左缘就是低通应避开的频率。

## 结论与核对

\[
\omega_M\le\omega_1<2\omega_c-\omega_M
\]

留有分隔带需要 \(\omega_c>\omega_M\)。只有理想三角谱端点为零时才可讨论恰好相接。

---

广东工业大学 2021 · 信号与系统 · 题册第 41 页 · 原题 四1(2) · 条件重述。本卷参考解见答案册 PDF 第 41–44 页。

[← 上一问](/wiki/basics/signal-processing/paper-08-18/)　[全卷目录](/wiki/basics/signal-processing/paper-08/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-08-20/)
