{
  "title": "采样副本通过低通、微分与希尔伯特系统",
  "description": "四川大学 2020 · 第七题 · 综合题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-20/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 综合题 · 第七题

系统如下图 4 所示，输入信号 \(f(t)\) 经理想采样后通过三个子系统得到输出 \(y(t)\)。已知输入 \(f(t)=2+\cos10t\)，采样角频率

\[
\omega_s=25\ \mathrm{rad/s}
\]

子系统 1 为理想低通滤波器，其频率响应函数

\[
H_1(j\omega)=\begin{cases}0,&|\omega|>20\ \mathrm{rad/s}\\1,&|\omega|<20\ \mathrm{rad/s}\end{cases}
\]

子系统 2 为微分器（即当输入为 \(x(t)\) 时，输出为 \(x'(t)\)）。子系统 3 的冲激响应 \(h_3(t)=1/(\pi t)\)，求输出信号 \(y(t)\)。

![题图](/images/signal819/diagrams/20-37.svg)

## 解题过程

\(2+\cos10t\) 由单位面积冲激列以角频率 25 采样，依次通过截止 20 的单位低通、微分器、主值核 \(1/(\pi t)\)，求输出。

**第 1 步**　在连续时间中用单位冲激列相乘，频域对应等间距复制。若周期为 \(T\)，则

\[
\Omega_s=2\pi/T,\qquad X_s(j\Omega)=\frac1T\sum_k X(j(\Omega-k\Omega_s))
\]

若改看离散序列的数字频率，用 \(\omega=\Omega T\) 把每秒弧度换成每拍弧度。

**第 2 步**　采样周期为 \(2\pi/25\)，所有谱副本按周期倒数缩放。

**第 3 步**　低通除直流、正负 10 外还放行最近复制谱的正负 15。

**第 4 步**　微分与希尔伯特核相乘，得到

\[
j\omega(-j\operatorname{sgn}\omega)=|\omega|
\]

直流消失。

## 作答

\[
y(t)=\frac{125}{\pi}\cos10t+\frac{375}{2\pi}\cos15t
\]

第二频率是 \(25-10=15\)，汇编末行写成 5，与前面的频谱不一致。

---

[← 上一问](/wiki/basics/signal-processing/paper-20-36/)　[全卷目录](/wiki/basics/signal-processing/paper-20/)　[多校试题](/wiki/basics/signal-processing/papers/)
