{
  "title": "不同谐波的时间平均自相关",
  "description": "福州大学 2021 · 第五题第1小题 · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-07/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第五题第1小题

已知

\[
\begin{aligned}f(t)={}&4\cos(700\pi t+\tfrac43\pi)\\&+8\sin(2100\pi t+\tfrac7{16}\pi)\end{aligned}
\]

求（1）\(f(t)\) 的自相关函数。（2）\(f(t)\) 的功率谱。（3）画出 \(f(t)\) 的功率谱图像。（4）\(f(t)\) 的总功率。

**本题各问**　**不同谐波的时间平均自相关**　·　[自相关变换为功率谱](/wiki/basics/signal-processing/paper-07-15/)　·　[双边功率谱如何标权重](/wiki/basics/signal-processing/paper-07-16/)　·　[两音总功率](/wiki/basics/signal-processing/paper-07-17/)

## 解题过程

**本问**　不同谐波的时间平均自相关

\[
\begin{aligned}&f=4\cos(700\pi t+4\pi/3)\\&\quad +8\sin(2100\pi t+7\pi/16)\end{aligned}
\]

求自相关。

**第 1 步**　先由周期求基波角频率，再在任一完整周期内投影。

\[
\omega_0=\frac{2\pi}{T},\qquad c_k=\frac1T\int_{t_0}^{t_0+T}x(t)e^{-jk\omega_0t}dt
\]

零次系数为平均值。实信号的正负频率系数互为共轭，合成实余弦时要同时计入两项。

**第 2 步**　两频率之比为一比三。

**第 3 步**　把原信号与延时副本相乘并在公共周期平均，异频成分因正交而消失。

**第 4 步**　同频相乘只剩相位差，原来的初相自动抵消。

**第 5 步**

\[
R(\tau)=8\cos(700\pi\tau)+32\cos(2100\pi\tau)
\]

## 作答

每项系数均为幅度平方的一半。相关函数为偶函数，零延时值四十等于平均功率。

---

[← 上一问](/wiki/basics/signal-processing/paper-07-13/)　[全卷目录](/wiki/basics/signal-processing/paper-07/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-07-15/)
