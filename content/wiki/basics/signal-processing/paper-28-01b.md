{
  "title": "积分系统的时移能否交换",
  "description": "中国海洋大学 2021 年 · 第一题(1)（2）",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-28/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

系统 \(y(t)=\int_{-\infty}^{2t}x(\tau)d\tau\)，判断是否时不变。

<div class="solve-flow" aria-label="推导顺序"><span>先移输入</span><span>再移输出</span><span>上限相差一份延时</span></div>

## 原理与推导

令原函数 \(A(v)=\int_{-\infty}^v x(\tau)d\tau\)。输入推迟 \(d\) 后变换积分变量，上限变成 \(2t-d\)。若先算输出再推迟，则上限为 \(2(t-d)\)。

\[
T[x(t-d)]=A(2t-d),\quad y(t-d)=A(2t-2d)
\]

## 结论与核对

系统时变。例如 \(x=u(t),d=1,t=1\) 时，前者为一，后者为零。

---

[← 上一问](/wiki/basics/signal-processing/paper-28-01/)　[全卷目录](/wiki/basics/signal-processing/paper-28/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-28-01c/)
