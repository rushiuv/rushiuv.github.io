{
  "title": "用阶跃与斜坡响应钉住原点零点",
  "description": "中国海洋大学 2021 年 · 第五题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-28/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

因果稳定实有理系统 \(H(1)=0.2\)，阶跃输出绝对可积、斜坡输出不绝对可积，\(h''+2h'+2h\) 有限长，且无穷远有零点，求传函及收敛域。

<div class="solve-flow" aria-label="推导顺序"><span>原点单零</span><span>限定分母</span><span>增益标定</span></div>

## 原理与推导

阶跃与斜坡分别引入一、二阶原点极点，故 \(H\) 恰有一个原点零点。有限长条件使 \((s^2+2s+2)H\) 不含有限极点。实系数与严格真分式条件使分母只能保留整对共轭根。

\[
H(s)=\frac{s}{s^2+2s+2},\quad\Re s>-1
\]

## 结论与核对

代入 \(s=1\) 得五分之一。两极点为负一加减虚数单位，右侧收敛域包括虚轴。

---

[← 上一问](/wiki/basics/signal-processing/paper-28-09/)　[全卷目录](/wiki/basics/signal-processing/paper-28/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-28-11/)
