{
  "title": "抵消单位圆极点后怎么判稳定",
  "description": "西北工业大学 2020 · 第五题(2) · 综合题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-25/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 综合题 · 第五题(2)

已知系统如图所示。

（1）求 \(H(z)\)。

（2）说明系统的稳定性。

（3）写出差分方程。

（4）求单位响应 \(h(k)\)。

（5）若激励 \(f(k)=u(k)\)，初始条件 \(y_x(0)=1\)，\(y_x(1)=1\)，求零输入响应 \(y_x(k)\)、零状态响应 \(y_f(k)\) 和全响应 \(y(k)\)。

![题图](/images/signal819/diagrams/25-18.svg)

**本题各问**　[含直通与一拍输出的反馈系统](/wiki/basics/signal-processing/paper-25-18/)　·　**抵消单位圆极点后怎么判稳定**　·　[保留内部模态的差分方程](/wiki/basics/signal-processing/paper-25-20/)　·　[约简后的单位样值响应](/wiki/basics/signal-processing/paper-25-21/)　·　[给定零输入的前两拍](/wiki/basics/signal-processing/paper-25-22/)　·　[阶跃通过衰减系统](/wiki/basics/signal-processing/paper-25-23/)　·　[全响应中的衰减项如何合并](/wiki/basics/signal-processing/paper-25-24/)

## 解题过程

**本问**　抵消单位圆极点后怎么判稳定

因果流图传函

\[
H=(1+z^{-1})/(1+0.8z^{-1}-0.2z^{-2})
\]

判断稳定性。

**第 1 步**　判定有界输入有界输出稳定性时，连续系统检查冲激响应绝对可积，离散系统检查绝对可和。

\[
\int_{-\infty}^{\infty}|h(t)|dt<\infty,\qquad \sum_n|h[n]|<\infty
\]

在变换域中分别对应虚轴、单位圆落在收敛域内。仅有极点位置时还要确认支撑方向。

**第 2 步**　分母为

\[
(1+z^{-1})(1-0.2z^{-1})
\]

**第 3 步**　约消后输入输出只剩 \(0.2\) 极点，冲激响应绝对和为 \(1/(1-0.2)=1.25\)。

## 作答

外部 BIBO 稳定。未约简的内部节点含负一自然根，自由振荡不渐近衰减，交替输入甚至可使该节点累积。参考解的临界稳定须限定为内部自然模态。

---

[← 上一问](/wiki/basics/signal-processing/paper-25-18/)　[全卷目录](/wiki/basics/signal-processing/paper-25/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-25-20/)
