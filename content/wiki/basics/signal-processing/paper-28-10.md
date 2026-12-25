{
  "title": "用阶跃与斜坡响应钉住原点零点",
  "description": "中国海洋大学 2021 · 第五题 · 综合题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-28/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 综合题 · 第五题

假设关于一个单位冲激响应为 \(h(t)\) 和有理系统函数为 \(H(s)\) 的因果稳定线性时不变系统 S，试根据下列信息求出系统函数 \(H(s)\) 及其收敛域。

（1）\(H(1)=0.2\)。

（2）当输入为 \(u(t)\) 时，输出是绝对可积的。

（3）当输入为 \(tu(t)\) 时，输出不是绝对可积的。

（4）信号

\[
\frac{d^2h(t)}{dt^2}+2\frac{dh(t)}{dt}+2h(t)
\]

 是有限长的。

（5）\(H(s)\) 在无穷远处有一个零点。

## 解题过程

因果稳定实有理系统 \(H(1)=0.2\)，阶跃输出绝对可积、斜坡输出不绝对可积，\(h''+2h'+2h\) 有限长，且无穷远有零点，求传函及收敛域。

**第 1 步**　判定有界输入有界输出稳定性时，连续系统检查冲激响应绝对可积，离散系统检查绝对可和。

\[
\int_{-\infty}^{\infty}|h(t)|dt<\infty,\qquad \sum_n|h[n]|<\infty
\]

在变换域中分别对应虚轴、单位圆落在收敛域内。仅有极点位置时还要确认支撑方向。

**第 2 步**　阶跃与斜坡分别引入一、二阶原点极点，故 \(H\) 恰有一个原点零点。

**第 3 步**　有限长条件使 \((s^2+2s+2)H\) 不含有限极点。

**第 4 步**　实系数与严格真分式条件使分母只能保留整对共轭根。

**第 5 步**

\[
H(s)=\frac{s}{s^2+2s+2},\quad\Re s>-1
\]

## 作答

代入 \(s=1\) 得五分之一。两极点为负一加减虚数单位，右侧收敛域包括虚轴。

---

[← 上一问](/wiki/basics/signal-processing/paper-28-09/)　[全卷目录](/wiki/basics/signal-processing/paper-28/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-28-11/)
