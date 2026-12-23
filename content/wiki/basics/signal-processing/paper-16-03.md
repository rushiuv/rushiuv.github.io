{
  "title": "复指数的谱峰在哪里",
  "description": "南昌大学 2021 · 信号与系统 · 题册第 73 页 · 原题 一3 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-16/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

求 \(e^{-(2+j2)t}u(t)\) 的傅里叶变换。

<div class="solve-flow" aria-label="推导顺序"><span>分离衰减和旋转</span><span>向负频移动</span><span>核对峰位</span></div>

## 原理与推导

实指数提供收敛衰减，虚指数 \(e^{-j2t}\) 将频谱向负频率移动二。代入傅里叶积分有

\[
F(j\omega)=\int_0^\infty e^{-[2+j(\omega+2)]t}dt=\frac1{2+j(\omega+2)}
\]

## 结论与核对

幅度最大值在 \(\omega=-2\)，此时只剩衰减指数面积二分之一。

---

南昌大学 2021 · 信号与系统 · 题册第 73 页 · 原题 一3 · 条件重述。本卷参考解见答案册 PDF 第 83–88 页。

[← 上一问](/wiki/basics/signal-processing/paper-16-02/)　[全卷目录](/wiki/basics/signal-processing/paper-16/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-16-04/)
