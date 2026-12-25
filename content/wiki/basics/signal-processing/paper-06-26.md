{
  "title": "补齐原点零点和收敛域",
  "description": "东北大学 2020 · 第四题第3小题(3) · 应用题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-06/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 应用题 · 第四题第3小题(3)

因果离散线性时间系统如图所示，求下列各问。

（1）写出差分方程。

（2）求系统函数 \(H(z)\)。

（3）画系统函数 \(H(z)\) 的零极点分布图，并指出收敛域。

（4）系统单位样值响应。

![题图](/images/signal819/diagrams/06-24.svg)

**本题各问**　[读出前馈和反馈抽头](/wiki/basics/signal-processing/paper-06-24/)　·　[差分式怎样变成系统函数](/wiki/basics/signal-processing/paper-06-25/)　·　**补齐原点零点和收敛域**　·　[两种衰减速度叠成脉冲响应](/wiki/basics/signal-processing/paper-06-27/)

## 解题过程

**本问**　补齐原点零点和收敛域

因果系统

\[
H=(1+z^{-1}/3)/[(1-z^{-1}/2)(1-z^{-1}/4)]
\]

求零极点分布与收敛域。

**第 1 步**　先把有理式分子分母的公因子约掉。分子的根给出零点，分母的根给出极点。若写成延迟多项式，需先同乘同次幂并检查原点有无新增因子。复根在实系数多项式中成共轭对。

**第 2 步**　同乘 \(z^2\)，使分子分母成为普通多项式。

**第 3 步**

\[
H=\frac{z(z+1/3)}{(z-1/2)(z-1/4)}.
\]

 在实轴负三分之一和原点画空圈，正四分之一和二分之一画叉。

![解答图](/images/signal819/diagrams/ans-06-26.svg)

## 作答

收敛域是半径二分之一圆的外侧，不含边界，包含单位圆。原点的零点来自前馈阶数比反馈少一。

---

[← 上一问](/wiki/basics/signal-processing/paper-06-25/)　[全卷目录](/wiki/basics/signal-processing/paper-06/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-06-27/)
