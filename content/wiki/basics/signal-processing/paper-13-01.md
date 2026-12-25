{
  "title": "按正弦时刻取样是否线性",
  "description": "华南理工大学 2021 · 第一题第1小题 · 解答题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-13/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 解答题 · 第一题第1小题

已知连续时间系统 \(y(t)=x(\sin t)\)，试判断该系统是否为线性系统？是否为时不变系统？请写出判断过程。

**本题各问**　**按正弦时刻取样是否线性**　·　[正弦时标是否允许交换时移](/wiki/basics/signal-processing/paper-13-01b/)

## 解题过程

**本问**　按正弦时刻取样是否线性

判断系统 \(T[x](t)=x(\sin t)\) 是否线性。

**第 1 步**　先比较加权和作用前后的结果，再对比输入先延迟与输出后延迟的结果。连续时间的两条检验式为

\[
T[ax_1+bx_2]=aT[x_1]+bT[x_2]
\]

\[
T[x(t-t_0)](t)=y(t-t_0)
\]

离散时间只需换成整数位移。两条性质需要各自证明。

**第 2 步**　固定时刻 \(t\) 后，两路输入读取的时刻都是 \(\sin t\)。

**第 3 步**　这个时刻由系统指定，不随输入取值变化。

**第 4 步**

\[
T[ax_1+bx_2](t)=ax_1(\sin t)+bx_2(\sin t)
\]

## 作答

右侧正是两个单独输出的加权和，所以线性。正弦作用于时间坐标，不能与直接计算输入值的正弦混淆。

---

[全卷目录](/wiki/basics/signal-processing/paper-13/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-13-01b/)
