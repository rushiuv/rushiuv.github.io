{
  "title": "三个抽样函数相乘的带宽",
  "description": "重庆邮电大学 2021 · 第17题(1) · 综合题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-32/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 综合题 · 第17题(1)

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

**本题各问**　**三个抽样函数相乘的带宽**　·　[从采样谱副本找最大周期](/wiki/basics/signal-processing/paper-32-24/)

## 解题过程

**本问**　三个抽样函数相乘的带宽

设

\[
\mathrm{Sa}(v)=\sin v/v
\]

求

\[
w(t)=\mathrm{Sa}(60\pi t)\mathrm{Sa}^2(50\pi t)
\]

 的最高频率。

**第 1 步**　乘积中共有三个矩形谱参与卷积，两个相同因子也要分别计数。卷积积分有重叠时，频率由三个支集内的频率相加得到，最右边界等于三个正边界之和。

**第 2 步**　每个抽样函数对应矩形谱，边界由自变量的角频率系数给出。

**第 3 步**　先除以 \(2\pi\) 得 30 Hz 和 25 Hz。

**第 4 步**　平方使两个 25 Hz 半宽的矩形卷成半宽 50 Hz 的三角形，再与半宽 30 Hz 的矩形卷积。

**第 5 步**

\[
B=30+25+25=80\ \mathrm{Hz}
\]

## 作答

最高频率按谱支集上界取 80 Hz。只有频域相乘时才取交集，这里发生在时域的乘法会让频率相加。

---

[← 上一问](/wiki/basics/signal-processing/paper-32-22/)　[全卷目录](/wiki/basics/signal-processing/paper-32/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-32-24/)
