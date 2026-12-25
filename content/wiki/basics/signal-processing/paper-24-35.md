{
  "title": "从传递函数写微分模型",
  "description": "西安邮电大学 2021 · 第五题(5b) · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-24/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第五题(5b)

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

**本题各问**　[为二阶系统安排积分器](/wiki/basics/signal-processing/paper-24-30/)　·　[从两个极点求冲激响应](/wiki/basics/signal-processing/paper-24-31/)　·　[阶跃响应的终值校验](/wiki/basics/signal-processing/paper-24-32/)　·　[衰减输入引入第三个极点](/wiki/basics/signal-processing/paper-24-33/)　·　[连续系统的稳定性检验](/wiki/basics/signal-processing/paper-24-34/)　·　**从传递函数写微分模型**

## 解题过程

**本问**　从传递函数写微分模型

给

\[
Y/F=(2s+1)/(s^2+3s+2)
\]

求输入输出微分方程。

**第 1 步**　把一次微分记成 \(D\)，将输出项和输入项分别合并成算子多项式。

\[
P(D)y=Q(D)x
\]

在零初始条件下可把 \(D\) 替换为 \(s\)，系统函数为 \(Q(s)/P(s)\)。有初值时还要另外求初态引起的响应。

**第 2 步**　交叉相乘，输出侧为 \(s^2Y+3sY+2Y\)，输入侧为 \(2sF+F\)。

**第 3 步**　按零状态变换对应关系把正幂换成导数。

## 作答

\[
y''+3y'+2y=2f'+f.
\]

 输入的一阶导数系数为二，不能把分子两项颠倒。

---

[← 上一问](/wiki/basics/signal-processing/paper-24-34/)　[全卷目录](/wiki/basics/signal-processing/paper-24/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-24-36/)
