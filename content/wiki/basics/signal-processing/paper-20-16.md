{
  "title": "连续谱与傅里叶级数的联系",
  "description": "四川大学 2020 · 第三题第1小题 · 简答题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-20/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 简答题 · 第三题第1小题

试述连续周期信号频谱 \(a_n\) 和连续非周期信号频谱 \(F(j\omega)\) 的区别和联系。

## 解题过程

比较非周期连续信号的傅里叶变换和周期连续信号的级数系数。

**第 1 步**　先由周期求基波角频率，再在任一完整周期内投影。

\[
\omega_0=\frac{2\pi}{T},\qquad c_k=\frac1T\int_{t_0}^{t_0+T}x(t)e^{-jk\omega_0t}dt
\]

零次系数为平均值。实信号的正负频率系数互为共轭，合成实余弦时要同时计入两项。

**第 2 步**　级数只在基频的整数倍上给出复权重，非周期信号一般需要连续频率积分。

**第 3 步**　将一个可积波形每隔 \(T\) 叠加，其一周期积分可还原成原波形的全轴积分。

## 作答

\[
a_k=\frac1T F(j2\pi k/T)
\]

频率间距为 \(2\pi/T\)。若改写成周期信号的变换，各冲激面积还要乘 \(2\pi\)。

---

[← 上一问](/wiki/basics/signal-processing/paper-20-15/)　[全卷目录](/wiki/basics/signal-processing/paper-20/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-20-17/)
