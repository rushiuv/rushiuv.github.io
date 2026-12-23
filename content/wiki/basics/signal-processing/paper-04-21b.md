{
  "title": "无限长冲激响应能否稳定",
  "description": "北京邮电大学 2021 年 · 第五题第1小题（2）",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-04/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

离散 LTI 系统 \(h[n]=0.8^nu[n]\)，判断 BIBO 稳定性。

![无限长冲激响应能否稳定](/images/signal819/papers/paper-04-21b.svg)

<div class="solve-flow" aria-label="推导顺序"><span>输入有界</span><span>绝对和为五</span><span>输出上界五倍</span></div>

## 原理与推导

若输入始终满足 \(|x[n]|\le M\)，卷积每项取绝对值后相加即可得统一上界。

\[
\sum_n|h[n]|=\sum_{n=0}^{\infty}0.8^n=\frac1{1-0.8}=5
\]

## 结论与核对

系统稳定，输出绝对值始终不超过 \(5M\)。决定稳定性的是所有样点绝对值能否加成有限数，响应长度可以无限。

---

[← 上一问](/wiki/basics/signal-processing/paper-04-21/)　[全卷目录](/wiki/basics/signal-processing/paper-04/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-04-21c/)
