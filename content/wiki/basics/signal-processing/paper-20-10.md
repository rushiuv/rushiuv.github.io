{
  "title": "两个单位圆外极点怎样实现稳定",
  "description": "四川大学 2020 · 第一题第10小题 · 填空题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-20/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 填空题 · 第一题第10小题

离散稳定 LTI 系统的系统函数

\[
H(z)=\frac1{z^2-3z-10}
\]

则 \(h(n)=\)＿＿。

## 解题过程

稳定离散系统 \(H(z)=1/(z^2-3z-10)\)，求单位样值响应。

**第 1 步**　判定有界输入有界输出稳定性时，连续系统检查冲激响应绝对可积，离散系统检查绝对可和。

\[
\int_{-\infty}^{\infty}|h(t)|dt<\infty,\qquad \sum_n|h[n]|<\infty
\]

在变换域中分别对应虚轴、单位圆落在收敛域内。仅有极点位置时还要确认支撑方向。

**第 2 步**　两个极点是 5、−2。

**第 3 步**　稳定性要求包含单位圆，故收敛域为 \(|z|<2\)。

**第 4 步**　把 \(H\) 写成 \([1/(z-5)-1/(z+2)]/7\)，每项按 \(z/a\) 展开得到 \(-a^{n-1}u[-n]\)。

## 作答

\[
h[n]=[(-2)^{n-1}-5^{n-1}]u[-n]/7
\]

第零项为 −0.1，与 \(H(0)\) 一致。

---

[← 上一问](/wiki/basics/signal-processing/paper-20-09/)　[全卷目录](/wiki/basics/signal-processing/paper-20/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-20-11/)
