{
  "title": "末级低通后形成谷形谱",
  "description": "中国海洋大学 2021 · 第七题(4) · 作图与分析题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-28/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 作图与分析题 · 第七题(4)

图 3a 所示系统输入为 \(x(t)\)，输出为 \(y(t)\)。系统函数 \(H_1(j\omega)\) 与 \(H_2(j\omega)\) 如图 3b 所示。输入信号的傅里叶变换 \(X(j\omega)\) 如图 3c 所示，确定并画出 \(x_p(t)\)、\(g(t)\)、\(g_p(t)\)、\(y(t)\) 的频谱图。

![题图](/images/signal819/diagrams/28-14.svg)

**本题各问**　[三角形谱初次上变频](/wiki/basics/signal-processing/paper-28-14/)　·　[带通截取内侧半边](/wiki/basics/signal-processing/paper-28-15/)　·　[第二次搬移生成四个斜边](/wiki/basics/signal-processing/paper-28-16/)　·　**末级低通后形成谷形谱**

## 解题过程

**本问**　末级低通后形成谷形谱

二次搬移后，中央谱由原点零线性升至 \(\pm2w\) 的四分之一，另有 \(6w<|\omega|<8w\) 的外带。通过截止 \(3w\) 的单位低通，画输出谱。

**第 1 步**　利用欧拉公式，把实载波分为两个方向旋转的复指数。

\[
\cos(\omega_ct)=\frac{e^{j\omega_ct}+e^{-j\omega_ct}}2
\]

\[
\sin(\omega_ct)=\frac{e^{j\omega_ct}-e^{-j\omega_ct}}{2j}
\]

正指数使频谱右移，负指数使频谱左移。每经过一次乘法都要保留相应系数。

**第 2 步**　比较边缘，中央全部在截止以内，外带全部在截止以外。

**第 3 步**　两次余弦各带来半幅，故正半边斜率是 \(1/(8w)\)。

**第 4 步**

\[
Y(\omega)=\begin{cases}|\omega|/(8w)&|\omega|<2w\\0&|\omega|>2w\end{cases}
\]

![末级低通后形成谷形谱](/images/signal819/papers/paper-28-17.svg)

## 作答

原点为零，正负二格内侧达到峰值四分之一，外部归零。虽然最后一级为低通，前端选边已经改变了谱形。

---

[← 上一问](/wiki/basics/signal-processing/paper-28-16/)　[全卷目录](/wiki/basics/signal-processing/paper-28/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-28-18/)
