{
  "title": "一阶因果系统的零极点图",
  "description": "华南理工大学 2021 · 第十题(3) · 综合题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-13/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 综合题 · 第十题(3)

已知某离散时间系统的框图如下图所示。

（1）求系统函数 \(H(z)\)。（2）\(k\) 取何值时，系统 \(H(z)\) 是稳定的？（3）当 \(k=1\) 时，画出 \(H(z)\) 的零极点图，并求其收敛域。（4）当 \(k=1\) 时，求系统的差分方程。（5）设 \(x(n)=(\frac23)^n\)，求 \(y(n)\)。

![题图](/images/signal819/diagrams/13-25.svg)

**本题各问**　[共享一个延时的前馈与反馈](/wiki/basics/signal-processing/paper-13-25/)　·　[反馈权重稳定范围](/wiki/basics/signal-processing/paper-13-26/)　·　**一阶因果系统的零极点图**　·　[从一阶有理式还原递推](/wiki/basics/signal-processing/paper-13-28/)　·　[双边指数是系统的特征序列](/wiki/basics/signal-processing/paper-13-29/)

## 解题过程

**本问**　一阶因果系统的零极点图

令 \(k=1\)，为

\[
H=(1-z^{-1}/4)/(1+z^{-1}/3)
\]

 画零极点和因果收敛域。

**第 1 步**　先把有理式分子分母的公因子约掉。分子的根给出零点，分母的根给出极点。若写成延迟多项式，需先同乘同次幂并检查原点有无新增因子。复根在实系数多项式中成共轭对。

**第 2 步**　分子分母同时乘 \(z\)，得到 \((z-1/4)/(z+1/3)\)。

**第 3 步**　因此实轴负三分之一处画叉，正四分之一处画空圈。

**第 4 步**

\[
|z|>1/3
\]

![一阶因果系统的零极点图](/images/signal819/papers/paper-13-27.svg)

## 作答

因果响应向右延伸，收敛域涂在极点圆外。零点位置不产生新的边界。

---

[← 上一问](/wiki/basics/signal-processing/paper-13-26/)　[全卷目录](/wiki/basics/signal-processing/paper-13/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-13-28/)
