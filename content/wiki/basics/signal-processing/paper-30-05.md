{
  "title": "三角傅里叶系数的物理含义",
  "description": "中国石油大学 2021 · 第一题第4小题 · 简答题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-30/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 简答题 · 第一题第4小题

解释周期信号展开为三角傅里叶级数的物理意义。

## 解题过程

解释周期信号展开为三角傅里叶级数的意义。

**第 1 步**　先由周期求基波角频率，再在任一完整周期内投影。

\[
\omega_0=\frac{2\pi}{T},\qquad c_k=\frac1T\int_{t_0}^{t_0+T}x(t)e^{-jk\omega_0t}dt
\]

零次系数为平均值。实信号的正负频率系数互为共轭，合成实余弦时要同时计入两项。

**第 2 步**　设周期为 \(T\)，基频角速度 \(\Omega=2\pi/T\)。

**第 3 步**　常数项 \(a_0/2\) 是一周期平均值，余弦与正弦在不同整数倍频率上彼此正交，投影便能分别量出各频率的同相与正交成分。

## 作答

\[
a_n\cos n\Omega t+b_n\sin n\Omega t=A_n\cos(n\Omega t+\phi_n)
\]

其中

\[
A_n=\sqrt{a_n^2+b_n^2}
\]

非零谐波相位为

\[
\operatorname{atan2}(-b_n,a_n)
\]

各次谐波相加重建波形，跳点取左右极限均值。

---

[← 上一问](/wiki/basics/signal-processing/paper-30-04/)　[全卷目录](/wiki/basics/signal-processing/paper-30/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-30-06/)
