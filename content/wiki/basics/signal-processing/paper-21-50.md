{
  "title": "学硕卷的同步恢复框图",
  "description": "天津大学 2021 · 第七题(2) · 综合题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-21/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 综合题 · 第七题(2)

（学硕）系统结构如图 9 所示，\(H(j\omega)\) 为带通滤波器，幅频特性如图 10。输入 \(x(t)\) 是带限信号，最高频率 \(\omega_m=\pi/4\)，

\[
P(t)=\sum_{k=-\infty}^{+\infty}\delta(t-4k)
\]

（1）若带通滤波器相频特性如图 11 所示，求系统响应 \(y(t)\)。

（2）能从 \(y(t)\) 中恢复原始信号 \(x(t)\) 吗？若能，请画出恢复系统的系统框图。

![题图](/images/signal819/diagrams/21-49.svg)

**本题各问**　[学硕卷的正负频相移合成](/wiki/basics/signal-processing/paper-21-49/)　·　**学硕卷的同步恢复框图**

## 解题过程

**本问**　学硕卷的同步恢复框图

原信号限于 \(|\omega|<\pi/4\)，输出为 \(x(t)\sin(2\pi t)/2\)。能否恢复，怎样搭建系统？

**第 1 步**　把已调信号再乘同相正弦。

\[
\tfrac12x(t)\sin^2(2\pi t)=\tfrac14x(t)[1-\cos(4\pi t)]
\]

最近的高频副本从 \(4\pi-\pi/4\) 开始，远离基带。保留基带后还要补偿四分之一的比例。

**第 2 步**　将输出再乘相同相位的 \(\sin(2\pi t)\)。

**第 3 步**　平方降幂后得到

\[
v=\tfrac14x(t)[1-\cos(4\pi t)].
\]

 基带缩到四分之一，另两份副本在正负 \(4\pi\)，与原带充分分离。

![解答图](/images/signal819/diagrams/ans-21-50.svg)

## 作答

可以恢复。接入通带增益四、截止 \(2\pi\) 的理想低通即可。相位要同步，不能直接除以有零点的正弦。

---

[← 上一问](/wiki/basics/signal-processing/paper-21-49/)　[全卷目录](/wiki/basics/signal-processing/paper-21/)　[多校试题](/wiki/basics/signal-processing/papers/)
