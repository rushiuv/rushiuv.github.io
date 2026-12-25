{
  "title": "零号样值清除器的因果性",
  "description": "中国海洋大学 2021 · 第一题(2) · 分析题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-28/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 分析题 · 第一题(2)

设系统激励为 \(x(t)\) 或者 \(x[n]\)，下列各系统的响应为 \(y(t)\) 或者 \(y[n]\)。判断各系统是否是无记忆的、时不变的、线性的、因果的、稳定的。

（1）

\[
y(t)=\int_{-\infty}^{2t}x(\tau)d\tau
\]

（2）

\[
y[n]=\begin{cases}x[n],&n\ge1\\0,&n=0\\x[n],&n\le-1\end{cases}
\]

**本题各问**　[积分上限翻倍的系统有无记忆](/wiki/basics/signal-processing/paper-28-01/)　·　[积分系统的时移能否交换](/wiki/basics/signal-processing/paper-28-01b/)　·　[积分上限变化会否破坏线性](/wiki/basics/signal-processing/paper-28-01c/)　·　[积分到两倍时刻会不会预读未来](/wiki/basics/signal-processing/paper-28-01d/)　·　[增大的积分区间是否稳定](/wiki/basics/signal-processing/paper-28-01e/)　·　[零号样值门控需要存储吗](/wiki/basics/signal-processing/paper-28-02/)　·　[固定删除零号样值是否时不变](/wiki/basics/signal-processing/paper-28-02b/)　·　[样值清零规则的叠加性](/wiki/basics/signal-processing/paper-28-02c/)　·　**零号样值清除器的因果性**　·　[删除一个样值的幅度上界](/wiki/basics/signal-processing/paper-28-02e/)

## 解题过程

**本问**　零号样值清除器的因果性

除零号输出固定为零外，系统输出等于当前输入。判断是否因果。

**第 1 步**　固定一个观察时刻，列出输出实际使用的输入时刻集合。只用当前样值是无记忆，只用当前和过去是因果。若存在未来时刻且其系数非零，改变该处输入就可以构造反例。

**第 2 步**　若两路输入直到当前下标 \(N\) 完全相同，则对任意 \(n\le N\)，两路输出要么都为零，要么等于这两路相同的输入。

**第 3 步**　改变 \(N\) 后面的任意样点都不会改变已有输出。

## 作答

因果。该系统的规则虽依赖绝对时间，却从不读取未来。

---

[← 上一问](/wiki/basics/signal-processing/paper-28-02c/)　[全卷目录](/wiki/basics/signal-processing/paper-28/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-28-02e/)
