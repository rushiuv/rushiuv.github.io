{
  "title": "冲激导数为什么给出阶跃",
  "description": "北京工业大学 2021 · 信号与系统 · 题册第 7 页 · 原题 3 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-01/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

求 \(\sin t\,u(t)\) 与 \(\delta'(t)+u(t)\) 的卷积。

<div class="solve-flow" aria-label="推导顺序"><span>因果正弦</span><span>微分与积分两路</span><span>余弦抵消</span><span>单位阶跃</span></div>

## 原理与推导

利用卷积的分配律。与冲激的导数卷积，相当于对原信号求导。乘积求导在原点产生的冲激权重为 \(\sin 0=0\)。另一路与阶跃卷积，等于累积过去的面积。

\[
y_1(t)=\cos t\,u(t)
\]



\[
y_2(t)=\int_0^t\sin v\,dv=1-\cos t\quad(t>0)
\]

两条路径的振荡项相消。

## 结论与核对

选 C，结果为 \(u(t)\)。负时间没有重叠，正时间恒为 1。若误把导数当普通冲激，两路就无法相消。

---

北京工业大学 2021 · 信号与系统 · 题册第 7 页 · 原题 3 · 条件重述。本卷参考解见答案册 PDF 第 2–7 页。

[← 上一问](/wiki/basics/signal-processing/paper-01-02/)　[全卷目录](/wiki/basics/signal-processing/paper-01/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-01-04/)
