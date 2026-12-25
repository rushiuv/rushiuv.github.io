{
  "title": "消除单次反射需要多长的逆滤波器",
  "description": "重庆邮电大学 2021 · 第20题(3) · 综合题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-32/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 综合题 · 第20题(3)

题 20 图是一种双径通信信道系统模型，包含一条直接路径和一条单次反射路径的传播信道，\(x(k)\) 表示发射信号，\(y(k)\) 代表接收到的信号，\(\alpha\) 表示路径的增益，D 为延时器，延时一个时间单位。

（1）求系统函数 \(H(z)\)。

（2）当 \(\alpha=0.9\) 时，定性画出系统的幅频特性曲线。

（3）设计一个可从输出信号 \(y(k)\) 中还原出 \(x(k)\) 的因果稳定系统，求该系统的系统函数 \(H^{inv}(z)\)。

![题图](/images/signal819/diagrams/32-33.svg)

**本题各问**　[一次反射如何写成双抽头系统](/wiki/basics/signal-processing/paper-32-33/)　·　[反射系数为零点九的幅频图](/wiki/basics/signal-processing/paper-32-34/)　·　**消除单次反射需要多长的逆滤波器**

## 解题过程

**本问**　消除单次反射需要多长的逆滤波器

给定 \(y[k]=x[k]+0.9x[k-1]\)，设计因果稳定的恢复系统。

**第 1 步**　判定有界输入有界输出稳定性时，连续系统检查冲激响应绝对可积，离散系统检查绝对可和。

\[
\int_{-\infty}^{\infty}|h(t)|dt<\infty,\qquad \sum_n|h[n]|<\infty
\]

在变换域中分别对应虚轴、单位圆落在收敛域内。仅有极点位置时还要确认支撑方向。

**第 2 步**　由接收值减去上一拍已恢复值的 0.9 倍即可逐拍恢复。

**第 3 步**　这个反馈会产生无限长的交替衰减尾巴。

**第 4 步**

\[
H_{\rm inv}(z)=\frac1{1+0.9z^{-1}},\quad |z|>0.9
\]

冲激响应为 \((-0.9)^ku[k]\)，绝对和为 10。

## 作答

因果且稳定。频率接近 \(\pi\) 时原通道只有 0.1 倍，逆系统会放大该频段噪声十倍，精确反演并不保证低噪声。

---

[← 上一问](/wiki/basics/signal-processing/paper-32-34/)　[全卷目录](/wiki/basics/signal-processing/paper-32/)　[多校试题](/wiki/basics/signal-processing/papers/)
