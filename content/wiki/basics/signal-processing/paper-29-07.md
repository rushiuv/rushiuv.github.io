{
  "title": "右边衰减正弦的收敛域",
  "description": "中国科学院大学 2021 年 · 第一题第7小题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-29/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

求 \(e^{-t}\sin2t\,u(t)\) 的拉普拉斯变换。

<div class="solve-flow" aria-label="推导顺序"><span>正弦变换</span><span>指数平移</span><span>极点右侧收敛</span></div>

## 原理与推导

右边正弦对应 \(2/(s^2+4)\)。指数衰减把变换核中的 \(s\) 换成 \(s+1\)，收敛条件随之成为 \(\Re(s+1)>0\)。

## 结论与核对

\[
F(s)=\frac2{s^2+2s+5},\quad\Re s>-1
\]

极点为 \(-1\pm2j\)，与包络衰减率及振荡频率一致。

---

[← 上一问](/wiki/basics/signal-processing/paper-29-06/)　[全卷目录](/wiki/basics/signal-processing/paper-29/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-29-08/)
