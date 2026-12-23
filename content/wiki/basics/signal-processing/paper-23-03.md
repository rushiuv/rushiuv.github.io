{
  "title": "正弦只保留一个正半波的拉普拉斯变换",
  "description": "西安理工大学 2020 年 · 第1题(3)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-23/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

求 \(\sin(\pi t)[u(t)-u(t-1)]\) 的拉普拉斯变换。

<div class="solve-flow" aria-label="推导顺序"><span>保留半波</span><span>变为移位正弦</span><span>合并变换</span></div>

## 原理与推导

后一段满足 \(\sin\pi t=-\sin[\pi(t-1)]\)，原式的减号因此变成加号。未延迟的右边正弦对应 \(\pi/(s^2+\pi^2)\)，副本延迟一秒再乘 \(e^{-s}\)。

## 结论与核对

\[
F(s)=\frac{\pi(1+e^{-s})}{s^2+\pi^2}
\]

信号有限长，表面极点均可去。取 \(s=0\) 得面积 \(2/\pi\)。

---

[← 上一问](/wiki/basics/signal-processing/paper-23-02/)　[全卷目录](/wiki/basics/signal-processing/paper-23/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-23-04/)
