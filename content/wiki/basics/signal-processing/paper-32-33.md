{
  "title": "一次反射如何写成双抽头系统",
  "description": "重庆邮电大学 2021 · 第20题(1) · 综合题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-32/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 综合题 · 第20题(1)

题 20 图是一种双径通信信道系统模型，包含一条直接路径和一条单次反射路径的传播信道，\(x(k)\) 表示发射信号，\(y(k)\) 代表接收到的信号，\(\alpha\) 表示路径的增益，D 为延时器，延时一个时间单位。

（1）求系统函数 \(H(z)\)。

（2）当 \(\alpha=0.9\) 时，定性画出系统的幅频特性曲线。

（3）设计一个可从输出信号 \(y(k)\) 中还原出 \(x(k)\) 的因果稳定系统，求该系统的系统函数 \(H^{inv}(z)\)。

![题图](/images/signal819/diagrams/32-33.svg)

**本题各问**　**一次反射如何写成双抽头系统**　·　[反射系数为零点九的幅频图](/wiki/basics/signal-processing/paper-32-34/)　·　[消除单次反射需要多长的逆滤波器](/wiki/basics/signal-processing/paper-32-35/)

## 解题过程

**本问**　一次反射如何写成双抽头系统

直达信号与增益 \(\alpha\)、延时一拍的反射信号相加，求系统函数。

**第 1 步**　令 \(D\) 表示一个单位延迟。下标每减一，变换中多一个负幂。

\[
D^m x[n]=x[n-m]\longleftrightarrow z^{-m}X(z)
\]

这个变换对按双边变换书写。用单边变换处理非零历史时，要另列起始项。

**第 2 步**　输入样点一份直接到达，另一份存一拍再到达。

**第 3 步**　输出为 \(x[k]+\alpha x[k-1]\)，延迟在 Z 域中只引入一阶负幂。

**第 4 步**

\[
H(z)=1+\alpha z^{-1}
\]

## 作答

送入单位样值，只会在第零拍和第一拍分别读到 1 和 \(\alpha\)。没有反馈，后面不会连续出现反射。

---

[← 上一问](/wiki/basics/signal-processing/paper-32-32/)　[全卷目录](/wiki/basics/signal-processing/paper-32/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-32-34/)
