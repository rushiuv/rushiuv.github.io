{
  "title": "从指数分母读阶梯函数",
  "description": "武汉理工大学 2021 · 第一题第4小题 · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-22/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第一题第4小题

已知象函数

\[
F(s)=\frac1{s(e^s-e^{-s})}
\]

则 \(f(t)=\) ＿＿。

## 解题过程

按单边拉普拉斯变换求 \(F=1/[s(e^s-e^{-s})]\) 的原函数。

**第 1 步**　先看支撑区间。对从零开始的右边普通函数，可用

\[
F(s)=\int_0^\infty f(t)e^{-st}dt
\]

若使用双边变换还要计入负时间部分。指数衰减条件决定结果适用的收敛半平面。

**第 2 步**　分子分母同乘 \(e^{-s}\)，得到

\[
e^{-s}/[s(1-e^{-2s})]
\]

**第 3 步**　在右半平面把第二个因子展开为延迟间距二的几何级数。

**第 4 步**

\[
f(t)=\sum_{m=0}^\infty u(t-1-2m)
\]

## 作答

第一次在一秒跳升，之后每逢正奇数秒增加一，阶梯只升不降。

---

[← 上一问](/wiki/basics/signal-processing/paper-22-03/)　[全卷目录](/wiki/basics/signal-processing/paper-22/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-22-05/)
