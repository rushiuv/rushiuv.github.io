{
  "title": "单位角频率处的九十度相移",
  "description": "西北工业大学 2020 年 · 第二题(2)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-25/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

单位负反馈系统的前向传函为 \(1/[s(s+1)]\)，输入 \(10\cos t\)，求稳态输出。

<div class="solve-flow" aria-label="推导顺序"><span>闭环稳定</span><span>实部相消</span><span>滞后九十度</span></div>

## 原理与推导

闭环分母为 \(s^2+s+1\)。代入 \(s=j\) 时二次项恰与常数抵消，只余 \(j\)，故复增益为 \(-j\)，模为一。

\[
y_s(t)=10\cos(t-\pi/2)=10\sin t
\]

## 结论与核对

两极点实部均为负，启动项会自行衰减，稳态只剩同频余弦的相移版本。

---

[← 上一问](/wiki/basics/signal-processing/paper-25-12b/)　[全卷目录](/wiki/basics/signal-processing/paper-25/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-25-14/)
