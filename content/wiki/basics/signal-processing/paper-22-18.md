{
  "title": "镜像零点让幅频曲线简化",
  "description": "武汉理工大学 2021 · 第五题(3) · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-22/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第五题(3)

已知某系统初始松弛，零极点图如下所示，且

\[
H(s)|_{s=0}=-1
\]

求（1）系统函数 \(H(s)\)。

（2）若激励信号为 \(e(t)=\varepsilon(t)\)，求零状态响应 \(r_{zs}(t)\)，自由响应以及强迫响应。

（3）画出 \(H(s)\) 的幅频图。

![题图](/images/signal819/diagrams/22-16.svg)

**本题各问**　[由直流增益定比例](/wiki/basics/signal-processing/paper-22-16/)　·　[阶跃启动的零状态响应](/wiki/basics/signal-processing/paper-22-17/)　·　[初始松弛时为何仍有自由项](/wiki/basics/signal-processing/paper-22-17b/)　·　[恒定输入对应的强迫项](/wiki/basics/signal-processing/paper-22-17c/)　·　**镜像零点让幅频曲线简化**

## 解题过程

**本问**　镜像零点让幅频曲线简化

画

\[
H=2(s-1)/[(s+1)(s+2)]
\]

 的幅频特性。

**第 1 步**　把频响看成复平面上的点，记实部为 \(A\)、虚部为 \(B\)。

\[
|H|^2=A^2+B^2,\qquad\phi=\operatorname{atan2}(B,A)
\]

分式的幅值相除、相位相减。频响为零的频点没有确定的相位。

**第 2 步**　虚轴上

\[
|j\omega-1|=|j\omega+1|
\]

因此零点与一个极点对模的贡献抵消，但相位仍受它们影响。

**第 3 步**

\[
|H(j\omega)|=2/\sqrt{4+\omega^2}
\]

![镜像零点让幅频曲线简化](/images/signal819/papers/paper-22-18.svg)

## 作答

原点高度一，正负二处为 \(1/\sqrt2\)，高频按反比衰减。作关于纵轴对称的低通曲线。

---

[← 上一问](/wiki/basics/signal-processing/paper-22-17c/)　[全卷目录](/wiki/basics/signal-processing/paper-22/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-22-19/)
