{
  "title": "带限微分器输出只剩哪个谐波",
  "description": "电子科技大学 2021 · 信号与系统 · 题册第 33 页 · 原题 八3 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-05/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

周期 \(2/3\) 秒的单位冲激列经过截止角频率 \(4\pi\)、带内增益 \(j\omega\) 的滤波器，求零状态响应。

<div class="solve-flow" aria-label="推导顺序"><span>列出谐波</span><span>截去高阶</span><span>消除直流</span><span>合为正弦</span></div>

## 原理与推导

输入谐波频率为 \(3\pi k\)，系数都为 \(3/2\)。通带内只容许 \(k=-1,0,1\)，直流又被微分消去。两项相加为 

\[
\tfrac32j3\pi(e^{j3\pi t}-e^{-j3\pi t})
\]

## 结论与核对

化简为 \(y(t)=-9\pi\sin(3\pi t)\)。负号来自两个虚数单位相乘。原冲激列是偶函数，微分后得到奇函数。

---

电子科技大学 2021 · 信号与系统 · 题册第 33 页 · 原题 八3 · 条件重述。本卷参考解见答案册 PDF 第 26–29 页。

[← 上一问](/wiki/basics/signal-processing/paper-05-24/)　[全卷目录](/wiki/basics/signal-processing/paper-05/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-05-26/)
