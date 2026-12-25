{
  "title": "积分到两倍时刻会不会预读未来",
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

**本题各问**　[积分上限翻倍的系统有无记忆](/wiki/basics/signal-processing/paper-28-01/)　·　[积分系统的时移能否交换](/wiki/basics/signal-processing/paper-28-01b/)　·　[积分上限变化会否破坏线性](/wiki/basics/signal-processing/paper-28-01c/)　·　**积分到两倍时刻会不会预读未来**　·　[增大的积分区间是否稳定](/wiki/basics/signal-processing/paper-28-01e/)　·　[零号样值门控需要存储吗](/wiki/basics/signal-processing/paper-28-02/)　·　[固定删除零号样值是否时不变](/wiki/basics/signal-processing/paper-28-02b/)　·　[样值清零规则的叠加性](/wiki/basics/signal-processing/paper-28-02c/)　·　[零号样值清除器的因果性](/wiki/basics/signal-processing/paper-28-02d/)　·　[删除一个样值的幅度上界](/wiki/basics/signal-processing/paper-28-02e/)

## 解题过程

**本问**　积分到两倍时刻会不会预读未来

系统

\[
y(t)=\int_{-\infty}^{2t}x(\tau)d\tau
\]

判断因果性。

**第 1 步**　固定一个观察时刻，列出输出实际使用的输入时刻集合。只用当前样值是无记忆，只用当前和过去是因果。若存在未来时刻且其系数非零，改变该处输入就可以构造反例。

**第 2 步**　观察时刻取一。

**第 3 步**　此时积分上限为二，在一到二之间改变输入就能改变已经要求给出的一秒输出。

**第 4 步**　取两路输入在一秒及以前全零，仅第二路在一到二之间为一。

**第 5 步**

\[
y_2(1)-y_1(1)=\int_1^2 1\,d\tau=1
\]

## 作答

非因果。即使负时间范围内没有未来读取，正时间的一个反例也足以推翻全程因果。

---

[← 上一问](/wiki/basics/signal-processing/paper-28-01c/)　[全卷目录](/wiki/basics/signal-processing/paper-28/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-28-01e/)
