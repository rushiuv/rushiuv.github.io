{
  "title": "每隔六秒复制信号的级数系数",
  "description": "四川大学 2020 · 第一题第3小题 · 填空题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-20/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 填空题 · 第一题第3小题

已知连续非周期信号 \(f(t)\) 的傅里叶变换为

\[
F(j\omega)=\frac{\sin2\omega}\omega e^{-j2\omega}
\]

对该信号进行周期延拓，周期为 6 的周期信号 \(f_T(t)\) 的傅里叶级数系数 \(a_k\) 为＿＿。

## 解题过程

已知

\[
F(j\omega)=e^{-j2\omega}\sin(2\omega)/\omega
\]

将原信号按周期 6 叠加，求指数傅里叶系数。

**第 1 步**　先由周期求基波角频率，再在任一完整周期内投影。

\[
\omega_0=\frac{2\pi}{T},\qquad c_k=\frac1T\int_{t_0}^{t_0+T}x(t)e^{-jk\omega_0t}dt
\]

零次系数为平均值。实信号的正负频率系数互为共轭，合成实余弦时要同时计入两项。

**第 2 步**　各副本的一周期积分拼成原函数全轴积分，因此系数为 \(F(jk\pi/3)/6\)。

**第 3 步**　取

\[
\operatorname{Sa}(v)=\sin v/v
\]

把比例因子 2 提出来。

## 作答

\[
a_k=\tfrac13\operatorname{Sa}(2k\pi/3)e^{-j2k\pi/3}
\]

零阶取极限为三分之一，等于原信号面积除以周期。

---

[← 上一问](/wiki/basics/signal-processing/paper-20-02/)　[全卷目录](/wiki/basics/signal-processing/paper-20/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-20-04/)
