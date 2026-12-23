{
  "title": "固定时钟的乘法器",
  "description": "北京交通大学 2017 年 · 第二题第1小题(2)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-03/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

检验 \(y(t)=\sin(t)x(t)\) 的时不变性。

<div class="solve-flow" aria-label="推导顺序"><span>输入延迟</span><span>时钟不动</span><span>与整体延迟不同</span></div>

## 原理与推导

输入先延迟时，输出为 \(\sin t\,x(t-\tau)\)。把原输出延迟则得到

\[
y(t-\tau)=\sin(t-\tau)x(t-\tau).
\]

 输入恒为一且延迟 \(\pi\) 时，两结果符号相反。

## 结论与核对

时变。系统必须对任意延迟成立，仅试整周期会漏掉差别。

---

[← 上一问](/wiki/basics/signal-processing/paper-03-06/)　[全卷目录](/wiki/basics/signal-processing/paper-03/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-03-08/)
