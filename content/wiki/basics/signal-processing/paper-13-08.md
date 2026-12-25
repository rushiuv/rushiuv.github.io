{
  "title": "周期系数对应的冲激列",
  "description": "华南理工大学 2021 · 第四题(1) · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-13/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第四题(1)

已知连续时间周期信号 \(x(t)\)，其周期为 \(T=3\)，其傅里叶级数系数为 \(a_k\)，并满足下述条件。① \(a_k=a_{k+2}\)。② \(a_k=a_{-k}\)。③

\[
\int_{-0.5}^{0.5}x(\tau)d\tau=1
\]

④

\[
\int_{0.5}^{2}x(\tau)d\tau=3
\]

（1）求 \(x(t)\)。

（2）求 \(x(t)\) 通过某连续时间低通滤波器 \(H(j\omega)\) 后的输出 \(y(t)\)，已知 \(H(j\omega)\) 的截止频率

\[
\omega_c=\frac\pi2
\]

幅值为 1。

**本题各问**　**周期系数对应的冲激列**　·　[低通只剩平均值](/wiki/basics/signal-processing/paper-13-09/)

## 解题过程

**本问**　周期系数对应的冲激列

\(x\) 周期三，傅里叶级数系数满足

\[
a_k=a_{k+2}=a_{-k}
\]

在 \([-0.5,0.5]\) 与 \([0.5,2]\) 的积分分别为一、三。求 \(x\)。

**第 1 步**　先由周期求基波角频率，再在任一完整周期内投影。

\[
\omega_0=\frac{2\pi}{T},\qquad c_k=\frac1T\int_{t_0}^{t_0+T}x(t)e^{-jk\omega_0t}dt
\]

零次系数为平均值。实信号的正负频率系数互为共轭，合成实余弦时要同时计入两项。

**第 2 步**　系数平移两位不变，相当于

\[
(1-e^{j4\pi t/3})x(t)=0
\]

**第 3 步**　非零支撑只能落在 \(1.5\) 的整数倍处。

**第 4 步**　每周期有两种冲激，题给区间分别套住零点与一点五。

**第 5 步**

\[
x(t)=\sum_{m\in\mathbb Z}[\delta(t-3m)+3\delta(t-3m-1.5)]
\]

## 作答

系数为 \([1+3(-1)^k]/3\)，同时满足两周期和偶对称。这是广义信号，不能把冲激面积当普通高度。

---

[← 上一问](/wiki/basics/signal-processing/paper-13-07/)　[全卷目录](/wiki/basics/signal-processing/paper-13/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-13-09/)
