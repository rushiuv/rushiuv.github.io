{
  "title": "反因果序列的最内圆",
  "description": "西安邮电大学 2021 · 第二题第8小题 · 选择题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-24/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 选择题 · 第二题第8小题

\(f(k)\) 的 \(z\) 变换

\[
F(z)=\frac{2z^2}{(z+1)(z+2)(z+3)}
\]

 的原函数 \(f(k)\) 是反因果序列，则 \(F(z)\) 的收敛域为（　）。

**A.** \(|z|<1\)

**B.** \(|z|>2\)

**C.** \(|z|<3\)

**D.** \(|z|>3\)

## 解题过程

\[
F=2z^2/[(z+1)(z+2)(z+3)]
\]

 对应反因果序列，求收敛域。

**第 1 步**　令三个分母因子分别为零，得到极点半径 1、2、3。纯左边序列对每个极点都要求在内侧展开，三个圆盘求交后只保留半径最小的一个。

**第 2 步**　三个极点模分别是一、二、三。

**第 3 步**　反因果要求全部向左展开，故半径必须同时小于每个极点模，最小模决定约束。

## 作答

选 A，\(|z|<1\)。分子原点零点不改变这个外边界。

---

[← 上一问](/wiki/basics/signal-processing/paper-24-18/)　[全卷目录](/wiki/basics/signal-processing/paper-24/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-24-20/)
