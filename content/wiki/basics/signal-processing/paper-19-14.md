{
  "title": "半边谱怎样拼回完整基带",
  "description": "厦门大学 2020 · 第6题(3) · 综合题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-19/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 综合题 · 第6题(3)

图（a）所示是一个用交替符号冲激串（图（c））来采样的信号系统，输入信号的傅里叶变换 \(F(j\omega)\) 如图（b）所示。对于

\[
T_s<\frac\pi{2\omega_m}
\]

求下列各问。

（1）画出 \(f_p(t)\) 和 \(y(t)\) 的频谱。（2）确定一个能够从 \(f_p(t)\) 中恢复 \(f(t)\) 的系统。（3）确定一个能够从 \(y(t)\) 中恢复 \(f(t)\) 的系统。（4）确定一个既能从 \(f_p(t)\) 又能从 \(y(t)\) 恢复 \(f(t)\) 的用 \(\omega_m\) 表示的最大 \(T_s\)。

![题图](/images/signal819/diagrams/19-12.svg)

**本题各问**　[正负交替采样的双边三角谱](/wiki/basics/signal-processing/paper-19-12/)　·　[如何恢复交替符号采样的信号](/wiki/basics/signal-processing/paper-19-13/)　·　**半边谱怎样拼回完整基带**　·　[题给采样限制与理论上限](/wiki/basics/signal-processing/paper-19-15/)

## 解题过程

**本问**　半边谱怎样拼回完整基带

\(a=\pi/T_s>2\omega_m\)。交替采样后经 \(a<|\omega|<3a\) 单位带通，保留各奇数中心处的半边谱，求从输出 \(y\) 恢复 \(f\) 的系统。

**第 1 步**　在连续时间中用单位冲激列相乘，频域对应等间距复制。若周期为 \(T\)，则

\[
\Omega_s=2\pi/T,\qquad X_s(j\Omega)=\frac1T\sum_k X(j(\Omega-k\Omega_s))
\]

若改看离散序列的数字频率，用 \(\omega=\Omega T\) 把每秒弧度换成每拍弧度。

**第 2 步**　令 \(v=2y\cos(at)\)，则

\[
V(\omega)=Y(\omega-a)+Y(\omega+a)
\]

**第 3 步**　正频基带来自 \(a\) 的右半，负频基带来自 \(-a\) 的左半。

**第 4 步**　每边都只有一份贡献，故本振要乘二。

## 作答

再用增益 \(T_s\) 的低通，截止可取 \(a\)。在原点若考虑离散直流谱线须约定边界半增益，题给连续谱的单点无碍。

---

[← 上一问](/wiki/basics/signal-processing/paper-19-13/)　[全卷目录](/wiki/basics/signal-processing/paper-19/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-19-15/)
