{
  "title": "成对谱线合成实信号",
  "description": "北京交通大学 2017 · 第二题第5小题 · 填空题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-03/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 填空题 · 第二题第5小题

若 \(x(t)\) 是以 \(T=1\) s 为周期的连续时间周期信号，其频谱为 \(C_{-1}=1\)，\(C_0=2\)，\(C_1=1\)，则 \(x(t)\) 实函数形式的时域表达式为＿＿。

## 解题过程

周期一秒，非零指数级数系数为

\[
C_0=2,C_{1}=C_{-1}=1
\]

求实数波形。

**第 1 步**　先由周期求基波角频率，再在任一完整周期内投影。

\[
\omega_0=\frac{2\pi}{T},\qquad c_k=\frac1T\int_{t_0}^{t_0+T}x(t)e^{-jk\omega_0t}dt
\]

零次系数为平均值。实信号的正负频率系数互为共轭，合成实余弦时要同时计入两项。

**第 2 步**　周期决定基波角频率 \(2\pi\)。

**第 3 步**　直流项不旋转，另两个相反方向旋转的单位相量虚部抵消。

**第 4 步**

\[
x(t)=2+e^{j2\pi t}+e^{-j2\pi t}=2+2\cos(2\pi t).
\]

## 作答

均值 2，峰值 4，半周期处为零。单边系数一对应实余弦幅度二。

---

[← 上一问](/wiki/basics/signal-processing/paper-03-12/)　[全卷目录](/wiki/basics/signal-processing/paper-03/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-03-14/)
