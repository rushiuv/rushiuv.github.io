{
  "title": "正负交替采样的双边三角谱",
  "description": "厦门大学 2020 · 第6题(1) · 综合题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-19/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 综合题 · 第6题(1)

图（a）所示是一个用交替符号冲激串（图（c））来采样的信号系统，输入信号的傅里叶变换 \(F(j\omega)\) 如图（b）所示。对于

\[
T_s<\frac\pi{2\omega_m}
\]

求下列各问。

（1）画出 \(f_p(t)\) 和 \(y(t)\) 的频谱。（2）确定一个能够从 \(f_p(t)\) 中恢复 \(f(t)\) 的系统。（3）确定一个能够从 \(y(t)\) 中恢复 \(f(t)\) 的系统。（4）确定一个既能从 \(f_p(t)\) 又能从 \(y(t)\) 恢复 \(f(t)\) 的用 \(\omega_m\) 表示的最大 \(T_s\)。

![题图](/images/signal819/diagrams/19-12.svg)

**本题各问**　**正负交替采样的双边三角谱**　·　[如何恢复交替符号采样的信号](/wiki/basics/signal-processing/paper-19-13/)　·　[半边谱怎样拼回完整基带](/wiki/basics/signal-processing/paper-19-14/)　·　[题给采样限制与理论上限](/wiki/basics/signal-processing/paper-19-15/)

## 解题过程

**本问**　正负交替采样的双边三角谱

输入谱为顶点 \((0,1)\)、底边 \([-\omega_m,\omega_m]\) 的三角形。冲激列间隔 \(T_s<\pi/(2\omega_m)\)，权重为 \((-1)^n\)。令 \(a=\pi/T_s\)，滤波通带 \(a<|\omega|<3a\)，画采样与输出频谱。

**第 1 步**　在连续时间中用单位冲激列相乘，频域对应等间距复制。若周期为 \(T\)，则

\[
\Omega_s=2\pi/T,\qquad X_s(j\Omega)=\frac1T\sum_k X(j(\Omega-k\Omega_s))
\]

若改看离散序列的数字频率，用 \(\omega=\Omega T\) 把每秒弧度换成每拍弧度。

**第 2 步**　交替符号等于在每个采样点乘 \(e^{jat}\)，使原本间距 \(2a\) 的各副本统一右移 \(a\)。

**第 3 步**

\[
F_p(\omega)=\frac1{T_s}\sum_kF(\omega-(2k+1)a)
\]

![正负交替采样的双边三角谱](/images/signal819/papers/paper-19-12.svg)

## 作答

在所有奇数倍 \(a\) 处画峰高 \(1/T_s\) 的完整三角形。滤波后只剩 \(a,-3a\) 的右半和 \(-a,3a\) 的左半。

---

[← 上一问](/wiki/basics/signal-processing/paper-19-11/)　[全卷目录](/wiki/basics/signal-processing/paper-19/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-19-13/)
