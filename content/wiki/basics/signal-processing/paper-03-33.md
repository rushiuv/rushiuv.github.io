{
  "title": "三角形频谱反变换",
  "description": "北京交通大学 2017 · 信号与系统 · 题册第 22 页 · 原题 三6(1) · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-03/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

频谱在 \(|\omega|\le100\) 时为 \(1-|\omega|/100\)，外部为零，求时域信号。

<div class="solve-flow" aria-label="推导顺序"><span>偶对称三角</span><span>余弦积分</span><span>平方抽样函数</span></div>

## 原理与推导

谱实偶，逆变换中正负频率的虚部相消。将剩下的余弦积分分部计算，得到 

\[
x(t)=\frac1\pi\int_0^{100}(1-\omega/100)\cos(\omega t)d\omega=\frac{1-\cos(100t)}{100\pi t^2}.
\]

## 结论与核对

等价地 \(x(t)=\frac{50}{\pi}(\frac{\sin50t}{50t})^2\)。零时刻取极限 \(50/\pi\)，等于三角面积除以 \(2\pi\)。

---

北京交通大学 2017 · 信号与系统 · 题册第 22 页 · 原题 三6(1) · 条件重述。本卷参考解见答案册 PDF 第 11–18 页。

[← 上一问](/wiki/basics/signal-processing/paper-03-32/)　[全卷目录](/wiki/basics/signal-processing/paper-03/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-03-34/)
