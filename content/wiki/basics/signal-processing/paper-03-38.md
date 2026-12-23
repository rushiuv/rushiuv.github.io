{
  "title": "冲激在一阶系统中留下多少初值",
  "description": "北京交通大学 2017 · 信号与系统 · 题册第 23 页 · 原题 四2(1) · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-03/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

因果连续系统 \(y'+y=x\) 从静止接受 \(x(t)=\delta(t)\)，求采样前输出。

<div class="solve-flow" aria-label="推导顺序"><span>冲激注入</span><span>状态跳到一</span><span>指数衰减</span></div>

## 原理与推导

在原点两侧极小区间积分，有限的 \(y\) 积分趋于零，导数积分却留下跳变量。因此 \(y(0^+)-y(0^-)=1\)。随后输入消失，系统满足 \(y'=-y\)。

## 结论与核对

\[
y(t)=e^{-t}u(t).
\]

 初值一，时间常数一秒，面积为一，与直流增益相符。

---

北京交通大学 2017 · 信号与系统 · 题册第 23 页 · 原题 四2(1) · 条件重述。本卷参考解见答案册 PDF 第 11–18 页。

[← 上一问](/wiki/basics/signal-processing/paper-03-37/)　[全卷目录](/wiki/basics/signal-processing/paper-03/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-03-39/)
