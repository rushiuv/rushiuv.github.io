{
  "title": "两次测试消除相同初始状态",
  "description": "广州大学 2021 · 信号与系统 · 题册第 46 页 · 原题 四5 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-09/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

同初态下，冲激与阶跃分别产生 \(\delta(t)+e^{-t}u(t)\) 和 \(3e^{-t}u(t)\)。求输入 \(tu(t)-(t-1)u(t-1)-u(t-1)\) 的全响应。

<div class="solve-flow" aria-label="推导顺序"><span>测试相减</span><span>还原系统函数</span><span>加回自由响应</span></div>

## 原理与推导

设自由响应谱为 \(A\)，两次测试给出 \(A+H=1+1/(s+1)\) 和 \(A+H/s=3/(s+1)\)。相减得 \(H=s/(s+1)\)，回代得 \(A=2/(s+1)\)。新输入谱 \([1-(s+1)e^{-s}]/s^2\)，乘 \(H\) 后加 \(A\) 得 \(1/s+1/(s+1)-e^{-s}/s\)。

## 结论与核对

\[
y=(1+e^{-t})u(t)-u(t-1).
\]

 一秒处输入跌一，系统直通增益为一，输出也应跌一。

---

广州大学 2021 · 信号与系统 · 题册第 46 页 · 原题 四5 · 条件重述。本卷参考解见答案册 PDF 第 45–52 页。

[← 上一问](/wiki/basics/signal-processing/paper-09-39/)　[全卷目录](/wiki/basics/signal-processing/paper-09/)　[多校试题](/wiki/basics/signal-processing/papers/)
