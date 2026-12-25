{
  "title": "拉氏条带决定双边展开",
  "description": "天津大学 2021 · 第一题第6小题(1) · 简答题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-21/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 简答题 · 第一题第6小题(1)

（1）\(f(t)\) 的双边拉普拉斯变换

\[
F(s)=\frac{2s+3}{(s+1)(s+2)}
\]

\[
-2<\operatorname{Re}[s]<-1
\]

求 \(f(t)\)。

（2）已知

\[
F(z)=\frac{z^2+1}{z^2+z-2}
\]

收敛域为 \(1<|z|<2\)，求 \(f(k)\)。

**本题各问**　**拉氏条带决定双边展开**　·　[等阶 Z 变换的环域逆解](/wiki/basics/signal-processing/paper-21-25/)

## 解题过程

**本问**　拉氏条带决定双边展开

已知

\[
F=(2s+3)/[(s+1)(s+2)]
\]

\(-2<\Re s<-1\)，求原函数。

**第 1 步**　两问的关键都是由收敛域选定展开方向。拉氏条带的左边界极点产生右边指数，右边界极点产生左边指数。Z 平面环域的内边界极点对应右边序列，外边界极点对应左边序列。

**第 2 步**　分解为 \(1/(s+1)+1/(s+2)\)。

**第 3 步**　收敛域在负一左侧，所以第一项对应负的左边指数。

**第 4 步**　负二右侧则对应通常的右边指数。

## 作答

\[
f=-e^{-t}u(-t)+e^{-2t}u(t).
\]

 左侧不能漏负号，可直接在负半轴积分验证。

---

[← 上一问](/wiki/basics/signal-processing/paper-21-23/)　[全卷目录](/wiki/basics/signal-processing/paper-21/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-21-25/)
