{
  "title": "正弦时标是否允许交换时移",
  "description": "华南理工大学 2021 年 · 第一题第1小题（2）",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-13/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

判断 \(y(t)=x(\sin t)\) 是否时不变。

<div class="solve-flow" aria-label="推导顺序"><span>先延迟输入</span><span>再比较延迟输出</span><span>两值不同</span></div>

## 原理与推导

输入推迟 \(d\) 后得到 \(x(\sin t-d)\)。若让输出推迟 \(d\)，得到 \(x(\sin(t-d))\)。令 \(x(t)=t\)，\(d=\pi\)，在零时刻分别求值。

\[
\sin0-\pi=-\pi,\qquad\sin(-\pi)=0
\]

## 结论与核对

两种次序得值不同，故时变。一次反例足以否定对所有输入和延迟成立的时不变性。

---

[← 上一问](/wiki/basics/signal-processing/paper-13-01/)　[全卷目录](/wiki/basics/signal-processing/paper-13/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-13-02/)
