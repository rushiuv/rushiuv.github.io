{
  "title": "频谱积分为何只留下零拍",
  "description": "北京交通大学 2017 · 第二题第2小题(3) · 填空题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-03/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 填空题 · 第二题第2小题(3)

若有限长序列

\[
x[k]=\{\overset{\downarrow}{3},2,-2,-1\}
\]

\(X(e^{j\Omega})\) 为其频谱，则 \(X(e^{j0})=\)＿＿，\(X(e^{j\pi})=\)＿＿，

\[
\int_{-\pi}^{\pi}X(e^{j\Omega})\,d\Omega=\underline{\qquad}
\]

**本题各问**　[直流频点的权重](/wiki/basics/signal-processing/paper-03-08/)　·　[半采样频率上的交替和](/wiki/basics/signal-processing/paper-03-09/)　·　**频谱积分为何只留下零拍**

## 解题过程

**本问**　频谱积分为何只留下零拍

有限序列 \(3,2,-2,-1\) 的首项在零拍，求 DTFT 从 \(-\pi\) 到 \(\pi\) 的积分。

**第 1 步**　用离散时间变换的定义把每个样值变成一项复指数。

\[
X(e^{j\omega})=\sum_{n=-\infty}^{\infty}x[n]e^{-j\omega n}
\]

频率只需检查一个完整的 \(2\pi\) 区间，所有整数拍的复指数都在这个位移下保持不变。

**第 2 步**　逆变换在 \(k=0\) 处复指数等于一。

**第 3 步**　等价地，所有非零整数次谐波在整周期上都积分为零。

**第 4 步**

\[
\int_{-\pi}^{\pi}X(e^{j\Omega})d\Omega=2\pi x[0]=6\pi.
\]

## 作答

答案 \(6\pi\)。原点位置会改变结果，不能用四项之和代替零拍。

---

[← 上一问](/wiki/basics/signal-processing/paper-03-09/)　[全卷目录](/wiki/basics/signal-processing/paper-03/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-03-11/)
