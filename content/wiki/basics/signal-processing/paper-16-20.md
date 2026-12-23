{
  "title": "由原递推求单位样值响应",
  "description": "南昌大学 2021 · 信号与系统 · 题册第 74 页 · 原题 16(2) · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-16/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

对 \(y[n]-(17/12)y[n-1]+y[n-2]/8=f[n]\)，求初始静止时单位样值响应。

<div class="solve-flow" aria-label="推导顺序"><span>解特征根</span><span>两指数卷积</span><span>验首两拍</span></div>

## 原理与推导

解二次式 \(r^2-17r/12+1/8=0\)，令 \(a,b=(17\pm\sqrt{217})/24\)。系统函数等于两个一阶因果系统相乘，卷积即有限几何和。

\[
h[n]=\frac{a^{n+1}-b^{n+1}}{a-b}u[n]
\]

## 结论与核对

首两拍为一和 \(17/12\)。题面若按参考答案改为输入延迟，才会换成半衰和四分之一衰减两种模态。

---

南昌大学 2021 · 信号与系统 · 题册第 74 页 · 原题 16(2) · 条件重述。本卷参考解见答案册 PDF 第 83–88 页。

[← 上一问](/wiki/basics/signal-processing/paper-16-19/)　[全卷目录](/wiki/basics/signal-processing/paper-16/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-16-21/)
