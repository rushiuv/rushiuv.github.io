{
  "title": "第二次搬移生成四个斜边",
  "description": "中国海洋大学 2021 · 第七题(3) · 作图与分析题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-28/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 作图与分析题 · 第七题(3)

图 3a 所示系统输入为 \(x(t)\)，输出为 \(y(t)\)。系统函数 \(H_1(j\omega)\) 与 \(H_2(j\omega)\) 如图 3b 所示。输入信号的傅里叶变换 \(X(j\omega)\) 如图 3c 所示，确定并画出 \(x_p(t)\)、\(g(t)\)、\(g_p(t)\)、\(y(t)\) 的频谱图。

![题图](/images/signal819/diagrams/28-14.svg)

**本题各问**　[三角形谱初次上变频](/wiki/basics/signal-processing/paper-28-14/)　·　[带通截取内侧半边](/wiki/basics/signal-processing/paper-28-15/)　·　**第二次搬移生成四个斜边**　·　[末级低通后形成谷形谱](/wiki/basics/signal-processing/paper-28-17/)

## 解题过程

**本问**　第二次搬移生成四个斜边

\(G\) 在 \(3w<|\omega|<5w\) 为 \((|\omega|-3w)/(4w)\)，其余零。将 \(g(t)\) 乘 \(\cos(3wt)\)，画 \(G_p\)。

**第 1 步**　利用欧拉公式，把实载波分为两个方向旋转的复指数。

\[
\cos(\omega_ct)=\frac{e^{j\omega_ct}+e^{-j\omega_ct}}2
\]

\[
\sin(\omega_ct)=\frac{e^{j\omega_ct}-e^{-j\omega_ct}}{2j}
\]

正指数使频谱右移，负指数使频谱左移。每经过一次乘法都要保留相应系数。

**第 2 步**　左右各移三格，幅度再次减半。

**第 3 步**　正侧原区间一支移到零至二，另一支移到六至八，负侧作镜像。

**第 4 步**

\[
G_p(\omega)=\tfrac12[G(\omega-3w)+G(\omega+3w)]
\]

![第二次搬移生成四个斜边](/images/signal819/papers/paper-28-16.svg)

## 作答

中央两片从零往两边升至四分之一，外侧两片从正负六往正负八升至同一高度，二到六的间隙为零。

---

[← 上一问](/wiki/basics/signal-processing/paper-28-15/)　[全卷目录](/wiki/basics/signal-processing/paper-28/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-28-17/)
