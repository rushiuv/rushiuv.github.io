{
  "title": "载频为何要高于基带宽度三倍",
  "description": "电子科技大学 2021 · 第四题第2小题 · 综合题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-05/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 综合题 · 第四题第2小题

如图是一个用于幅度调制的非线性系统，先将调制信号 \(x(t)\) 与载波信号 \(\cos\omega_ct\) 之和取平方，再通过一个带通滤波器获得幅度已调信号。假定输入 \(x(t)\) 为带限信号，即 \(|\omega|>\omega_m\) 时，\(X(j\omega)=0\)。要使滤波器输出 \(y(t)\) 成为 \(x(t)\) 幅度调制的结果，即

\[
y(t)=x(t)\cos\omega_ct
\]

（1）确定带通滤波器的参数 \(A\)，以及 \(\omega_L\) 和 \(\omega_H\) 的取值范围。

（2）给出 \(\omega_c\) 和 \(\omega_m\) 之间应满足的必要约束条件。

![题图](/images/signal819/diagrams/05-14.svg)

**本题各问**　[平方律调制器的通带与增益](/wiki/basics/signal-processing/paper-05-14/)　·　**载频为何要高于基带宽度三倍**

## 解题过程

**本问**　载频为何要高于基带宽度三倍

带宽 \(\omega_m\) 的输入与余弦载波相加后平方，希望仅以带通提取调制项，载频需满足什么限制？

**第 1 步**　利用欧拉公式，把实载波分为两个方向旋转的复指数。

\[
\cos(\omega_ct)=\frac{e^{j\omega_ct}+e^{-j\omega_ct}}2
\]

\[
\sin(\omega_ct)=\frac{e^{j\omega_ct}-e^{-j\omega_ct}}{2j}
\]

正指数使频谱右移，负指数使频谱左移。每经过一次乘法都要保留相应系数。

**第 2 步**　最低目标频率为 \(\omega_c-\omega_m\)，基带平方项可能延伸到 \(2\omega_m\)。

**第 3 步**　若二者重叠，频率相同的成分经过同一滤波器就无法区分。

**第 4 步**　高侧还要求

\[
\omega_c+\omega_m<2\omega_c
\]

约束较弱。

## 作答

理论临界为 \(\omega_c=3\omega_m\)。对任意可能带边有谱线的信号应取

\[
\omega_c>3\omega_m
\]

实际滤波器还需给过渡带留空间。

---

[← 上一问](/wiki/basics/signal-processing/paper-05-14/)　[全卷目录](/wiki/basics/signal-processing/paper-05/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-05-16/)
