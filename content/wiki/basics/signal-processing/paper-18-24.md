{
  "title": "含未来下标的差分关系",
  "description": "清华大学 2022 年 · 第二题第4小题(1)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-18/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

系统 \(y[n+1]-10y[n]/3+y[n-1]=x[n]\)，求系统函数。

<div class="solve-flow" aria-label="推导顺序"><span>全式退一拍</span><span>提取输出项</span><span>分母分解</span></div>

## 原理与推导

全式先退一拍，使当前输出位于首项，输入也须退一拍。零状态变换，令 \(r=z^{-1}\)，有

\[
H=\frac r{1-10r/3+r^2}=\frac r{(1-3r)(1-r/3)}.
\]

## 结论与核对

极点三和三分之一。分子的一拍延迟不可遗漏，差分式本身没有指定收敛域。

---

[← 上一问](/wiki/basics/signal-processing/paper-18-23/)　[全卷目录](/wiki/basics/signal-processing/paper-18/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-18-25/)
