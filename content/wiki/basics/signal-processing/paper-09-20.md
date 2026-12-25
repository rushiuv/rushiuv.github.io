{
  "title": "周期矩形脉冲的直流电压",
  "description": "广州大学 2021 · 第二题第8小题 · 填空题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-09/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 填空题 · 第二题第8小题

周期信号 \(f(t)\) 如题图所示，若重复频率 \(f=5\) kHz，脉宽 \(\tau=20\,\mu s\)，幅度 \(E=10\) V，则直流分量是＿＿ V。

![题图](/images/signal819/diagrams/09-20.svg)

## 解题过程

单极性脉冲峰值 10 V，宽 20 微秒，重复频率 5 kHz，求直流分量。

**第 1 步**　先由周期求基波角频率，再在任一完整周期内投影。

\[
\omega_0=\frac{2\pi}{T},\qquad c_k=\frac1T\int_{t_0}^{t_0+T}x(t)e^{-jk\omega_0t}dt
\]

零次系数为平均值。实信号的正负频率系数互为共轭，合成实余弦时要同时计入两项。

**第 2 步**　一周期 \(T=1/5000\) 秒，即 200 微秒，导通时间占十分之一。

**第 3 步**　直流等于每周期面积除以周期。

**第 4 步**

\[
C_0=10\times20/200=1\ \mathrm V.
\]

## 作答

脉冲位置不影响面积。有效值需要先平方再平均，不能与直流分量混用。

---

[← 上一问](/wiki/basics/signal-processing/paper-09-19/)　[全卷目录](/wiki/basics/signal-processing/paper-09/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-09-21/)
