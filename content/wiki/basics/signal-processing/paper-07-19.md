{
  "title": "负反馈闭环表达式",
  "description": "福州大学 2021 · 信号与系统 · 题册第 39 页 · 原题 七1 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-07/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

前向 \(G(s)=1/[(s+3)(s-2)]\)，输出经常数 \(K\) 负反馈，求闭环函数。

<div class="solve-flow" aria-label="推导顺序"><span>输入减反馈</span><span>经过前向</span><span>移项合并</span></div>

## 原理与推导

加法器把反馈从输入扣除，所以输出满足 \(Y=G(X-KY)\)。把所有输出项移到左边，闭环增益为 \(G/(1+KG)\)。

\[
H(s)=\frac1{s^2+s+K-6}
\]

## 结论与核对

令 \(K=0\) 应还原前向通路。负反馈在分母中对应加号。

---

福州大学 2021 · 信号与系统 · 题册第 39 页 · 原题 七1 · 条件重述。本卷参考解见答案册 PDF 第 36–40 页。

[← 上一问](/wiki/basics/signal-processing/paper-07-18/)　[全卷目录](/wiki/basics/signal-processing/paper-07/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-07-20/)
