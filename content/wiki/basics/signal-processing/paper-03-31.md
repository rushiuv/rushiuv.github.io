{
  "title": "高通滤波后保留哪条谱线",
  "description": "北京交通大学 2017 · 信号与系统 · 题册第 22 页 · 原题 三5(1) · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-03/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

主值区间中 \(|\Omega|>\pi/2\) 增益一，其余为零。输入 \(5+3\sin(0.3\pi k)+2\cos(0.7\pi k)\)，求双边序列输出。

<div class="solve-flow" aria-label="推导顺序"><span>直流被抑制</span><span>低频正弦被抑制</span><span>高频余弦通过</span></div>

## 原理与推导

LTI 系统对复指数只改变复增益。常数在零频，正弦占据 \(\pm0.3\pi\)，都被阻断。余弦的两个频率都在通带，增益为实数一，幅相不变。

## 结论与核对

\[
y[k]=2\cos(0.7\pi k).
\]

 双边稳态输入无需乘阶跃，否则会额外引入启动频谱。

---

北京交通大学 2017 · 信号与系统 · 题册第 22 页 · 原题 三5(1) · 条件重述。本卷参考解见答案册 PDF 第 11–18 页。

[← 上一问](/wiki/basics/signal-processing/paper-03-30/)　[全卷目录](/wiki/basics/signal-processing/paper-03/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-03-32/)
