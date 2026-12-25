{
  "title": "等阶 Z 变换的环域逆解",
  "description": "天津大学 2021 · 第一题第6小题(2) · 简答题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-21/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 简答题 · 第一题第6小题(2)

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

**本题各问**　[拉氏条带决定双边展开](/wiki/basics/signal-processing/paper-21-24/)　·　**等阶 Z 变换的环域逆解**

## 解题过程

**本问**　等阶 Z 变换的环域逆解

\(F=(z^2+1)/(z^2+z-2)\) 且 \(1<|z|<2\)，求原序列。

**第 1 步**　两问的关键都是由收敛域选定展开方向。拉氏条带的左边界极点产生右边指数，右边界极点产生左边指数。Z 平面环域的内边界极点对应右边序列，外边界极点对应左边序列。

**第 2 步**　按标准型拆成

\[
-1/2+(5/6)z/(z+2)+(2/3)z/(z-1)
\]

**第 3 步**　负二在环外按左边展开，正一在环内按右边展开，常数保留脉冲。

## 作答

\[
f[k]=-\tfrac12\delta[k]-\tfrac56(-2)^ku[-k-1]+\tfrac23u[k].
\]

 两侧收敛域相交正是所给环域。

---

[← 上一问](/wiki/basics/signal-processing/paper-21-24/)　[全卷目录](/wiki/basics/signal-processing/paper-21/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-21-26/)
