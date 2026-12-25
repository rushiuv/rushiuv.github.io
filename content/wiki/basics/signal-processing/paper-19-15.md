{
  "title": "题给采样限制与理论上限",
  "description": "厦门大学 2020 · 第6题(4) · 综合题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-19/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 综合题 · 第6题(4)

图（a）所示是一个用交替符号冲激串（图（c））来采样的信号系统，输入信号的傅里叶变换 \(F(j\omega)\) 如图（b）所示。对于

\[
T_s<\frac\pi{2\omega_m}
\]

求下列各问。

（1）画出 \(f_p(t)\) 和 \(y(t)\) 的频谱。（2）确定一个能够从 \(f_p(t)\) 中恢复 \(f(t)\) 的系统。（3）确定一个能够从 \(y(t)\) 中恢复 \(f(t)\) 的系统。（4）确定一个既能从 \(f_p(t)\) 又能从 \(y(t)\) 恢复 \(f(t)\) 的用 \(\omega_m\) 表示的最大 \(T_s\)。

![题图](/images/signal819/diagrams/19-12.svg)

**本题各问**　[正负交替采样的双边三角谱](/wiki/basics/signal-processing/paper-19-12/)　·　[如何恢复交替符号采样的信号](/wiki/basics/signal-processing/paper-19-13/)　·　[半边谱怎样拼回完整基带](/wiki/basics/signal-processing/paper-19-14/)　·　**题给采样限制与理论上限**

## 解题过程

**本问**　题给采样限制与理论上限

带宽 \(\omega_m\) 的三角谱按正负交替抽样，后接 \(a<|\omega|<3a\) 的带通，\(a=\pi/T_s\)。求两处都可恢复的间隔上限。

**第 1 步**　在连续时间中用单位冲激列相乘，频域对应等间距复制。若周期为 \(T\)，则

\[
\Omega_s=2\pi/T,\qquad X_s(j\Omega)=\frac1T\sum_k X(j(\Omega-k\Omega_s))
\]

若改看离散序列的数字频率，用 \(\omega=\Omega T\) 把每秒弧度换成每拍弧度。

**第 2 步**　原题先限定 \(T_s<\pi/(2\omega_m)\)，在此域内上确界为 \(\pi/(2\omega_m)\)。

**第 3 步**　若单独推导不混叠条件，奇数副本中心间隔为 \(2a\)，相邻三角形各占半宽 \(\omega_m\)，只要求 \(a\ge\omega_m\)。

## 作答

放宽预设后，半谱搬回基带的最近干扰从 \(2a-\omega_m\) 开始，仍允许 \(T_s\le\pi/\omega_m\)。参考解把题设上限当成必要条件，须区分两种问法。

---

[← 上一问](/wiki/basics/signal-processing/paper-19-14/)　[全卷目录](/wiki/basics/signal-processing/paper-19/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-19-16/)
