{
  "title": "负反馈将极点移到哪里",
  "description": "国防科技大学 2021 · 信号与系统 · 题册第 50 页 · 原题 四2 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-10/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

前向冲激响应 \(e^tu(t)\)，输出经增益 \(K\) 负反馈，求新系统函数。

<div class="solve-flow" aria-label="推导顺序"><span>前向增长</span><span>输出负反馈</span><span>极点左移</span></div>

## 原理与推导

前向系统 \(G=1/(s-1)\)。加法器输出为 \(X-KY\)，由 \(Y=G(X-KY)\) 得

\[
H(s)=\frac{G}{1+KG}=\frac1{s+K-1}
\]

## 结论与核对

新极点为 \(1-K\)。增益为零时原极点一恢复，验证回路符号。

---

国防科技大学 2021 · 信号与系统 · 题册第 50 页 · 原题 四2 · 条件重述。本卷参考解见答案册 PDF 第 53–57 页。

[← 上一问](/wiki/basics/signal-processing/paper-10-31/)　[全卷目录](/wiki/basics/signal-processing/paper-10/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-10-33/)
