{
  "title": "两个卷积因子同时压缩",
  "description": "北京工业大学 2021 · 822 信号与系统 · 填空题 · 第 13 题（3 分）",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-01/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 填空题 · 第 13 题（3 分）

已知卷积结果如下，求压缩后两个函数的卷积。

\[
y(t)=x(t)*h(t)=e^{-t}\quad(t\ge0)
\]

\[
y_1(t)=x(2t)*h(2t)=\underline{\qquad}
\]

## 解题过程

**第 1 步**　先展开卷积积分，两处时间变量都要乘 2。

\[
y_1(t)=\int_{-\infty}^{\infty}x(2\tau)h(2t-2\tau)\,d\tau
\]

**第 2 步**　令 \(v=2\tau\)，积分微元也要改变。

\[
y_1(t)=\tfrac12\int_{-\infty}^{\infty}x(v)h(2t-v)\,dv
\]

**第 3 步**　认出积分就是原卷积在两倍时刻的值。

\[
y_1(t)=\tfrac12 y(2t)
\]

## 作答

填下式。原题只给出非负时间的值，负时间若按因果信号理解则为零。

\[
y_1(t)=\tfrac12 e^{-2t},\quad t\ge0
\]

---

[← 上一题](/wiki/basics/signal-processing/paper-01-12/)　[全卷目录](/wiki/basics/signal-processing/paper-01/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一题 →](/wiki/basics/signal-processing/paper-01-14/)
