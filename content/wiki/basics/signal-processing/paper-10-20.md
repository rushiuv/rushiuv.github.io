{
  "title": "Z 平面旋转半周",
  "description": "国防科技大学 2021 · 第二题第5小题 · 填空题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-10/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 填空题 · 第二题第5小题

已知离散时间信号 \(x(n)\) 和 \(x_1(n)\) 的 \(z\) 变换分别为

\[
x(n)\leftrightarrow X(z)
\]

、

\[
x_1(n)\leftrightarrow X_1(z)
\]

且 \(X_1(z)=X(-z)\)，则 \(x(n)\) 和 \(x_1(n)\) 的关系为 \(x_1(n)=\)＿＿。

## 解题过程

已知 \(X_1(z)=X(-z)\)，求 \(x_1[n]\) 与 \(x[n]\) 的关系。

**第 1 步**　将复变量逐项替换。

\[
X(-z)=\sum_n x[n](-1)^{-n}z^{-n}
\]

整数幂满足 \((-1)^{-n}=(-1)^n\)。偶拍不变，奇拍反号。

**第 2 步**　把 \(-z\) 代入定义，

\[
(-z)^{-n}=(-1)^nz^{-n}
\]

**第 3 步**　偶数拍符号不变，奇数拍反号。

**第 4 步**

\[
x_1[n]=(-1)^nx[n]
\]

## 作答

在单位圆上等价于频谱平移 \(\pi\)，收敛环半径保持不变。

---

[← 上一问](/wiki/basics/signal-processing/paper-10-19/)　[全卷目录](/wiki/basics/signal-processing/paper-10/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-10-21/)
