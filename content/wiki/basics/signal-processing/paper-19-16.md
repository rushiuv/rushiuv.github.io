{
  "title": "零极点旋转与指数加权",
  "description": "厦门大学 2020 · 第7题(1) · 综合题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-19/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 综合题 · 第7题(1)

已知一个二阶因果线性时不变系统 \(H_1(z)\)，其零极点如图（a）所示，现考虑另一个二阶因果线性时不变系统 \(H_2(z)\)，其零极点如图（b）所示。存在一个序列 \(g(n)\)，使得下面三个条件都满足。

（i）\(g(n)h_1(n)=h_2(n)\)。（ii）\(g(n)=0\)，\(n<0\)。（iii）

\[
\sum_{n=0}^\infty |g(n)|=3
\]

（1）求 \(g(n)\)。（2）\(H_1(z)\)、\(H_2(z)\) 是什么滤波器，\(g(n)\) 的作用是什么？

![题图](/images/signal819/diagrams/19-16.svg)

**本题各问**　**零极点旋转与指数加权**　·　[高通与低通如何互换](/wiki/basics/signal-processing/paper-19-17/)

## 解题过程

**本问**　零极点旋转与指数加权

第一系统零极点半径 \(3/4\)，第二系统半径 \(1/2\) 且整体旋转半周。两系统因果，要求 \(g[n]h_1[n]=h_2[n]\)，\(g\) 因果且绝对和三，求一个相容解。

**第 1 步**　先把有理式分子分母的公因子约掉。分子的根给出零点，分母的根给出极点。若写成延迟多项式，需先同乘同次幂并检查原点有无新增因子。复根在实系数多项式中成共轭对。

**第 2 步**　乘 \(r^n\) 会把变换改成 \(H_1(z/r)\)，全部零极点乘 \(r\)。

**第 3 步**　半径比为 \(2/3\)，相位差为半周，所以取 \(r=-2/3\)。

**第 4 步**

\[
g[n]=(-2/3)^nu[n]
\]

## 作答

绝对和为 \(1/(1-2/3)=3\)。此解取两个系统首样点增益相同。仅凭零极点图与绝对和无法排除增益符号歧义。

---

[← 上一问](/wiki/basics/signal-processing/paper-19-15/)　[全卷目录](/wiki/basics/signal-processing/paper-19/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-19-17/)
