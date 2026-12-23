{
  "title": "从因果卷积反推斜坡",
  "description": "重庆邮电大学 2021 · 信号与系统 · 题册第 136 页 · 原题 2 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-32/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

已知 \(f* [e^{-t}u(t)]=(t+e^{-t}-1)u(t)\)，求因果输入。

<div class="solve-flow" aria-label="推导顺序"><span>识别指数核</span><span>求导并加原函数</span><span>指数相消</span><span>斜坡</span></div>

## 原理与推导

记输出为 \(y\)。核 \(h=e^{-t}u(t)\) 满足 \(h'+h=\delta\)，因此在卷积两侧做同一个微分加法，就能消掉卷积核。输出右极限为零，求导没有额外冲激。

\[
f=y'+y=(1-e^{-t}+t+e^{-t}-1)u(t)
\]

## 结论与核对

得到 \(tu(t)\)。输入从零开始线性爬升，经过惯性系统后起始斜率为零，与题给输出一致。

---

重庆邮电大学 2021 · 信号与系统 · 题册第 136 页 · 原题 2 · 条件重述。本卷参考解见答案册 PDF 第 183–188 页。

[← 上一问](/wiki/basics/signal-processing/paper-32-01/)　[全卷目录](/wiki/basics/signal-processing/paper-32/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-32-03/)
