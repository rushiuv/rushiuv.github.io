{
  "title": "如何恢复交替符号采样的信号",
  "description": "厦门大学 2020 · 第6题(2) · 综合题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-19/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 综合题 · 第6题(2)

图（a）所示是一个用交替符号冲激串（图（c））来采样的信号系统，输入信号的傅里叶变换 \(F(j\omega)\) 如图（b）所示。对于

\[
T_s<\frac\pi{2\omega_m}
\]

求下列各问。

（1）画出 \(f_p(t)\) 和 \(y(t)\) 的频谱。（2）确定一个能够从 \(f_p(t)\) 中恢复 \(f(t)\) 的系统。（3）确定一个能够从 \(y(t)\) 中恢复 \(f(t)\) 的系统。（4）确定一个既能从 \(f_p(t)\) 又能从 \(y(t)\) 恢复 \(f(t)\) 的用 \(\omega_m\) 表示的最大 \(T_s\)。

![题图](/images/signal819/diagrams/19-12.svg)

**本题各问**　[正负交替采样的双边三角谱](/wiki/basics/signal-processing/paper-19-12/)　·　**如何恢复交替符号采样的信号**　·　[半边谱怎样拼回完整基带](/wiki/basics/signal-processing/paper-19-14/)　·　[题给采样限制与理论上限](/wiki/basics/signal-processing/paper-19-15/)

## 解题过程

**本问**　如何恢复交替符号采样的信号

\[
f_p=\sum_n(-1)^nf(nT_s)\delta(t-nT_s)
\]

原带宽 \(\omega_m\)，\(a=\pi/T_s>2\omega_m\)。设计恢复系统。

**第 1 步**　在连续时间中用单位冲激列相乘，频域对应等间距复制。若周期为 \(T\)，则

\[
\Omega_s=2\pi/T,\qquad X_s(j\Omega)=\frac1T\sum_k X(j(\Omega-k\Omega_s))
\]

若改看离散序列的数字频率，用 \(\omega=\Omega T\) 把每秒弧度换成每拍弧度。

**第 2 步**　用 \(\cos(at)\) 点乘冲激列，落点处本振值为 \((-1)^n\)，与已有符号相乘恢复正权。

**第 3 步**　普通采样谱中心回到零，最近副本中心为 \(2a\)。

**第 4 步**

\[
\omega_m\le\omega_c<2a-\omega_m
\]

## 作答

随后低通，通带增益取 \(T_s\) 抵消采样谱高度因子。此处本振不用乘二，因为每个冲激正好落在正负峰。

---

[← 上一问](/wiki/basics/signal-processing/paper-19-12/)　[全卷目录](/wiki/basics/signal-processing/paper-19/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-19-14/)
