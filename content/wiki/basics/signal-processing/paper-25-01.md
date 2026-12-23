{
  "title": "用矩形谱证明狄利克雷积分",
  "description": "西北工业大学 2020 年 · 第一题第1小题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-25/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

证明全实轴上 \(\sin t/t\) 的积分为 \(\pi\)。

<div class="solve-flow" aria-label="推导顺序"><span>矩形逆变换</span><span>得到抽样函数</span><span>读取零频</span></div>

## 原理与推导

取频带 \(|\omega|<1\) 内高度为 \(\pi\) 的矩形谱，直接作逆变换。

\[
x(t)=\tfrac12\int_{-1}^1e^{j\omega t}d\omega=\frac{\sin t}{t}
\]

正变换在零频处的指数因子恒等于一，所以所求积分正是矩形谱中央的值。

## 结论与核对

积分为 \(\pi\)。该积分条件收敛，不能将正负振荡的抵消理解成绝对可积。

---

[全卷目录](/wiki/basics/signal-processing/paper-25/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-25-02/)
