{
  "title": "单位圆外部展开",
  "description": "武汉理工大学 2021 · 第七题(1) · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-22/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第七题(1)

已知

\[
H(z)=\frac{2z^2-0.5z}{z^2-1.5z+0.5}
\]

试求其所有可能的 \(h(k)\)。

**本题各问**　**单位圆外部展开**　·　[环形域对应双边响应](/wiki/basics/signal-processing/paper-22-21/)　·　[内圆对应左边响应](/wiki/basics/signal-processing/paper-22-22/)

## 解题过程

**本问**　单位圆外部展开

\[
H=(2z^2-0.5z)/(z^2-1.5z+0.5)
\]

求最外侧收敛域对应的响应。

**第 1 步**　判定有界输入有界输出稳定性时，连续系统检查冲激响应绝对可积，离散系统检查绝对可和。

\[
\int_{-\infty}^{\infty}|h(t)|dt<\infty,\qquad \sum_n|h[n]|<\infty
\]

在变换域中分别对应虚轴、单位圆落在收敛域内。仅有极点位置时还要确认支撑方向。

**第 2 步**　先分解为 \(3z/(z-1)-z/(z-0.5)\)。

**第 3 步**　当 \(|z|>1\)，两项均按 \(z^{-1}\) 的幂展开，序列从零号开始。

**第 4 步**

\[
h[k]=(3-0.5^k)u[k]
\]

## 作答

是因果响应，尾部趋于三，绝对和发散。

---

[← 上一问](/wiki/basics/signal-processing/paper-22-19/)　[全卷目录](/wiki/basics/signal-processing/paper-22/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-22-21/)
