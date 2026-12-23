{
  "title": "延迟因子和阶跃应放在哪里",
  "description": "东北大学 2020 · 信号与系统 · 题册第 34 页 · 原题 二3 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-06/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

求单边拉氏变换 \(se^{-s}/(s^2+4)\) 的原函数。

<div class="solve-flow" aria-label="推导顺序"><span>余弦原型</span><span>右移一秒</span><span>外乘门函数</span></div>

## 原理与推导

去掉延迟因子，\(s/(s^2+4)\) 对应从零起振的角频率二的余弦。延迟一秒后整段信号的启动时刻一起后移。

\[
f(t)=\cos(2(t-1))u(t-1).
\]

## 结论与核对

汇编意向选 A，但若把阶跃放在余弦括号内，启动前会得到 \(\cos0=1\)，与延迟条件冲突。

---

东北大学 2020 · 信号与系统 · 题册第 34 页 · 原题 二3 · 条件重述。本卷参考解见答案册 PDF 第 30–35 页。

[← 上一问](/wiki/basics/signal-processing/paper-06-07/)　[全卷目录](/wiki/basics/signal-processing/paper-06/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-06-09/)
