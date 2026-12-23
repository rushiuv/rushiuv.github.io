{
  "title": "负时间指数什么时候有傅里叶变换",
  "description": "北京工业大学 2021 · 信号与系统 · 题册第 10 页 · 原题 20 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-01/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

实数 \(a\) 给定，求 \(-a^nu[-n-1]\) 的普通 DTFT 及存在条件。

<div class="solve-flow" aria-label="推导顺序"><span>时间朝左</span><span>公比取倒数</span><span>检查模长</span><span>级数求和</span></div>

## 原理与推导

序列向负时间延伸，能否衰减取决于倒数。令 \(m=-n\)，求和变成从 1 开始的几何级数，公比为 \(e^{j\omega}/a\)。

\[
X(e^{j\omega})=-\sum_{m=1}^\infty(e^{j\omega}/a)^m
\]



\[
=\frac1{1-ae^{-j\omega}}\quad(|a|>1)
\]

## 结论与核对

\(0<|a|\le1\) 时项不趋零，不存在普通 DTFT。若 \(a=0\)，负整数幂本身无定义，应单独排除。

---

北京工业大学 2021 · 信号与系统 · 题册第 10 页 · 原题 20 · 条件重述。本卷参考解见答案册 PDF 第 2–7 页。

[← 上一问](/wiki/basics/signal-processing/paper-01-21/)　[全卷目录](/wiki/basics/signal-processing/paper-01/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-01-23/)
