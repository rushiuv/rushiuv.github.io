{
  "title": "两个实零点与两个实极点",
  "description": "华北电力大学 2021 · 第四题第6小题(5) · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-12/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第四题第6小题(5)

线性时不变离散系统结构如图所示。

（1）写出该系统的差分方程。（2）求系统系数 \(H(z)\)。（3）求该系统的单位响应 \(h(n)\)。（4）该系统是否稳定？说明原因。（5）画出系统的零极点图。

![题图](/images/signal819/diagrams/12-45.svg)

**本题各问**　[由两级延迟读出递推式](/wiki/basics/signal-processing/paper-12-45/)　·　[把递推式改写成分式](/wiki/basics/signal-processing/paper-12-46/)　·　[等阶离散传递函数的直接项](/wiki/basics/signal-processing/paper-12-47/)　·　[单位圆外极点如何导致不稳定](/wiki/basics/signal-processing/paper-12-48/)　·　**两个实零点与两个实极点**

## 解题过程

**本问**　两个实零点与两个实极点

画 \(H=(z^2-3)/(z^2-5z+6)\) 的零极点图。

**第 1 步**　先把有理式分子分母的公因子约掉。分子的根给出零点，分母的根给出极点。若写成延迟多项式，需先同乘同次幂并检查原点有无新增因子。复根在实系数多项式中成共轭对。

**第 2 步**　分子为 \((z-\sqrt3)(z+\sqrt3)\)，分母为 \((z-2)(z-3)\)。

**第 3 步**　全部落在实轴上，按坐标先后摆放空圈和叉。

![两个实零点与两个实极点](/images/signal819/papers/paper-12-49.svg)

## 作答

负根号三、正根号三画空圈，二、三画叉。全部在单位圆外，零点与相邻极点并不重合。

---

[← 上一问](/wiki/basics/signal-processing/paper-12-48/)　[全卷目录](/wiki/basics/signal-processing/paper-12/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-12-50/)
