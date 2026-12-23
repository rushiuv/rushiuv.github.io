{
  "title": "截止频率怎样控制边沿",
  "description": "北京交通大学 2017 · 信号与系统 · 题册第 20 页 · 原题 一1 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-03/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

判断单位增益理想低通的截止角频率越小，阶跃响应上升是否越慢。

<div class="solve-flow" aria-label="推导顺序"><span>带宽减半</span><span>时间轴拉伸</span><span>上升时间加倍</span></div>

## 原理与推导

矩形频响反变换给出 \(h(t)=\sin(\omega_ct)/(\pi t)\)。从负无穷积到现在，并令 \(v=\omega_ct\)，阶跃响应变为 

\[
s(t)=\frac12+\frac1\pi\int_0^{\omega_ct}\frac{\sin v}{v}dv.
\]

 形状只由归一化时间决定，固定两个幅度首次对应的横坐标差不变。

## 结论与核对

正确。截止频率减半，10% 到 90% 的时间加倍。理想低通非因果，不能从零时刻才开始积分。

---

北京交通大学 2017 · 信号与系统 · 题册第 20 页 · 原题 一1 · 条件重述。本卷参考解见答案册 PDF 第 11–18 页。

[全卷目录](/wiki/basics/signal-processing/paper-03/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-03-02/)
