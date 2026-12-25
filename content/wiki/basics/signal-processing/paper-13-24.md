{
  "title": "三阶因果系统的稳定性",
  "description": "华南理工大学 2021 · 第九题(4) · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-13/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第九题(4)

已知连续 LTI 系统 \(S\)，其微分方程为

\[
y'''(t)+6y''(t)+11y'(t)+6y(t)=x(t)
\]

（1）求输入为 \(x(t)=e^{-4t}u(t)\) 时的零状态响应 \(y_{zs}(t)\)。

（2）已知 \(y(0_-)=1\)，\(y'(0_-)=-1\)，\(y''(0_-)=1\)，求零输入响应 \(y_{zi}(t)\)。

（3）已知输入

\[
x(t)=4e^{-4(t+1)}u(t-1)
\]

初始条件保持不变，求系统的全响应 \(y(t)\)。

（4）判断系统 \(S\) 的稳定性。

**本题各问**　[三阶系统的零状态响应](/wiki/basics/signal-processing/paper-13-21/)　·　[初始条件只激发一个模态](/wiki/basics/signal-processing/paper-13-22/)　·　[延迟输入时初始响应不能跟着平移](/wiki/basics/signal-processing/paper-13-23/)　·　**三阶因果系统的稳定性**

## 解题过程

**本问**　三阶因果系统的稳定性

判断

\[
y^{(3)}+6y''+11y'+6y=x
\]

 给定的因果系统是否稳定。

**第 1 步**　判定有界输入有界输出稳定性时，连续系统检查冲激响应绝对可积，离散系统检查绝对可和。

\[
\int_{-\infty}^{\infty}|h(t)|dt<\infty,\qquad \sum_n|h[n]|<\infty
\]

在变换域中分别对应虚轴、单位圆落在收敛域内。仅有极点位置时还要确认支撑方向。

**第 2 步**　零初态下，系统函数的分母是 \((s+1)(s+2)(s+3)\)。

**第 3 步**　每个极点都在左半平面，右边冲激响应是三个绝对可积指数的线性组合。

**第 4 步**

\[
h(t)=\tfrac12e^{-t}(1-e^{-t})^2u(t)
\]

## 作答

稳定。响应非负，绝对积分可直接用 \(H(0)=1/6\) 核对。

---

[← 上一问](/wiki/basics/signal-processing/paper-13-23/)　[全卷目录](/wiki/basics/signal-processing/paper-13/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-13-25/)
