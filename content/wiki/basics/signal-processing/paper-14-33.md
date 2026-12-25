{
  "title": "三种频率通过四抽头滤波器",
  "description": "昆明理工大学 2021 · 第四题第6小题(2) · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-14/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第四题第6小题(2)

如下图所示系统，求（1）该系统的频率响应 \(H(e^{j\omega})\)。

（2）若该系统的输入信号为连续时间信号

\[
f(t)=1+2\cos(\omega_0t)+3\cos(2\omega_0t)
\]

 经取样得到的离散序列 \(f(k)\)，已知 \(\omega_0=200\pi\) rad/s，取样频率 \(f_s=600\) Hz，求系统的稳态输出 \(y_{ss}(k)\)。

![题图](/images/signal819/diagrams/14-32.svg)

**本题各问**　[四个对称抽头的 FIR 频率响应](/wiki/basics/signal-processing/paper-14-32/)　·　**三种频率通过四抽头滤波器**

## 解题过程

**本问**　三种频率通过四抽头滤波器

输入

\[
1+2\cos(200\pi t)+3\cos(400\pi t)
\]

 按 600 Hz 采样，送入抽头 1、2、2、1 的 FIR，求稳态输出。

**第 1 步**　令 \(D\) 表示一个单位延迟。下标每减一，变换中多一个负幂。

\[
D^m x[n]=x[n-m]\longleftrightarrow z^{-m}X(z)
\]

这个变换对按双边变换书写。用单边变换处理非零历史时，要另列起始项。

**第 2 步**　采样后两条数字频率为 \(\pi/3,2\pi/3\)。

**第 3 步**　代入抽头多项式

\[
1+2q+2q^2+q^3=(1+q)(1+q+q^2)
\]

其中 \(q=e^{-j\omega}\)。

**第 4 步**　直流增益 6，第一频率增益 \(-2\sqrt3j\)，第二频率正好遇零点。

## 作答

\[
y[k]=6+4\sqrt3\sin(\pi k/3)
\]

第一频率滞后四分之一周期，第二频率完全消失。代入第零拍可核得输出为 6。

---

[← 上一问](/wiki/basics/signal-processing/paper-14-32/)　[全卷目录](/wiki/basics/signal-processing/paper-14/)　[多校试题](/wiki/basics/signal-processing/papers/)
