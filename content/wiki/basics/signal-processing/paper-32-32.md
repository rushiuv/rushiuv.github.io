{
  "title": "如何从单边带复原消息",
  "description": "重庆邮电大学 2021 · 第19题(3) · 综合题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-32/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 综合题 · 第19题(3)

在题 19 图（a）所示的系统结构中，子系统 \(H_1(j\omega)\) 的单位冲激响应 \(h_1(t)=\frac1{\pi t}\)，信号 \(f(t)\) 的频谱 \(F(j\omega)\) 如图（b）所示。

（1）求 \(H_1(j\omega)\) 的表达式。

（2）绘制出信号 \(x_1(t)\) 和 \(x_2(t)\) 的频谱图。

（3）设计一个同步解调系统，能从 \(s(t)\) 中完全恢复出 \(f(t)\)，画出所设计系统的结构框图。

![题图](/images/signal819/diagrams/32-29.svg)

**本题各问**　[希尔伯特变换器的正负频率相移](/wiki/basics/signal-processing/paper-32-29/)　·　[同相支路的两座半圆谱](/wiki/basics/signal-processing/paper-32-30/)　·　[正交支路为何在载频处翻号](/wiki/basics/signal-processing/paper-32-31/)　·　**如何从单边带复原消息**

## 解题过程

**本问**　如何从单边带复原消息

信号

\[
s=f\cos4t+\hat f\sin4t
\]

\(\hat f\) 为希尔伯特变换，消息带宽为 2 rad/s。设计同步解调结构。

**第 1 步**　利用欧拉公式，把实载波分为两个方向旋转的复指数。

\[
\cos(\omega_ct)=\frac{e^{j\omega_ct}+e^{-j\omega_ct}}2
\]

\[
\sin(\omega_ct)=\frac{e^{j\omega_ct}-e^{-j\omega_ct}}{2j}
\]

正指数使频谱右移，负指数使频谱左移。每经过一次乘法都要保留相应系数。

**第 2 步**　本振取同相的 \(2\cos4t\)。

**第 3 步**　第一支路乘后含原消息和一份八弧度每秒的调制项，第二支路乘后只剩倍频项。

**第 4 步**

\[
2s\cos4t=f+f\cos8t+\hat f\sin8t
\]

高频镜像最近处是 6 rad/s，因此可选截止为 3 rad/s 的单位低通。

![解答图](/images/signal819/diagrams/ans-32-32.svg)

## 作答

先相乘再低通，得到 \(f(t)\)。本振若缺少倍数 2，输出只剩原来一半。选择 3 给通带和最近镜像都留出了余量。

---

[← 上一问](/wiki/basics/signal-processing/paper-32-31/)　[全卷目录](/wiki/basics/signal-processing/paper-32/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-32-33/)
