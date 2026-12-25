{
  "title": "非因果稳定的左右指数",
  "description": "长安大学 2021 · 第一题第10小题 · 选择题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-27/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 选择题 · 第一题第10小题

非因果稳定离散系统的系统函数

\[
H(z)=\frac{2.5z}{z^2+1.5z-1}
\]

则该系统的单位序列响应 \(h(k)\) 是（　）。

**A.**

\[
[0.5^k+(-2)^k]\varepsilon(k)
\]

**B.**

\[
[0.5^k+(-2)^k]\varepsilon(-k-1)
\]

**C.**

\[
0.5^k\varepsilon(-k-1)+(-2)^k\varepsilon(k)
\]

**D.**

\[
0.5^k\varepsilon(k)+(-2)^k\varepsilon(-k-1)
\]

## 解题过程

已知非因果稳定 \(H=2.5z/(z^2+1.5z-1)\)，求脉冲响应。

**第 1 步**　分母分解后得到

\[
H(z)=\frac{z}{z-0.5}-\frac{z}{z+2}
\]

稳定要求收敛域包含单位圆，所以半径 0.5 的极点取右边展开，半径 2 的极点取左边展开。左边展开的负号与分式前的负号相消。

**第 2 步**　分式为 \(z/(z-0.5)-z/(z+2)\)。

**第 3 步**　稳定要求 \(0.5<|z|<2\)，第一项右边展开，第二项因左边展开再反号。

## 作答

选 D，

\[
h[k]=0.5^ku[k]+(-2)^ku[-k-1].
\]

 负拍指数底数虽大，向负无穷仍衰减。

---

[← 上一问](/wiki/basics/signal-processing/paper-27-09/)　[全卷目录](/wiki/basics/signal-processing/paper-27/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-27-11/)
