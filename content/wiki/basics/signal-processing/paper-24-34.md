{
  "title": "连续系统的稳定性检验",
  "description": "西安邮电大学 2021 · 第五题(5a) · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-24/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第五题(5a)

某连续时间系统的系统函数

\[
H(s)=\frac{2s+1}{s^2+3s+2}
\]

（1）画出该系统的信号流图。

（2）求该系统的单位冲激响应 \(h(t)\)。

（3）求该系统的阶跃响应 \(g(t)\)。

（4）当输入

\[
f(t)=2e^{-3t}\varepsilon(t)
\]

 时，求该系统的零状态响应 \(y_{zs}(t)\)。

（5）判断该系统的稳定性，并写出该系统的微分方程。

**本题各问**　[为二阶系统安排积分器](/wiki/basics/signal-processing/paper-24-30/)　·　[从两个极点求冲激响应](/wiki/basics/signal-processing/paper-24-31/)　·　[阶跃响应的终值校验](/wiki/basics/signal-processing/paper-24-32/)　·　[衰减输入引入第三个极点](/wiki/basics/signal-processing/paper-24-33/)　·　**连续系统的稳定性检验**　·　[从传递函数写微分模型](/wiki/basics/signal-processing/paper-24-35/)

## 解题过程

**本问**　连续系统的稳定性检验

判断因果 \(H=(2s+1)/(s^2+3s+2)\) 是否 BIBO 稳定。

**第 1 步**　判定有界输入有界输出稳定性时，连续系统检查冲激响应绝对可积，离散系统检查绝对可和。

\[
\int_{-\infty}^{\infty}|h(t)|dt<\infty,\qquad \sum_n|h[n]|<\infty
\]

在变换域中分别对应虚轴、单位圆落在收敛域内。仅有极点位置时还要确认支撑方向。

**第 2 步**　极点负一、负二均在左半平面，因果收敛域包括虚轴。

**第 3 步**　还可估计冲激响应的绝对积分不超过 \(1+3/2\)。

## 作答

稳定。对任意有界输入，输出幅度不会超过输入上界的二点五倍。

---

[← 上一问](/wiki/basics/signal-processing/paper-24-33/)　[全卷目录](/wiki/basics/signal-processing/paper-24/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-24-35/)
