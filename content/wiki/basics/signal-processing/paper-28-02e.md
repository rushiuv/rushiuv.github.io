{
  "title": "删除一个样值的幅度上界",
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

**本题各问**　[积分上限翻倍的系统有无记忆](/wiki/basics/signal-processing/paper-28-01/)　·　[积分系统的时移能否交换](/wiki/basics/signal-processing/paper-28-01b/)　·　[积分上限变化会否破坏线性](/wiki/basics/signal-processing/paper-28-01c/)　·　[积分到两倍时刻会不会预读未来](/wiki/basics/signal-processing/paper-28-01d/)　·　[增大的积分区间是否稳定](/wiki/basics/signal-processing/paper-28-01e/)　·　[零号样值门控需要存储吗](/wiki/basics/signal-processing/paper-28-02/)　·　[固定删除零号样值是否时不变](/wiki/basics/signal-processing/paper-28-02b/)　·　[样值清零规则的叠加性](/wiki/basics/signal-processing/paper-28-02c/)　·　[零号样值清除器的因果性](/wiki/basics/signal-processing/paper-28-02d/)　·　**删除一个样值的幅度上界**

## 解题过程

**本问**　删除一个样值的幅度上界

系统

\[
y[n]=(1-\delta[n])x[n]
\]

判断 BIBO 稳定性。

**第 1 步**　把 \(n=0\) 与其余各拍分开。零号样值被乘以 0，其余样值乘以 1，故每一拍都满足 \(|y[n]|\le |x[n]|\)。可直接沿用输入的统一上界。

**第 2 步**　门控系数只可能取零或一。

**第 3 步**　设所有输入样值的绝对值都不超过 \(M\)，则每个下标上都有

\[
|y[n]|=|1-\delta[n]|\cdot |x[n]|\le M
\]

## 作答

系统稳定。该上界与时间无关，任何一个非零下标都可以达到与输入相同的幅度。

---

[← 上一问](/wiki/basics/signal-processing/paper-28-02d/)　[全卷目录](/wiki/basics/signal-processing/paper-28/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-28-03/)
