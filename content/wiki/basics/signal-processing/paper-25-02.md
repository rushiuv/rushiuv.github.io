{
  "title": "时间反折和平移是否线性",
  "description": "西北工业大学 2020 · 第一题第2小题 · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-25/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第一题第2小题

\(y(t)=f(1-t)\) 是否为线性？说明理由。

## 解题过程

判断 \(T[f](t)=f(1-t)\) 是否为线性系统。

**第 1 步**　先比较加权和作用前后的结果，再对比输入先延迟与输出后延迟的结果。连续时间的两条检验式为

\[
T[ax_1+bx_2]=aT[x_1]+bT[x_2]
\]

\[
T[x(t-t_0)](t)=y(t-t_0)
\]

离散时间只需换成整数位移。两条性质需要各自证明。

**第 2 步**　系统只改变读取时刻，对输入值本身没有乘方或取绝对值。

**第 3 步**　任意两个输入以及常数 \(a,b\) 满足

\[
T[af+bg](t)=af(1-t)+bg(1-t)
\]

右边正好等于两个单独输出的加权和。

## 作答

满足线性。时间反折会影响时不变性，与是否满足叠加原理是两件事。

---

[← 上一问](/wiki/basics/signal-processing/paper-25-01/)　[全卷目录](/wiki/basics/signal-processing/paper-25/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-25-03/)
