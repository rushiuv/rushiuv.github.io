{
  "title": "周期冲激列的每条谐波为何等高",
  "description": "电子科技大学 2021 · 信号与系统 · 题册第 33 页 · 原题 八1 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-05/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

单位面积冲激以 \(2/3\) 秒为周期，在零时刻有一根。求指数傅里叶级数。

<div class="solve-flow" aria-label="推导顺序"><span>确定周期</span><span>选单冲激区间</span><span>抽样复指数</span><span>各阶等高</span></div>

## 原理与推导

基本角频率是 \(2\pi/(2/3)=3\pi\)。取以零为中心的一周期，只有一根冲激。每阶复指数在原点都为 1，被抽样后再除以周期，所以系数都是 \(3/2\)。

## 结论与核对

\[
x(t)=\frac32\sum_{k=-\infty}^{\infty}e^{j3\pi kt}
\]

等式按广义函数理解。直流系数正好是单位时间内的平均冲激面积。

---

电子科技大学 2021 · 信号与系统 · 题册第 33 页 · 原题 八1 · 条件重述。本卷参考解见答案册 PDF 第 26–29 页。

[← 上一问](/wiki/basics/signal-processing/paper-05-22/)　[全卷目录](/wiki/basics/signal-processing/paper-05/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-05-24/)
