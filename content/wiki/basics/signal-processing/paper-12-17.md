{
  "title": "二次分母的正负两根",
  "description": "华北电力大学 2021 · 第二题第6小题 · 填空题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-12/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 填空题 · 第二题第6小题

已知某离散信号的单边 \(z\) 变换为

\[
x(z)=\frac{z^2}{z^2-z-2}
\]

（\(|z|>2\)），其逆变换 \(x(n)=\)＿＿。

## 解题过程

求 \(X(z)=z^2/(z^2-z-2)\)、\(|z|>2\) 的逆变换。

**第 1 步**　将分母写成 \((z-2)(z+1)\)，令两个部分分式的系数为 \(A,B\)。

\[
A+B=1,\qquad A-2B=0
\]

解得

\[
A=2/3,B=1/3
\]

题设外域要求两项都按右边序列展开。

**第 2 步**　分母为 \((z-2)(z+1)\)。

**第 3 步**　按 \(z/(z-a)\) 拆分，系数满足

\[
A+B=1,A-2B=0
\]

即 \(2/3,1/3\)。

**第 4 步**　外侧域说明两项均向右展开。

## 作答

\[
x[n]=(\tfrac23 2^n+\tfrac13(-1)^n)u[n].
\]

 前两拍为一、一。代根可排除把两根误写为负二和正一。

---

[← 上一问](/wiki/basics/signal-processing/paper-12-16/)　[全卷目录](/wiki/basics/signal-processing/paper-12/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-12-18/)
