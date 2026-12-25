{
  "title": "初始条件只激发一个模态",
  "description": "华南理工大学 2021 · 第九题(2) · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-13/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第九题(2)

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

**本题各问**　[三阶系统的零状态响应](/wiki/basics/signal-processing/paper-13-21/)　·　**初始条件只激发一个模态**　·　[延迟输入时初始响应不能跟着平移](/wiki/basics/signal-processing/paper-13-23/)　·　[三阶因果系统的稳定性](/wiki/basics/signal-processing/paper-13-24/)

## 解题过程

**本问**　初始条件只激发一个模态

\[
y^{(3)}+6y''+11y'+6y=0
\]

零时刻前的 \(y,y',y''\) 为一、负一、一。求零输入响应。

**第 1 步**　特征多项式按整数根分解。

\[
s^3+6s^2+11s+6=(s+1)(s+2)(s+3)
\]

先写三项衰减指数，再用零时刻的函数值、一阶导数及二阶导数列三元方程。某项系数为零表示该初态没有激发对应模态。

**第 2 步**　齐次特征根为负一、负二、负三。

**第 3 步**　试取第一种模态 \(e^{-t}\)，它在原点的值、一阶导数与二阶导数恰好为题给三项。

**第 4 步**　由三阶初值问题的唯一性，其他系数均为零。

**第 5 步**

\[
y_{zi}(t)=e^{-t},\quad t\ge0
\]

## 作答

零输入只表示撤去外部激励，初始储能仍会随自然模态释放。

---

[← 上一问](/wiki/basics/signal-processing/paper-13-21/)　[全卷目录](/wiki/basics/signal-processing/paper-13/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-13-23/)
