{
  "title": "阶跃导数对零状态响应的作用",
  "description": "中国科学院大学 2021 年 · 第五题第1小题(b)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-29/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

\(r''+3r'+2r=e'+3e\)，输入 \(e=u(t)\)，求零状态响应。

<div class="solve-flow" aria-label="推导顺序"><span>阶跃变换</span><span>输入导数保留</span><span>三项反演</span></div>

## 原理与推导

置初始储能为零。阶跃导数是单位冲激，右端变换为 \(1+3/s\)。于是

\[
R_{zs}=\frac{s+3}{s(s+1)(s+2)}=\frac{1.5}s-\frac2{s+1}+\frac{0.5}{s+2}
\]

## 结论与核对

\[
r_{zs}=(1.5-2e^{-t}+0.5e^{-2t})u(t)
\]

初始位移为零，右导数为 1，正好反映冲激作用。

---

[← 上一问](/wiki/basics/signal-processing/paper-29-23/)　[全卷目录](/wiki/basics/signal-processing/paper-29/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-29-25/)
