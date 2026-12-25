{
  "title": "余弦相乘为何只看相邻谐波",
  "description": "重庆邮电大学 2021 · 第11题 · 证明题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-32/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 证明题 · 第11题

设周期信号 \(f(t)\) 和 \(f_1(t)\) 的傅里叶复系数分别为 \(F_n\) 和 \(F_{1,n}\)，\(\omega_0\) 是 \(f(t)\) 的基波角频率，

\[
f_1(t)=f(t)\cos\omega_0t
\]

试证明

\[
F_{1,n}=\frac12(F_{n-1}+F_{n+1})
\]

## 解题过程

周期信号的指数级数系数为 \(F_n\)，基频为 \(\omega_0\)。证明乘上 \(\cos\omega_0t\) 后第 \(n\) 项是左右邻项均值。

**第 1 步**　先由周期求基波角频率，再在任一完整周期内投影。

\[
\omega_0=\frac{2\pi}{T},\qquad c_k=\frac1T\int_{t_0}^{t_0+T}x(t)e^{-jk\omega_0t}dt
\]

零次系数为平均值。实信号的正负频率系数互为共轭，合成实余弦时要同时计入两项。

**第 2 步**　把余弦展开成正负一次谐波，各占一半。

**第 3 步**　原来的第 \(k\) 项分别被搬到 \(k+1\) 和 \(k-1\)。

**第 4 步**　反过来看目标位置 \(n\)，它只接收来自 \(n-1\) 与 \(n+1\) 的两份。

**第 5 步**

\[
F_{1,n}=\tfrac12(F_{n-1}+F_{n+1})
\]

## 作答

令原信号为同频余弦，零次项便是两个二分之一再取平均，得到二分之一，与平方余弦的周期平均相符。

---

[← 上一问](/wiki/basics/signal-processing/paper-32-13/)　[全卷目录](/wiki/basics/signal-processing/paper-32/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-32-15/)
