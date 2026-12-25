{
  "title": "根据收敛域分别判断因果与稳定",
  "description": "国防科技大学 2021 · 第三题第4小题(2) · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-10/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第三题第4小题(2)

某连续时间线性时不变系统的零极点图如图所示。

（1）指出该系统所有可能的收敛域。

（2）对（1）中所有可能的收敛域，分别判断系统是否稳定或因果。

![题图](/images/signal819/diagrams/10-29.svg)

**本题各问**　[零极点图能划出几种收敛域](/wiki/basics/signal-processing/paper-10-29/)　·　**根据收敛域分别判断因果与稳定**

## 解题过程

**本问**　根据收敛域分别判断因果与稳定

极点为 \(-1\pm2j,3\)，零点为 \(-3,2\)，分别判断三种收敛域的因果性及稳定性。

**第 1 步**　判定有界输入有界输出稳定性时，连续系统检查冲激响应绝对可积，离散系统检查绝对可和。

\[
\int_{-\infty}^{\infty}|h(t)|dt<\infty,\qquad \sum_n|h[n]|<\infty
\]

在变换域中分别对应虚轴、单位圆落在收敛域内。仅有极点位置时还要确认支撑方向。

**第 2 步**　稳定要求虚轴处收敛。

**第 3 步**　因果有理系统须取最右极点的右半平面，才能保证各模态只在非负时间出现。

**第 4 步**

\[
-1<\Re s<3
\]

中间带包含虚轴，极点三对应负时间响应，故稳定而非因果。

## 作答

\(\Re s>3\) 时因果、不稳定。\(\Re s<-1\) 时非因果、不稳定。没有同时满足两项的区域。

---

[← 上一问](/wiki/basics/signal-processing/paper-10-29/)　[全卷目录](/wiki/basics/signal-processing/paper-10/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-10-31/)
