{
  "title": "二阶负反馈的稳定边界",
  "description": "陆军工程大学 2021 · 第四题第5小题(3) · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-15/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第四题第5小题(3)

已知某因果 LTI 系统的框图如图 11 所示。

（1）若系统函数

\[
H(s)=\frac{Y(s)}{F(s)}=\frac{s}{s^2+5s+6}
\]

求 \(a\) 和 \(b\) 的值。

（2）若系统函数仍为（1）中的 \(H(s)\)，求系统的单位阶跃响应 \(g(t)\)。

（3）当 \(a=2\) 时，若系统为稳定系统，求 \(b\) 的取值范围。

![题图](/images/signal819/diagrams/15-35.svg)

**本题各问**　[从目标闭环反求反馈参数](/wiki/basics/signal-processing/paper-15-35/)　·　[单位阶跃如何消除分子零点](/wiki/basics/signal-processing/paper-15-36/)　·　**二阶负反馈的稳定边界**

## 解题过程

**本问**　二阶负反馈的稳定边界

前向 \(s/[(s+1)(s+2)]\)，反馈 \(b/s\)，按未约分特征式判断渐近稳定范围。

**第 1 步**　判定有界输入有界输出稳定性时，连续系统检查冲激响应绝对可积，离散系统检查绝对可和。

\[
\int_{-\infty}^{\infty}|h(t)|dt<\infty,\qquad \sum_n|h[n]|<\infty
\]

在变换域中分别对应虚轴、单位圆落在收敛域内。仅有极点位置时还要确认支撑方向。

**第 2 步**　负反馈特征多项式为 \(s^2+3s+2+b\)。

**第 3 步**　二阶首一式需一次项与常数项均正，三已经为正，余下 \(2+b>0\)。

## 作答

按特征根判据 \(b>-2\)。在等号时有零根，若只看约分后的输入输出传递函数则原点相消，须区分内部模态和外部稳定。

---

[← 上一问](/wiki/basics/signal-processing/paper-15-36/)　[全卷目录](/wiki/basics/signal-processing/paper-15/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-15-38/)
