{
  "title": "积分系统的时移能否交换",
  "description": "中国海洋大学 2021 · 第一题(1) · 分析题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-28/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 分析题 · 第一题(1)

设系统激励为 \(x(t)\) 或者 \(x[n]\)，下列各系统的响应为 \(y(t)\) 或者 \(y[n]\)。判断各系统是否是无记忆的、时不变的、线性的、因果的、稳定的。

（1）

\[
y(t)=\int_{-\infty}^{2t}x(\tau)d\tau
\]

（2）

\[
y[n]=\begin{cases}x[n],&n\ge1\\0,&n=0\\x[n],&n\le-1\end{cases}
\]

**本题各问**　[积分上限翻倍的系统有无记忆](/wiki/basics/signal-processing/paper-28-01/)　·　**积分系统的时移能否交换**　·　[积分上限变化会否破坏线性](/wiki/basics/signal-processing/paper-28-01c/)　·　[积分到两倍时刻会不会预读未来](/wiki/basics/signal-processing/paper-28-01d/)　·　[增大的积分区间是否稳定](/wiki/basics/signal-processing/paper-28-01e/)　·　[零号样值门控需要存储吗](/wiki/basics/signal-processing/paper-28-02/)　·　[固定删除零号样值是否时不变](/wiki/basics/signal-processing/paper-28-02b/)　·　[样值清零规则的叠加性](/wiki/basics/signal-processing/paper-28-02c/)　·　[零号样值清除器的因果性](/wiki/basics/signal-processing/paper-28-02d/)　·　[删除一个样值的幅度上界](/wiki/basics/signal-processing/paper-28-02e/)

## 解题过程

**本问**　积分系统的时移能否交换

系统

\[
y(t)=\int_{-\infty}^{2t}x(\tau)d\tau
\]

判断是否时不变。

**第 1 步**　先延迟输入 \(d\)，在积分内令 \(v=\tau-d\)，上限成为 \(2t-d\)。若先计算输出再延迟，则上限为 \(2(t-d)\)。两者相差 \(d\)，可取在两上限之间非零的脉冲作反例。

**第 2 步**　令原函数

\[
A(v)=\int_{-\infty}^v x(\tau)d\tau
\]

**第 3 步**　输入推迟 \(d\) 后变换积分变量，上限变成 \(2t-d\)。

**第 4 步**　若先算输出再推迟，则上限为 \(2(t-d)\)。

**第 5 步**

\[
\begin{aligned}&T[x(t-d)]=A(2t-d),\\&\quad y(t-d)=A(2t-2d)\end{aligned}
\]

## 作答

系统时变。例如

\[
x=u(t),d=1,t=1
\]

 时，前者为一，后者为零。

---

[← 上一问](/wiki/basics/signal-processing/paper-28-01/)　[全卷目录](/wiki/basics/signal-processing/paper-28/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-28-01c/)
