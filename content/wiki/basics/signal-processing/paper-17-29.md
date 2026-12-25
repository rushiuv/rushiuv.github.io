{
  "title": "如何把两个外侧半谱拼回基带",
  "description": "南京大学 2021 · 第九题第2小题 · 综合题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-17/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 综合题 · 第九题第2小题

带限信号 \(x(t)\) 的傅里叶变换 \(X(j\omega)\) 如图所示。有信号

\[
g(t)=x(t)\cos\omega_ct-[x(t)\cos\omega_ct]*\frac{\sin\omega_ct}{\pi t}
\]

其中 \(\omega_c=3\omega_m\)，\(*\) 为卷积。

（1）画出 \(g(t)\) 的频谱 \(G(j\omega)\)。

（2）如何从 \(g(t)\) 恢复出信号 \(x(t)\)，请具体说明方法和理由。

![题图](/images/signal819/diagrams/17-28.svg)

**本题各问**　[从双边带中减去内侧半谱](/wiki/basics/signal-processing/paper-17-28/)　·　**如何把两个外侧半谱拼回基带**

## 解题过程

**本问**　如何把两个外侧半谱拼回基带

调制载频为 \(3\omega_m\)，只保留正负载频外侧的半谱，各高为原谱的一半。怎样由此恢复原信号？

**第 1 步**　利用欧拉公式，把实载波分为两个方向旋转的复指数。

\[
\cos(\omega_ct)=\frac{e^{j\omega_ct}+e^{-j\omega_ct}}2
\]

\[
\sin(\omega_ct)=\frac{e^{j\omega_ct}-e^{-j\omega_ct}}{2j}
\]

正指数使频谱右移，负指数使频谱左移。每经过一次乘法都要保留相应系数。

**第 2 步**　再乘同相同频余弦。

**第 3 步**　正侧外半谱左移至正基带，负侧外半谱右移至负基带，拼成原谱的四分之一。

**第 4 步**　另两份搬移到二倍载频以外。

## 作答

接增益 4 的低通，截止角频率取

\[
\omega_m<\omega_L<2\omega_c
\]

例如 \(2\omega_m\)。相位需同步，否则正负半谱会发生不同旋转。

---

[← 上一问](/wiki/basics/signal-processing/paper-17-28/)　[全卷目录](/wiki/basics/signal-processing/paper-17/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-17-30/)
