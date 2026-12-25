{
  "title": "乘余弦后四块谱怎样摆放",
  "description": "陆军工程大学 2021 · 第四题第3小题(B) · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-15/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第四题第3小题(B)

信号 \(f(t)\) 经过图 9（a）所示系统时，分别画出 A、B、C 三点的频谱图。其中信号频谱 \(F(\omega)\)、系统函数 \(H_1(\omega)\) 和 \(H_2(\omega)\) 分别如图 9（b）所示。

![题图](/images/signal819/diagrams/15-28.svg)

**本题各问**　[高通先切除基带](/wiki/basics/signal-processing/paper-15-28/)　·　**乘余弦后四块谱怎样摆放**　·　[阶梯滤波器截短外侧谱块](/wiki/basics/signal-processing/paper-15-30/)

## 解题过程

**本问**　乘余弦后四块谱怎样摆放

A 点频谱在 \(10<|\omega|<20\) 为一，其他为零。乘 \(\cos10t\) 后求 B 点谱。

**第 1 步**　利用欧拉公式，把实载波分为两个方向旋转的复指数。

\[
\cos(\omega_ct)=\frac{e^{j\omega_ct}+e^{-j\omega_ct}}2
\]

\[
\sin(\omega_ct)=\frac{e^{j\omega_ct}-e^{-j\omega_ct}}{2j}
\]

正指数使频谱右移，负指数使频谱左移。每经过一次乘法都要保留相应系数。

**第 2 步**　余弦分成两个幅度一半的复指数，故

\[
B(\omega)=[A(\omega-10)+A(\omega+10)]/2
\]

**第 3 步**　正侧原块产生零至十和二十至三十，负侧镜像。

![解答图](/images/signal819/diagrams/ans-15-29.svg)

## 作答

在 \(|\omega|<10\) 与 \(20<|\omega|<30\) 高度均为一半，其余为零。中心两块首尾相接，没有在整段叠加。

---

[← 上一问](/wiki/basics/signal-processing/paper-15-28/)　[全卷目录](/wiki/basics/signal-processing/paper-15/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-15-30/)
