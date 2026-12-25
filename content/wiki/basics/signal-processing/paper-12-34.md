{
  "title": "由双边幅相图写指数级数",
  "description": "华北电力大学 2021 · 第四题第3小题(1) · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-12/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第四题第3小题(1)

已知周期信号 \(f(t)\) 的双边频谱如下图（a）和（b）所示。

（1）写出信号 \(f(t)\) 的指数形式的傅里叶级数。

（2）画出 \(f(t)\) 的三角形式傅里叶级数的频谱图。

（3）写出信号 \(f(t)\) 的三角形式傅里叶级数。

![题图](/images/signal819/diagrams/12-34.svg)

**本题各问**　**由双边幅相图写指数级数**　·　[双边谱折到单边怎样标高度](/wiki/basics/signal-processing/paper-12-35/)　·　[共轭成对化为余弦](/wiki/basics/signal-processing/paper-12-36/)

## 解题过程

**本问**　由双边幅相图写指数级数

图中零频幅值一，正一、二、三次幅值为一、二、一，相位为 \(\pi/4,\pi/2,-\pi/4\)，负侧共轭，直流取正，基频为一。写指数级数。

**第 1 步**　把频响看成复平面上的点，记实部为 \(A\)、虚部为 \(B\)。

\[
|H|^2=A^2+B^2,\qquad\phi=\operatorname{atan2}(B,A)
\]

分式的幅值相除、相位相减。频响为零的频点没有确定的相位。

**第 2 步**　将每点幅相变为复数，

\[
C_1=e^{j\pi/4},C_2=2j,C_3=e^{-j\pi/4}
\]

实信号要求 \(C_{-n}=C_n^*\)。

**第 3 步**　零频单独保留。

## 作答

\[
f(t)=1+\sum_{n=1}^3(C_ne^{jnt}+C_n^*e^{-jnt}).
\]

 题图幅值在原点标一，不能因相位图的纵轴刻度而删去直流。

---

[← 上一问](/wiki/basics/signal-processing/paper-12-33/)　[全卷目录](/wiki/basics/signal-processing/paper-12/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-12-35/)
