{
  "title": "把任意波形拆成冲激",
  "description": "北京交通大学 2017 · 第四题第3小题(1) · 综合题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-03/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 综合题 · 第四题第3小题(1)

已知某连续时间 LTI 系统的输入信号为 \(x(t)\)，系统的单位冲激响应为 \(h(t)\)。

（1）试写出利用单位冲激信号 \(\delta(t)\) 的加权叠加表示信号 \(x(t)\) 的表达式。

（2）利用信号表示和系统的线性非时变特性，由时域推导输入 \(x(t)\)、系统冲激响应 \(h(t)\) 和零状态响应 \(y(t)\) 三者之间的关系。

**本题各问**　**把任意波形拆成冲激**　·　[从线性和时不变性推出卷积](/wiki/basics/signal-processing/paper-03-42/)

## 解题过程

**本问**　把任意波形拆成冲激

如何用连续时间单位冲激的加权叠加表示输入 \(x(t)\)？

**第 1 步**　把移位冲激看成只在一个输入时刻起作用的基元。固定 \(t\) 后，核 \(\delta(t-\tau)\) 只抽取 \(\tau=t\) 处的值，故

\[
\int x(\tau)\delta(t-\tau)d\tau=x(t)
\]

再将每个基元替换成相应的系统输出。

**第 2 步**　用 \(\tau\) 标记原波形的每一个时刻，把该处的幅度乘极小区间宽度当作冲激面积，再令分割无限细。

**第 3 步**　利用冲激抽取性质得到

\[
x(t)=\int_{-\infty}^{\infty}x(\tau)\delta(t-\tau)d\tau.
\]

## 作答

固定 \(t\) 时只有 \(\tau=t\) 有贡献。连续点逐点成立，含跳变时可按广义函数理解，不需要给冲激指定有限高度。

---

[← 上一问](/wiki/basics/signal-processing/paper-03-40/)　[全卷目录](/wiki/basics/signal-processing/paper-03/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-03-42/)
