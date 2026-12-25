{
  "title": "直流与两种谐波的均方",
  "description": "长安大学 2021 · 第二题第10小题 · 填空题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-27/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 填空题 · 第二题第10小题

信号

\[
f(t)=2-3\cos(2\pi t-\frac\pi3)+5\sin4\pi t
\]

 的平均功率为＿＿。

## 解题过程

求

\[
2-3\cos(2\pi t-\pi/3)+5\sin4\pi t
\]

 的平均功率。

**第 1 步**　先由周期求基波角频率，再在任一完整周期内投影。

\[
\omega_0=\frac{2\pi}{T},\qquad c_k=\frac1T\int_{t_0}^{t_0+T}x(t)e^{-jk\omega_0t}dt
\]

零次系数为平均值。实信号的正负频率系数互为共轭，合成实余弦时要同时计入两项。

**第 2 步**　一秒正好含一整次基频和两整次二次谐波。

**第 3 步**　不同频率正交，平方积分的交叉项为零；

**第 4 步**　直流取平方，正弦余弦取半幅平方。

## 作答

\[
P=4+9/2+25/2=21.
\]

 负号和相移不改变各自的均方。

---

[← 上一问](/wiki/basics/signal-processing/paper-27-19/)　[全卷目录](/wiki/basics/signal-processing/paper-27/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-27-21/)
