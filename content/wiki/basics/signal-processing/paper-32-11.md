{
  "title": "负反馈增益的稳定区间",
  "description": "重庆邮电大学 2021 · 第9题 · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-32/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第9题

在题 9 图所示的离散系统中，

\[
H_1(z)=\frac z{z-0.5}
\]

\[
H_2(z)=1-\beta z^{-1}
\]

\(\beta\) 为实数。为了使系统稳定，求 \(\beta\) 的取值范围。

![题图](/images/signal819/diagrams/32-11.svg)

## 解题过程

前向通道 \(H_1=z/(z-0.5)\)，反馈通道 \(H_2=1-\beta z^{-1}\)，负反馈且按因果实现。求实数 \(\beta\) 的稳定范围。

**第 1 步**　判定有界输入有界输出稳定性时，连续系统检查冲激响应绝对可积，离散系统检查绝对可和。

\[
\int_{-\infty}^{\infty}|h(t)|dt<\infty,\qquad \sum_n|h[n]|<\infty
\]

在变换域中分别对应虚轴、单位圆落在收敛域内。仅有极点位置时还要确认支撑方向。

**第 2 步**　由 \(Y=H_1(X-H_2Y)\) 移项，分母是 \(1+H_1H_2\)，注意负反馈移到等号左边要变号。

**第 3 步**

\[
\frac YX=\frac{z}{2z-0.5-\beta}
\]

闭环极点为 \((0.5+\beta)/2\)，其模必须严格小于一。

## 作答

解得 \(-2.5<\beta<1.5\)。两个端点对应正负一处的极点，振荡或常值尾项都不会衰减。

---

[← 上一问](/wiki/basics/signal-processing/paper-32-10/)　[全卷目录](/wiki/basics/signal-processing/paper-32/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-32-12/)
