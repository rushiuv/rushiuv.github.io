{
  "title": "累加上限经过冲激时发生什么",
  "description": "电子科技大学 2021 · 信号与系统 · 题册第 30 页 · 原题 一1 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-05/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

求 \(\sum_{k=0}^n\cos(k\pi/4)\delta[k-4]\)。

<div class="solve-flow" aria-label="推导顺序"><span>上限未到四</span><span>取到负一</span><span>以后保持</span></div>

## 原理与推导

离散冲激只在 \(k=4\) 非零。若上限还没到 4，求和中每项都是零。上限到达 4 后，新增的唯一非零项是 \(\cos\pi=-1\)，其后所有新增项都为零。

## 结论与核对

选 B，

\[
-u[n-4]
\]

在第 4 拍就跳变。求和把单个脉冲变成了持续的阶跃。

---

电子科技大学 2021 · 信号与系统 · 题册第 30 页 · 原题 一1 · 条件重述。本卷参考解见答案册 PDF 第 26–29 页。

[全卷目录](/wiki/basics/signal-processing/paper-05/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-05-02/)
