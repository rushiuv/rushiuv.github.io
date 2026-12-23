{
  "title": "稳定条件如何选定双边响应",
  "description": "北京邮电大学 2021 · 信号与系统 · 题册第 24 页 · 原题 一7 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-04/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

已知稳定连续系统 \(H(s)=(3s-1)/(s^2+s-6)\)，求冲激响应。

<div class="solve-flow" aria-label="推导顺序"><span>分离两极点</span><span>包含虚轴</span><span>两侧衰减</span></div>

## 原理与推导

分母分解后得到 \(2/(s+3)+1/(s-2)\)。稳定要求收敛域包含虚轴，只能选 \(-3<\Re s<2\)。左极点对应右边衰减，右极点必须对应左边衰减，左边积分还会引入负号。

\[
h(t)=2e^{-3t}u(t)-e^{2t}u(-t)
\]

## 结论与核对

两端都趋零且绝对可积。若把两项都写成右边信号，第二项将指数增长，违反稳定条件。

---

北京邮电大学 2021 · 信号与系统 · 题册第 24 页 · 原题 一7 · 条件重述。本卷参考解见答案册 PDF 第 19–25 页。

[← 上一问](/wiki/basics/signal-processing/paper-04-06/)　[全卷目录](/wiki/basics/signal-processing/paper-04/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-04-08/)
