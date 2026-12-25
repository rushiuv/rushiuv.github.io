{
  "title": "第一次混频的两份矩形",
  "description": "西安邮电大学 2021 · 第四题(2) · 综合题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-24/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 综合题 · 第四题(2)

如图 2（a）所示系统，若输入信号

\[
f(t)=\frac{\sin t}{\pi t}
\]

\(s(t)=\cos(1000t)\)，低通滤波器的频率响应如图 2（b）所示，其相位特性 \(\varphi(\omega)=0\)。试求

（1）信号 \(f(t)\) 的频谱 \(F(j\omega)\)，画出其频谱图。

（2）信号 \(y_1(t)\) 的频谱 \(Y_1(j\omega)\)。

（3）输出信号 \(y(t)\) 的频谱 \(Y(j\omega)\)。

（4）输出信号 \(y(t)\)。

![题图](/images/signal819/diagrams/24-26.svg)

**本题各问**　[混频前的基带矩形](/wiki/basics/signal-processing/paper-24-26/)　·　**第一次混频的两份矩形**　·　[二次混频后的输出频谱](/wiki/basics/signal-processing/paper-24-28/)　·　[同步解调的时域输出](/wiki/basics/signal-processing/paper-24-29/)

## 解题过程

**本问**　第一次混频的两份矩形

输入 \(\sin t/(\pi t)\) 乘 \(\cos1000t\)，求首次输出谱。

**第 1 步**　利用欧拉公式，把实载波分为两个方向旋转的复指数。

\[
\cos(\omega_ct)=\frac{e^{j\omega_ct}+e^{-j\omega_ct}}2
\]

\[
\sin(\omega_ct)=\frac{e^{j\omega_ct}-e^{-j\omega_ct}}{2j}
\]

正指数使频谱右移，负指数使频谱左移。每经过一次乘法都要保留相应系数。

**第 2 步**　输入谱 \(F\) 宽二高一，余弦展开成两个权重各半的复指数。

**第 3 步**

\[
Y_1=[F(\omega-1000)+F(\omega+1000)]/2.
\]

![解答图](/images/signal819/diagrams/ans-24-27.svg)

## 作答

在 \(999<|\omega|<1001\) 各有一块高二分之一的矩形，基带暂时为空。

---

[← 上一问](/wiki/basics/signal-processing/paper-24-26/)　[全卷目录](/wiki/basics/signal-processing/paper-24/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-24-28/)
