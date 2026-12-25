{
  "title": "阶乘衰减核的因果性和稳定性",
  "description": "中国科学院大学 2021 · 第一题第9小题 · 选择题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-29/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 选择题 · 第一题第9小题

这道题列在原卷选择题组内，现存资料未列完整选项，按可见条件直接作答。

LTI 系统单位冲击响应

\[
h(n)=\frac{u(n)}{n!}
\]

问该系统因果性、稳定性？

## 解题过程

\(h[n]=u[n]/n!\)，按负时间为零理解，判断因果性和稳定性。

**第 1 步**　将卷积写成带明确上下限的级数。

\[
y[n]=\sum_{k=0}^\infty\frac{x[n-k]}{k!}
\]

每一个输入下标都不超过当前下标。逐项取绝对值，再用同一幅度上界代替每个输入。

**第 2 步**　输出卷积只取当前及历史样值，所以因果。

**第 3 步**　对幅值不超过 \(M\) 的输入，输出幅度不超过 \(M\) 乘整个冲激响应的绝对和。

**第 4 步**

\[
\sum_{n=0}^{\infty}1/n!=e
\]

## 作答

系统因果且稳定，上界为 \(eM\)。首项 \(0!=1\)，所以允许直接通路。

---

[← 上一问](/wiki/basics/signal-processing/paper-29-08/)　[全卷目录](/wiki/basics/signal-processing/paper-29/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-29-10/)
