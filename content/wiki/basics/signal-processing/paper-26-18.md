{
  "title": "非线性系统也能保持时不变吗",
  "description": "西南交通大学 2021 · 第三题第2小题(b) · 分析题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-26/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 分析题 · 第三题第2小题(b)

若离散时间系统的输出 \(y[n]\) 与输入 \(x[n]\) 的关系为 \(y[n]=|x[n+1]-x[n-1]|\)，判断系统是不是线性系统、是不是时不变系统，写出分析过程。

**本题各问**　[差分取绝对值还是线性的吗](/wiki/basics/signal-processing/paper-26-17/)　·　**非线性系统也能保持时不变吗**

## 解题过程

**本问**　非线性系统也能保持时不变吗

判断 \(y[n]=|x[n+1]-x[n-1]|\) 的时不变性。

**第 1 步**　先比较加权和作用前后的结果，再对比输入先延迟与输出后延迟的结果。连续时间的两条检验式为

\[
T[ax_1+bx_2]=aT[x_1]+bT[x_2]
\]

\[
T[x(t-t_0)](t)=y(t-t_0)
\]

离散时间只需换成整数位移。两条性质需要各自证明。

**第 2 步**　把输入整体延迟 \(m\) 拍，得到 \(|x[n-m+1]-x[n-m-1]|\)。

**第 3 步**　这正好是把原输出中的索引换成 \(n-m\)，对任何整数 \(m\) 都成立。

## 作答

时不变。它还使用未来样值，所以非因果。时移性质与因果性是不同问题。

---

[← 上一问](/wiki/basics/signal-processing/paper-26-17/)　[全卷目录](/wiki/basics/signal-processing/paper-26/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-26-19/)
