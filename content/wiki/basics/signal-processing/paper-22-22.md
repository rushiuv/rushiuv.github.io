{
  "title": "内圆对应左边响应",
  "description": "武汉理工大学 2021 · 第七题(3) · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-22/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第七题(3)

已知

\[
H(z)=\frac{2z^2-0.5z}{z^2-1.5z+0.5}
\]

试求其所有可能的 \(h(k)\)。

**本题各问**　[单位圆外部展开](/wiki/basics/signal-processing/paper-22-20/)　·　[环形域对应双边响应](/wiki/basics/signal-processing/paper-22-21/)　·　**内圆对应左边响应**

## 解题过程

**本问**　内圆对应左边响应

\[
H=(2z^2-0.5z)/(z^2-1.5z+0.5)
\]

求 \(|z|<0.5\) 时的响应。

**第 1 步**　令 \(q=z^{-1}\)。设两项分母依次为 \(1-q\) 和 \(1-q/2\)。比较分子系数得到

\[
A+B=2,\quad A/2+B=1/2
\]

解得

\[
A=3,B=-1
\]

收敛环决定每项向左还是向右展开。

**第 2 步**　将 \(3z/(z-1)-z/(z-0.5)\) 的两项都按 \(z\) 的正幂展开。

**第 3 步**　内域变换对为

\[
z/(z-a)\leftrightarrow-a^ku[-k-1]
\]

**第 4 步**

\[
h[k]=(0.5^k-3)u[-k-1]
\]

## 作答

首个非零点在负一，取值负一。三个互斥区域已经覆盖全部可能的有理逆变换。

---

[← 上一问](/wiki/basics/signal-processing/paper-22-21/)　[全卷目录](/wiki/basics/signal-processing/paper-22/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-22-23/)
