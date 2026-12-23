{
  "title": "直达支路减去低通",
  "description": "陆军工程大学 2021 年 · 第一题第4小题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-15/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

原信号直通一路，另经以零为中心、宽 \(2\omega_0\) 的单位矩形频响，输出为直通减滤波。判定类型。

<div class="solve-flow" aria-label="推导顺序"><span>直通全谱</span><span>减去中心频带</span><span>高频保留</span></div>

## 原理与推导

两条支路相减等于传递函数相减。

\[
H_{\rm eq}=1-H.
\]

 在低频通带内二者完全抵消，在之外低通输出为零，直达信号留下。

## 结论与核对

选 B，理想高通。这里要求低通通带增益一且无额外相位，否则无法完全抵消。

---

[← 上一问](/wiki/basics/signal-processing/paper-15-03/)　[全卷目录](/wiki/basics/signal-processing/paper-15/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-15-05/)
