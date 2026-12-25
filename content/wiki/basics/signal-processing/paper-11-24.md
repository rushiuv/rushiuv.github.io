{
  "title": "同相支路低通后剩下什么",
  "description": "海南大学 2021 · 第六题第2小题(b) · 综合题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-11/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 综合题 · 第六题第2小题(b)

题六图 1 中，假设 \(f(t)\) 的频谱如题六图 2 所示，其中 \(\omega_0\gg\omega_m\)。

（1）画出 \(f_Q(t)\) 和 \(f_I(t)\) 的频谱。

（2）画出 \(g_Q(t)\) 和 \(g_I(t)\) 的频谱。

（3）画出 \(g(t)=g_I(t)-jg_Q(t)\) 的频谱。

（4）对 \(f(t)\) 进行满足奈奎斯特采样定理的采样和对 \(g(t)\) 进行奈奎斯特采样，有何区别？

原卷注记“原题有误，我们对原题进行了完善。”

![题图](/images/signal819/diagrams/11-21.svg)

**本题各问**　[正弦混频的差谱](/wiki/basics/signal-processing/paper-11-21/)　·　[余弦混频的和谱](/wiki/basics/signal-processing/paper-11-22/)　·　[正交支路低通后剩下什么](/wiki/basics/signal-processing/paper-11-23/)　·　**同相支路低通后剩下什么**　·　[为什么同相减去虚数倍正交支路](/wiki/basics/signal-processing/paper-11-25/)　·　[射频直接采样与复基带采样](/wiki/basics/signal-processing/paper-11-26/)

## 解题过程

**本问**　同相支路低通后剩下什么

实带通信号在 \(\pm\omega_0\) 附近，半宽 \(\omega_m\ll\omega_0\)。余弦混频后通过只保留基带的单位低通，求 \(G_I\)。

**第 1 步**　利用欧拉公式，把实载波分为两个方向旋转的复指数。

\[
\cos(\omega_ct)=\frac{e^{j\omega_ct}+e^{-j\omega_ct}}2
\]

\[
\sin(\omega_ct)=\frac{e^{j\omega_ct}-e^{-j\omega_ct}}{2j}
\]

正指数使频谱右移，负指数使频谱左移。每经过一次乘法都要保留相应系数。

**第 2 步**　余弦混频产生正负方向平移的两份频谱。

**第 3 步**　二倍载频附近的项全部被截去，只在 \(|\omega|\le\omega_m\) 内有

\[
G_I(\omega)=[F(\omega+\omega_0)+F(\omega-\omega_0)]/2
\]

![解答图](/images/signal819/diagrams/ans-11-24.svg)

## 作答

带外为零。若正频带实值线性地由 0.5 升至 1，负频带为镜像，两项平均后得到高 0.75 的矩形。

---

[← 上一问](/wiki/basics/signal-processing/paper-11-23/)　[全卷目录](/wiki/basics/signal-processing/paper-11/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-11-25/)
