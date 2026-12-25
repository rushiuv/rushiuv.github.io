{
  "title": "零点能否保证响应衰减",
  "description": "华北电力大学 2021 · 第一题第8小题 · 选择题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-12/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 选择题 · 第一题第8小题

下列说法不正确的是（　）。

**A.** \(H(z)\) 在单位圆内的极点所对应的响应序列为衰减的，即当 \(k\to\infty\) 时，响应均趋于 0

**B.** \(H(z)\) 在单位圆上的一阶极点所对应的响应函数为稳态响应

**C.** \(H(z)\) 在单位圆上的高阶极点或单位圆外的极点，其所对应的响应序列都是递增的，即当 \(k\to\infty\) 时，响应均趋于 \(\infty\)

**D.** \(H(z)\) 的零点在单位圆内所对应的响应序列为衰减的，即当 \(k\to\infty\) 时，响应均趋于 0

## 解题过程

比较因果系统的内圆极点、单位圆简单极点、重极点和内圆零点对响应的解释，找错误项。

**第 1 步**　用一个内圆零点和一个外圆极点构造反例。

\[
H(z)=\frac{z}{z-2},\quad|z|>2
\]

零点在原点，冲激响应却按 \(2^n\) 增长，不能用零点位置替代极点判稳。

**第 2 步**　极点半径控制指数包络，重极点附加时间多项式。

**第 3 步**　零点只会改变加权或引起消去。

**第 4 步**　例如 \(H=(z-1/2)/(z-2)\) 的零点在内，因果极点却在外，响应增长。

## 作答

选 D，内圆零点不能推出衰减。题中增长应理解为包络，负极点或复极点可使样本振荡。

---

[← 上一问](/wiki/basics/signal-processing/paper-12-07/)　[全卷目录](/wiki/basics/signal-processing/paper-12/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-12-09/)
