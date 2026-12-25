{
  "title": "逆变换中的连续频率叠加",
  "description": "北京交通大学 2017 · 第二题第7小题 · 填空题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-03/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 填空题 · 第二题第7小题

离散时间非周期信号可以表示为

\[
x[k]=\frac1{2\pi}\int_{-\pi}^{\pi}X(e^{j\Omega})e^{j\Omega k}\,d\Omega
\]

其所蕴含的概念是＿＿。

## 解题过程

离散非周期信号的逆 DTFT 积分表达了什么概念？

**第 1 步**　用离散时间变换的定义把每个样值变成一项复指数。

\[
X(e^{j\omega})=\sum_{n=-\infty}^{\infty}x[n]e^{-j\omega n}
\]

频率只需检查一个完整的 \(2\pi\) 区间，所有整数拍的复指数都在这个位移下保持不变。

**第 2 步**　取任意整数 \(k\)，逆变换为

\[
x[k]=\frac1{2\pi}\int_{-\pi}^{\pi}X(e^{j\Omega})e^{j\Omega k}d\Omega.
\]

 每一小段频带贡献一个带有振幅和相位的复指数。

**第 3 步**　离散时间让相隔 \(2\pi\) 的基函数完全相同。

## 作答

一个频率周期内的复指数连续加权叠加即可复原序列。离散的是时间下标，积分变量仍连续。

---

[← 上一问](/wiki/basics/signal-processing/paper-03-15/)　[全卷目录](/wiki/basics/signal-processing/paper-03/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-03-17/)
