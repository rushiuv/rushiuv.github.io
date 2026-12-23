{
  "title": "零输入时的两种衰减",
  "description": "厦门大学 2020 年 · 第2题(1)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-19/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

\(y''+6y'+5y=f'+5f\)，初始 \(y(0^-)=0,y'(0^-)=1\)。用时域法求零输入响应。

<div class="solve-flow" aria-label="推导顺序"><span>撤去激励</span><span>两个特征根</span><span>匹配初值</span></div>

## 原理与推导

撤去激励，特征方程 \((r+1)(r+5)=0\)。令齐次解为 \(Ae^{-t}+Be^{-5t}\)，没有外加冲激故初值连续，由 \(A+B=0,-A-5B=1\) 解得

\[
y_{zi}=(e^{-t}-e^{-5t})/4,\quad t\ge0
\]

## 结论与核对

零时刻幅度为零但斜率为一，初始状态仍然能够使系统产生输出。

---

[← 上一问](/wiki/basics/signal-processing/paper-19-01/)　[全卷目录](/wiki/basics/signal-processing/paper-19/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-19-03/)
