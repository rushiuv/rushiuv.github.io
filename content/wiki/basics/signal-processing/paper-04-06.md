{
  "title": "信号面积应读哪一个谱值",
  "description": "北京邮电大学 2021 · 信号与系统 · 题册第 24 页 · 原题 一6 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-04/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

频谱在 \([-1,1]\) 内由两条直线连接 \((-1,1.5),(0,1),(1,1.5)\)，外部为零。求时域信号的全程积分。

<div class="solve-flow" aria-label="推导顺序"><span>频率归零</span><span>相位恒一</span><span>读谷底</span></div>

## 原理与推导

傅里叶变换把不同时间的信号乘旋转相位再求和。频率取零时，相位恒为一，于是所有值按原符号相加。

\[
\int_{-\infty}^{\infty}x(t)dt=X(0)=1
\]

## 结论与核对

读的是中间谷底。谱的面积除以 \(2\pi\) 给出的是 \(x(0)\)，两者含义不同。

---

北京邮电大学 2021 · 信号与系统 · 题册第 24 页 · 原题 一6 · 条件重述。本卷参考解见答案册 PDF 第 19–25 页。

[← 上一问](/wiki/basics/signal-processing/paper-04-05/)　[全卷目录](/wiki/basics/signal-processing/paper-04/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-04-07/)
