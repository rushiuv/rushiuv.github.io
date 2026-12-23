{
  "title": "稳定双边系统的并联结构",
  "description": "四川大学 2020 年 · 第六题第4小题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-20/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

将 \(z^{-1}/[(1-1.5z^{-1})(1+0.5z^{-1})]\) 画成并联型，并解释稳定实现。

![稳定双边系统的并联结构](/images/signal819/papers/paper-20-36.svg)

<div class="solve-flow" aria-label="推导顺序"><span>输入分两支</span><span>外极点逆向递推</span><span>内极点正向递推</span><span>输出相加</span></div>

## 原理与推导

拆成两支 \(0.5/(1-1.5z^{-1})\) 与 \(-0.5/(1+0.5z^{-1})\)，输出相加。后一支向前递推 \(b[n]=-x[n]/2-b[n-1]/2\)。前一支为稳定左边序列，应从未来向过去算。

## 结论与核对

\[
a[n]=\tfrac23a[n+1]-\tfrac13x[n+1],\quad y[n]=a[n]+b[n]
\]

两支都向前递推会选成不稳定因果系统。

---

[← 上一问](/wiki/basics/signal-processing/paper-20-35/)　[全卷目录](/wiki/basics/signal-processing/paper-20/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-20-37/)
