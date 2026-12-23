{
  "title": "从原点零点看输入导数",
  "description": "武汉理工大学 2021 年 · 第八题(3)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-22/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

系统 \(H(s)=R/E=s/[(s+1)(s+2)]\)。写出输入输出微分方程。

<div class="solve-flow" aria-label="推导顺序"><span>展开多项式</span><span>幂次对应导数</span><span>核对常数项</span></div>

## 原理与推导

交叉相乘，输出端多项式为 \(s^2+3s+2\)，输入端为 \(s\)。每个正幂对应相应阶导数，常数项仍然要乘输出本身。

\[
r''+3r'+2r=e'
\]

## 结论与核对

不能将 \(2r\) 写成常数二。输入恒定后右端为零，符合阶跃响应最终退回零。

---

[← 上一问](/wiki/basics/signal-processing/paper-22-24/)　[全卷目录](/wiki/basics/signal-processing/paper-22/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-22-26/)
