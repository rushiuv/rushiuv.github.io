{
  "title": "采样周期未知时怎样画输出谱",
  "description": "西北工业大学 2020 · 第四题(3) · 综合题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-25/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 综合题 · 第四题(3)

如图所示信号，已知

\[
f(t)=\frac{\sin(\frac\pi4 t)}{\pi t}
\]

\[
h(t)=\frac{\sin(\frac\pi8 t)}{\pi t}
\]

（1）求 \(F(j\omega)\) 并画出其频谱图。

（2）求 \(H(j\omega)\) 并画出其频谱图。

（3）求 \(Y(j\omega)\) 并画出其频谱图。

![题图](/images/signal819/diagrams/25-15.svg)

**本题各问**　[从抽样函数读输入谱宽](/wiki/basics/signal-processing/paper-25-15/)　·　[系统理想低通的截止点](/wiki/basics/signal-processing/paper-25-16/)　·　**采样周期未知时怎样画输出谱**

## 解题过程

**本问**　采样周期未知时怎样画输出谱

分别计算单次取样和周期取样的结果。

**第 1 步**　图中乘法器只写了 \(\delta(t-nT)\)。若 \(n\) 固定，只取一个样本，乘积为 \(f(nT)\delta(t-nT)\)。低通后

\[
Y=f(nT)e^{-j\omega nT}G_{\pi/8}(\omega)
\]

其中 \(G_a\) 在 \(|\omega|<a\) 取 1，带外取 0。若按周期抽样理解，须对全部整数 \(n\) 求和。

**第 2 步**　记 \(G_a\) 为半宽 \(a\) 的单位矩形。

**第 3 步**　采样后各谱复制到 \(2k\pi/T\) 并除以周期，低通只保留通带内叠加值。

**第 4 步**

\[
Y=\frac{G_{\pi/8}(\omega)}T\sum_kG_{\pi/4}(\omega-2k\pi/T)
\]

![解答图](/images/signal819/diagrams/ans-25-17.svg)

## 作答

按单次取样，通带内幅度为 \(|f(nT)|\)，相位由延时与样值符号决定。按周期取样，若 \(T<16/3\)，邻谱尚未进入通带，画半宽 \(\pi/8\)、高 \(1/T\) 的矩形。否则须逐段计数叠加副本。下图仅对应周期取样且邻谱未进入通带的情形。

---

[← 上一问](/wiki/basics/signal-processing/paper-25-16/)　[全卷目录](/wiki/basics/signal-processing/paper-25/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-25-18/)
