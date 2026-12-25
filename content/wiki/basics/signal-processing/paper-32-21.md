{
  "title": "矩形幅度与线性相位共同决定波形",
  "description": "重庆邮电大学 2021 · 第16题(1) · 综合题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-32/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 综合题 · 第16题(1)

信号 \(f(t)\) 的傅里叶变换为 \(F(j\omega)\)，

\[
F(j\omega)=|F(j\omega)|e^{j\theta(\omega)}
\]

已知

\[
|F(j\omega)|=\varepsilon(\omega+2)-\varepsilon(\omega-2)
\]

\[
\theta(\omega)=-\frac12\omega
\]

（1）求 \(f(t)\)。

（2）求当 \(f(t)=0\) 时 t 的取值。

**本题各问**　**矩形幅度与线性相位共同决定波形**　·　[抽样函数的中心为何不是零点](/wiki/basics/signal-processing/paper-32-22/)

## 解题过程

**本问**　矩形幅度与线性相位共同决定波形

频谱在 \(|\omega|<2\) 内幅度为 1，其余为零。带内相位为 \(-\omega/2\)。求时域信号。

**第 1 步**　把幅度为 1 的通带和相位项相乘，带内得 \(e^{-j\omega/2}\)。反演时指数与核相乘，成为 \(e^{j\omega(t-1/2)}\)。因此应对移动后的时间变量积分。

**第 2 步**　不带相位时，逆变换是所有带内复指数的平均叠加。

**第 3 步**　线性相位让每支指数的时间变量同时改为 \(v=t-1/2\)。

**第 4 步**

\[
f(t)=\frac1{2\pi}\int_{-2}^{2}e^{j\omega v}d\omega=\frac{\sin(2v)}{\pi v}
\]

![矩形幅度与线性相位共同决定波形](/images/signal819/papers/paper-32-21.svg)

## 作答

这是中心在半秒处的抽样函数，中心极限为 \(2/\pi\)。带宽决定主瓣有多宽，相位的斜率决定峰落在哪里。

---

[← 上一问](/wiki/basics/signal-processing/paper-32-20/)　[全卷目录](/wiki/basics/signal-processing/paper-32/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-32-22/)
