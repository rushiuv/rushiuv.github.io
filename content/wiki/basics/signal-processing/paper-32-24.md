{
  "title": "从采样谱副本找最大周期",
  "description": "重庆邮电大学 2021 · 第17题(2) · 综合题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-32/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 综合题 · 第17题(2)

某系统结构如题 17 图所示，

\[
x_1(t)=\mathrm{Sa}(60\pi t)
\]

\[
x_2(t)=\mathrm{Sa}^2(50\pi t)
\]

\[
p(t)=\sum_{n=-\infty}^{\infty}\delta(t-nT)
\]

（1）\(w(t)\) 的最高频率是多少赫兹？

（2）为了确保能从 \(w_p(t)\) 中完全恢复出 \(w(t)\)，试确定 \(T\) 的最大值。

![题图](/images/signal819/diagrams/32-23.svg)

**本题各问**　[三个抽样函数相乘的带宽](/wiki/basics/signal-processing/paper-32-23/)　·　**从采样谱副本找最大周期**

## 解题过程

**本问**　从采样谱副本找最大周期

连续信号频谱支集为 \([-80,80]\) Hz，端点为零。用周期为 \(T\) 的理想冲激串采样，求能恢复信号的最大周期。

**第 1 步**　在连续时间中用单位冲激列相乘，频域对应等间距复制。若周期为 \(T\)，则

\[
\Omega_s=2\pi/T,\qquad X_s(j\Omega)=\frac1T\sum_k X(j(\Omega-k\Omega_s))
\]

若改看离散序列的数字频率，用 \(\omega=\Omega T\) 把每秒弧度换成每拍弧度。

**第 2 步**　采样把整张频谱以 \(1/T\) Hz 为间距平移复制。

**第 3 步**　中央谱的右边界在 80，右邻谱的左边界在 \(1/T-80\)。

**第 4 步**　要求后者不小于前者。

**第 5 步**

\[
1/T-80\ge80
\]

## 作答

\(T_{\max}=1/160\) 秒，即 6.25 ms。此处两端为零，理想条件允许相接。实际滤波器需要过渡带，应再缩短周期。

---

[← 上一问](/wiki/basics/signal-processing/paper-32-23/)　[全卷目录](/wiki/basics/signal-processing/paper-32/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-32-25/)
