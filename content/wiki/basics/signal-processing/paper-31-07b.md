{
  "title": "抽样函数的矩形谱",
  "description": "中南大学 2021 · 第三题(1) · 综合题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-31/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 综合题 · 第三题(1)

若采用周期单位冲激序列

\[
\delta_T(t)=\sum_{n=-\infty}^{\infty}\delta(t-nT)
\]

 对信号

\[
f(t)=\mathrm{Sa}(200\pi t)=\frac{\sin(200\pi t)}{200\pi t}
\]

 进行采样。

（1）求 \(\delta_T(t)\) 和 \(f(t)\) 的频谱密度函数并画出相应的频谱图。

（2）求信号奈奎斯特采样频率 \(f_{\min}\)。

（3）当冲激序列 \(\delta_T(t)\) 的频率为信号的奈奎斯特采样率时，求取样信号

\[
y(t)=f(t)\cdot\delta_T(t)
\]

并画出 \(y(t)\) 的频谱图。

**本题各问**　[周期冲激列的频谱](/wiki/basics/signal-processing/paper-31-07/)　·　**抽样函数的矩形谱**　·　[抽样函数的奈奎斯特采样率](/wiki/basics/signal-processing/paper-31-08/)　·　[临界采样为何只剩一个冲激](/wiki/basics/signal-processing/paper-31-09/)

## 解题过程

**本问**　抽样函数的矩形谱

求

\[
f(t)=\sin(200\pi t)/(200\pi t)
\]

 的傅里叶变换并画图。

**第 1 步**　采用角频率表示时，连续傅里叶逆变换为

\[
x(t)=\frac1{2\pi}\int_{-\infty}^{\infty}X(j\omega)e^{j\omega t}d\omega
\]

分段谱按非零区间分别积分，冲激谱线则按面积直接抽取对应复指数。

**第 2 步**　已知半宽 \(a\)、单位高度的矩形谱逆变换为 \(\sin(at)/(\pi t)\)。

**第 3 步**　代入 \(a=200\pi\)，题目分母还多一个系数二百，故矩形高度也要除以二百。

**第 4 步**

\[
F(\omega)=\tfrac1{200}[u(\omega+200\pi)-u(\omega-200\pi)]
\]

![抽样函数的矩形谱](/images/signal819/papers/paper-31-07b.svg)

## 作答

在正负 \(200\pi\) 之间画高 \(1/200\) 的平台，外部归零。矩形面积除以 \(2\pi\) 为一，恰等于 \(f(0)\)。

---

[← 上一问](/wiki/basics/signal-processing/paper-31-07/)　[全卷目录](/wiki/basics/signal-processing/paper-31/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-31-08/)
