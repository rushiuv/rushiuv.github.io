{
  "title": "按正弦时刻取样是否线性",
  "description": "华南理工大学 2021 年 · 第一题第1小题（1）",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-13/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

判断系统 \(T[x](t)=x(\sin t)\) 是否线性。

<div class="solve-flow" aria-label="推导顺序"><span>固定观察时刻</span><span>两路同时取值</span><span>叠加成立</span></div>

## 原理与推导

固定时刻 \(t\) 后，两路输入读取的时刻都是 \(\sin t\)。这个时刻由系统指定，不随输入取值变化。

\[
T[ax_1+bx_2](t)=ax_1(\sin t)+bx_2(\sin t)
\]

## 结论与核对

右侧正是两个单独输出的加权和，所以线性。正弦作用于时间坐标，不能与直接计算输入值的正弦混淆。

---

[全卷目录](/wiki/basics/signal-processing/paper-13/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-13-01b/)
