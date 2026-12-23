{
  "title": "从总初值扣除受迫响应的初始斜率",
  "description": "长安大学 2021 年 · 第四题第5小题(2a)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-27/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

已知 \(H=(s+4)/[(s+2)(s+3)]\)，输入 \(e^{-t}u(t)\)，总响应 \(y(0^+)=y'(0^+)=2\)。求零输入响应。

<div class="solve-flow" aria-label="推导顺序"><span>求受迫初斜率</span><span>扣除输入贡献</span><span>解两个系数</span></div>

## 原理与推导

零状态部分的变换是 \(H/(s+1)\)，初值为零，初斜率由 \(\lim_{s\to\infty}s^2H/(s+1)=1\) 得到。故自由项 \(Ae^{-2t}+Be^{-3t}\) 的初值为 2、斜率为 1。解 \(A+B=2,-2A-3B=1\)。

## 结论与核对

\[
y_{zi}=7e^{-2t}-5e^{-3t},\quad t\ge0
\]

把总斜率直接给自由项会多算输入贡献。

---

[← 上一问](/wiki/basics/signal-processing/paper-27-37/)　[全卷目录](/wiki/basics/signal-processing/paper-27/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-27-39/)
