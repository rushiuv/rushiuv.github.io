{
  "title": "直流频点的权重",
  "description": "北京交通大学 2017 · 第二题第2小题(1) · 填空题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-03/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 填空题 · 第二题第2小题(1)

若有限长序列

\[
x[k]=\{\overset{\downarrow}{3},2,-2,-1\}
\]

\(X(e^{j\Omega})\) 为其频谱，则 \(X(e^{j0})=\)＿＿，\(X(e^{j\pi})=\)＿＿，

\[
\int_{-\pi}^{\pi}X(e^{j\Omega})\,d\Omega=\underline{\qquad}
\]

**本题各问**　**直流频点的权重**　·　[半采样频率上的交替和](/wiki/basics/signal-processing/paper-03-09/)　·　[频谱积分为何只留下零拍](/wiki/basics/signal-processing/paper-03-10/)

## 解题过程

**本问**　直流频点的权重

序列从第零拍起为 \(3,2,-2,-1\)，其余为零，求 DTFT 的零频值。

**第 1 步**　用离散时间变换的定义把每个样值变成一项复指数。

\[
X(e^{j\omega})=\sum_{n=-\infty}^{\infty}x[n]e^{-j\omega n}
\]

频率只需检查一个完整的 \(2\pi\) 区间，所有整数拍的复指数都在这个位移下保持不变。

**第 2 步**　将 \(\Omega=0\) 代入

\[
\sum_k x[k]e^{-j\Omega k}
\]

每一项相位因子都等于一。

**第 3 步**　于是

\[
X(e^{j0})=3+2-2-1=2.
\]

## 作答

结果是 2。这里求有限序列的和，不需要除以长度。

---

[← 上一问](/wiki/basics/signal-processing/paper-03-07/)　[全卷目录](/wiki/basics/signal-processing/paper-03/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-03-09/)
