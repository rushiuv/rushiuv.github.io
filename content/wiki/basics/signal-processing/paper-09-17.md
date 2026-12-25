{
  "title": "二阶特征式的稳定参数",
  "description": "广州大学 2021 · 第二题第6小题 · 填空题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-09/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 填空题 · 第二题第6小题

已知系统函数

\[
H(s)=\frac1{s^2+(1-k)s+k+1}
\]

要使系统稳定，试确定 \(k\) 值的范围＿＿。

## 解题过程

因果 \(H=1/[s^2+(1-k)s+k+1]\)，求稳定范围。

**第 1 步**　判定有界输入有界输出稳定性时，连续系统检查冲激响应绝对可积，离散系统检查绝对可和。

\[
\int_{-\infty}^{\infty}|h(t)|dt<\infty,\qquad \sum_n|h[n]|<\infty
\]

在变换域中分别对应虚轴、单位圆落在收敛域内。仅有极点位置时还要确认支撑方向。

**第 2 步**　二阶实系数首一多项式两根实部均负，等价于一次项、常数项均正。

**第 3 步**　两实根时和负积正，共轭根时实部是和的一半。

**第 4 步**　故 \(1-k>0\) 且 \(k+1>0\)。

## 作答

\[
-1<k<1.
\]

 两端分别出现原点极点和虚轴共轭极点，均不能纳入。

---

[← 上一问](/wiki/basics/signal-processing/paper-09-16/)　[全卷目录](/wiki/basics/signal-processing/paper-09/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-09-18/)
