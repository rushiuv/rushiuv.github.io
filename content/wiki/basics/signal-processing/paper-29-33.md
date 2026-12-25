{
  "title": "相干解调中的固定相位误差",
  "description": "中国科学院大学 2021 · 第八题第1小题 · 综合题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-29/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 综合题 · 第八题第1小题

语音信号 \(m(t)\)，经过双边带调制后为

\[
s(t)=m(t)\cos\omega_ct
\]

（1）本地信号副本为

\[
c(t)=\cos(\omega_ct+\Delta\varphi)
\]

（\(\Delta\varphi\) 为常数），有相位偏差，对于 \(x(t)=s(t)\cdot c(t)\) 是否可以无失真解调该信号？如能，说明调制方法；若不能，说明原因。

（2）若解调信号的频率含有偏差，即

\[
c_2(t)=\cos(\omega_c+\Delta\omega)t
\]

 对信号解调有何影响，是否可以无失真解调，并说明原因？

![题图](/images/signal819/diagrams/29-33.svg)

**本题各问**　**相干解调中的固定相位误差**　·　[本振频率偏差为何造成周期性衰落](/wiki/basics/signal-processing/paper-29-34/)

## 解题过程

**本问**　相干解调中的固定相位误差

\(s=m(t)\cos\omega_ct\)，接收端乘

\[
\cos(\omega_ct+\Delta\varphi)
\]

 再低通。常数相差会不会失真？

**第 1 步**　利用欧拉公式，把实载波分为两个方向旋转的复指数。

\[
\cos(\omega_ct)=\frac{e^{j\omega_ct}+e^{-j\omega_ct}}2
\]

\[
\sin(\omega_ct)=\frac{e^{j\omega_ct}-e^{-j\omega_ct}}{2j}
\]

正指数使频谱右移，负指数使频谱左移。每经过一次乘法都要保留相应系数。

**第 2 步**　积化和差得到一项二倍载频和一项常数倍基带。

**第 3 步**　滤掉远端分量，剩下

\[
x(t)=\tfrac12m(t)\cos\Delta\varphi
\]

相差只影响固定增益，没有改变波形内部各时刻的比例。

## 作答

若余弦非零，已知相差时可乘 \(2/\cos\Delta\varphi\) 恢复。正交时单路输出为零，无法恢复。靠近正交时也会明显放大噪声。

---

[← 上一问](/wiki/basics/signal-processing/paper-29-32/)　[全卷目录](/wiki/basics/signal-processing/paper-29/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-29-34/)
