{
  "title": "将负幅度与正弦统一为余弦谱",
  "description": "南昌大学 2021 年 · 第14题(1)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-16/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

画 \(3\cos t+\sin(5t+\pi/6)-2\cos(8t-2\pi/3)\) 的单边幅度与相位谱。

![将负幅度与正弦统一为余弦谱](/images/signal819/papers/paper-16-15.svg)

<div class="solve-flow" aria-label="推导顺序"><span>频率一相位零</span><span>频率五负六十度</span><span>频率八正六十度</span></div>

## 原理与推导

正弦改成余弦要减去 \(\pi/2\)，负系数改为正幅值要额外加 \(\pi\)。因此第二项相位为 \(-\pi/3\)，第三项相位为 \(\pi/3\)。

\[
f=3\cos t+\cos(5t-\pi/3)+2\cos(8t+\pi/3)
\]

## 结论与核对

在角频率一、五、八处分别画振幅三、一、二，配对相位零、负六十度、正六十度。单边振幅不用再除二。

---

[← 上一问](/wiki/basics/signal-processing/paper-16-14/)　[全卷目录](/wiki/basics/signal-processing/paper-16/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-16-16/)
