{
  "title": "高通与低通如何互换",
  "description": "厦门大学 2020 · 第7题(2) · 综合题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-19/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 综合题 · 第7题(2)

已知一个二阶因果线性时不变系统 \(H_1(z)\)，其零极点如图（a）所示，现考虑另一个二阶因果线性时不变系统 \(H_2(z)\)，其零极点如图（b）所示。存在一个序列 \(g(n)\)，使得下面三个条件都满足。

（i）\(g(n)h_1(n)=h_2(n)\)。（ii）\(g(n)=0\)，\(n<0\)。（iii）

\[
\sum_{n=0}^\infty |g(n)|=3
\]

（1）求 \(g(n)\)。（2）\(H_1(z)\)、\(H_2(z)\) 是什么滤波器，\(g(n)\) 的作用是什么？

![题图](/images/signal819/diagrams/19-16.svg)

**本题各问**　[零极点旋转与指数加权](/wiki/basics/signal-processing/paper-19-16/)　·　**高通与低通如何互换**

## 解题过程

**本问**　高通与低通如何互换

两对共轭零极点，第一系统零点靠近角度 \(\pm45^\circ\)、极点靠近 \(\pm135^\circ\)，半径 \(3/4\)。第二系统零极点方向互换，半径 \(1/2\)。说明滤波性质和 \(g[n]=(-2/3)^nu[n]\) 的作用。

**第 1 步**　先把有理式分子分母的公因子约掉。分子的根给出零点，分母的根给出极点。若写成延迟多项式，需先同乘同次幂并检查原点有无新增因子。复根在实系数多项式中成共轭对。

**第 2 步**　沿单位圆观察，靠近零点使响应减小，靠近极点使响应增强。

**第 3 步**　第一系统对低频衰减更多，第二系统对高频衰减更多。

**第 4 步**　点乘中的 \((-1)^n\) 交换高低频，\((2/3)^n\) 再压缩半径。

## 作答

第一系统偏高通，第二系统偏低通。此处加权作用在冲激响应上，不等于两个滤波器级联。

---

[← 上一问](/wiki/basics/signal-processing/paper-19-16/)　[全卷目录](/wiki/basics/signal-processing/paper-19/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-19-18/)
