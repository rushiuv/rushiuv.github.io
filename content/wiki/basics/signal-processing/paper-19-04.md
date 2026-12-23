{
  "title": "叠加初始状态与外部激励",
  "description": "厦门大学 2020 年 · 第2题(3)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-19/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

\(y''+6y'+5y=f'+5f\)，\(f=e^{-3t}u(t)\)，\(y(0^-)=0,y'(0^-)=1\)，求全响应。

<div class="solve-flow" aria-label="推导顺序"><span>初值贡献</span><span>输入贡献</span><span>合并同类项</span></div>

## 原理与推导

初值单独产生 \((e^{-t}-e^{-5t})/4\)。外部激励在零历史下由 \(y'+y=f\) 得 \((e^{-t}-e^{-3t})/2\)。将相同的指数合并。

\[
y=\tfrac34e^{-t}-\tfrac14e^{-5t}-\tfrac12e^{-3t},\quad t\ge0
\]

## 结论与核对

幅度初值为零，右导数为二。左导数一加上单位冲激引起的一次跳变，恰好等于二。

---

[← 上一问](/wiki/basics/signal-processing/paper-19-03/)　[全卷目录](/wiki/basics/signal-processing/paper-19/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-19-05/)
