{
  "title": "两次混频为何只剩四分之一",
  "description": "长安大学 2021 · 第四题第3小题 · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-27/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第四题第3小题

已知 LTI 系统如下图所示，求 \(y(t)\)。

![题图](/images/signal819/diagrams/27-33.svg)

## 解题过程

输入三角谱在零频高为 1，至 \(\pm\omega_0\) 线性降为零，外侧为零。乘 \(\cos\omega_0t\)，经单位带通

\[
\omega_0<|\omega|<3\omega_0
\]

再乘同一余弦并经单位低通 \(|\omega|<\omega_0\)，求输出。

**第 1 步**　利用欧拉公式，把实载波分为两个方向旋转的复指数。

\[
\cos(\omega_ct)=\frac{e^{j\omega_ct}+e^{-j\omega_ct}}2
\]

\[
\sin(\omega_ct)=\frac{e^{j\omega_ct}-e^{-j\omega_ct}}{2j}
\]

正指数使频谱右移，负指数使频谱左移。每经过一次乘法都要保留相应系数。

**第 2 步**　第一次相乘把三角谱向左右平移，各减半。

**第 3 步**　带通只留下正侧三角的右半和负侧三角的左半。

**第 4 步**　第二次混频又使幅度减半，正侧向左、负侧向右的两片恰好在基带拼回原谱，其他副本被低通截去。

## 作答

\[
y(t)=f(t)/4
\]

两片各占半边频带，没有在整个基带叠加。孤立端点不影响反变换。

---

[← 上一问](/wiki/basics/signal-processing/paper-27-32/)　[全卷目录](/wiki/basics/signal-processing/paper-27/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-27-34/)
