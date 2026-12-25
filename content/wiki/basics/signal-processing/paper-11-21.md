{
  "title": "正弦混频的差谱",
  "description": "海南大学 2021 · 第六题第1小题(a) · 综合题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-11/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 综合题 · 第六题第1小题(a)

题六图 1 中，假设 \(f(t)\) 的频谱如题六图 2 所示，其中 \(\omega_0\gg\omega_m\)。

（1）画出 \(f_Q(t)\) 和 \(f_I(t)\) 的频谱。

（2）画出 \(g_Q(t)\) 和 \(g_I(t)\) 的频谱。

（3）画出 \(g(t)=g_I(t)-jg_Q(t)\) 的频谱。

（4）对 \(f(t)\) 进行满足奈奎斯特采样定理的采样和对 \(g(t)\) 进行奈奎斯特采样，有何区别？

原卷注记“原题有误，我们对原题进行了完善。”

![题图](/images/signal819/diagrams/11-21.svg)

**本题各问**　**正弦混频的差谱**　·　[余弦混频的和谱](/wiki/basics/signal-processing/paper-11-22/)　·　[正交支路低通后剩下什么](/wiki/basics/signal-processing/paper-11-23/)　·　[同相支路低通后剩下什么](/wiki/basics/signal-processing/paper-11-24/)　·　[为什么同相减去虚数倍正交支路](/wiki/basics/signal-processing/paper-11-25/)　·　[射频直接采样与复基带采样](/wiki/basics/signal-processing/paper-11-26/)

## 解题过程

**本问**　正弦混频的差谱

实带通信号以 \(\pm\omega_0\) 为中心，半宽 \(\omega_m\ll\omega_0\)。正频幅度由 0.5 线性升至 1，负频镜像。求 \(f_Q=f\sin\omega_0t\) 的频谱。

**第 1 步**　利用欧拉公式，把实载波分为两个方向旋转的复指数。

\[
\cos(\omega_ct)=\frac{e^{j\omega_ct}+e^{-j\omega_ct}}2
\]

\[
\sin(\omega_ct)=\frac{e^{j\omega_ct}-e^{-j\omega_ct}}{2j}
\]

正指数使频谱右移，负指数使频谱左移。每经过一次乘法都要保留相应系数。

**第 2 步**　正弦拆成两支符号相反的复指数。

**第 3 步**　正向搬移附带 \(1/(2j)\)，负向搬移附带其相反数。

**第 4 步**

\[
F_Q(\omega)=\frac{F(\omega-\omega_0)-F(\omega+\omega_0)}{2j}
\]

![解答图](/images/signal819/diagrams/ans-11-21.svg)

## 作答

图中三块中心在

\[
-2\omega_0,0,2\omega_0
\]

两外块幅度减半。中央两份作复数差，只有幅度图时无法唯一确定中央幅度。

---

[← 上一问](/wiki/basics/signal-processing/paper-11-20/)　[全卷目录](/wiki/basics/signal-processing/paper-11/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-11-22/)
