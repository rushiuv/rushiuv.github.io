{
  "title": "平方律调制器的通带与增益",
  "description": "电子科技大学 2021 · 第四题第1小题 · 综合题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-05/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 综合题 · 第四题第1小题

如图是一个用于幅度调制的非线性系统，先将调制信号 \(x(t)\) 与载波信号 \(\cos\omega_ct\) 之和取平方，再通过一个带通滤波器获得幅度已调信号。假定输入 \(x(t)\) 为带限信号，即 \(|\omega|>\omega_m\) 时，\(X(j\omega)=0\)。要使滤波器输出 \(y(t)\) 成为 \(x(t)\) 幅度调制的结果，即

\[
y(t)=x(t)\cos\omega_ct
\]

（1）确定带通滤波器的参数 \(A\)，以及 \(\omega_L\) 和 \(\omega_H\) 的取值范围。

（2）给出 \(\omega_c\) 和 \(\omega_m\) 之间应满足的必要约束条件。

![题图](/images/signal819/diagrams/05-14.svg)

**本题各问**　**平方律调制器的通带与增益**　·　[载频为何要高于基带宽度三倍](/wiki/basics/signal-processing/paper-05-15/)

## 解题过程

**本问**　平方律调制器的通带与增益

将带宽 \(\omega_m\) 的 \(x(t)\) 与 \(\cos\omega_ct\) 相加、平方、带通，目标为 \(x(t)\cos\omega_ct\)。求增益及正频率通带范围。

**第 1 步**　利用欧拉公式，把实载波分为两个方向旋转的复指数。

\[
\cos(\omega_ct)=\frac{e^{j\omega_ct}+e^{-j\omega_ct}}2
\]

\[
\sin(\omega_ct)=\frac{e^{j\omega_ct}-e^{-j\omega_ct}}{2j}
\]

正指数使频谱右移，负指数使频谱左移。每经过一次乘法都要保留相应系数。

**第 2 步**　展开平方得到基带平方项、两倍目标项、直流及二倍载频项。

**第 3 步**　平方项频谱为自卷积，最高到 \(2\omega_m\)。

**第 4 步**　应保留 \(\omega_c\pm\omega_m\) 间的全部信号，同时排除两边杂项。

## 作答

增益为 \(1/2\)。

\[
2\omega_m<\omega_L\le\omega_c-\omega_m
\]

同时

\[
\omega_c+\omega_m\le\omega_H<2\omega_c
\]

负频率镜像。若边界不含杂散谱线，亦可按理想极限取相接边界。

---

[← 上一问](/wiki/basics/signal-processing/paper-05-13/)　[全卷目录](/wiki/basics/signal-processing/paper-05/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-05-15/)
