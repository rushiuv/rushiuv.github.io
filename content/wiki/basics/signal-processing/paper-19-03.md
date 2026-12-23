{
  "title": "零状态启动时的导数跳变",
  "description": "厦门大学 2020 年 · 第2题(2)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-19/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

\(y''+6y'+5y=f'+5f\)，\(f=e^{-3t}u(t)\)，求零状态响应。

<div class="solve-flow" aria-label="推导顺序"><span>零历史</span><span>降成一阶</span><span>积分因子</span></div>

## 原理与推导

初始静止时，写成 \((D+5)[(D+1)y-f]=0\)，方括号的历史为零，故 \(y'+y=f\)。乘积分因子 \(e^t\) 后从零积分。

\[
y_{zs}=e^{-t}\int_0^te^{-2v}dv=\tfrac12(e^{-t}-e^{-3t}),\quad t\ge0
\]

## 结论与核对

右导数为一，源自输入跳变产生的冲激。初始静止指零点以前静止。

---

[← 上一问](/wiki/basics/signal-processing/paper-19-02/)　[全卷目录](/wiki/basics/signal-processing/paper-19/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-19-04/)
