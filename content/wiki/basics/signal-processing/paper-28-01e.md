{
  "title": "增大的积分区间是否稳定",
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

**本题各问**　[积分上限翻倍的系统有无记忆](/wiki/basics/signal-processing/paper-28-01/)　·　[积分系统的时移能否交换](/wiki/basics/signal-processing/paper-28-01b/)　·　[积分上限变化会否破坏线性](/wiki/basics/signal-processing/paper-28-01c/)　·　[积分到两倍时刻会不会预读未来](/wiki/basics/signal-processing/paper-28-01d/)　·　**增大的积分区间是否稳定**　·　[零号样值门控需要存储吗](/wiki/basics/signal-processing/paper-28-02/)　·　[固定删除零号样值是否时不变](/wiki/basics/signal-processing/paper-28-02b/)　·　[样值清零规则的叠加性](/wiki/basics/signal-processing/paper-28-02c/)　·　[零号样值清除器的因果性](/wiki/basics/signal-processing/paper-28-02d/)　·　[删除一个样值的幅度上界](/wiki/basics/signal-processing/paper-28-02e/)

## 解题过程

**本问**　增大的积分区间是否稳定

系统

\[
y(t)=\int_{-\infty}^{2t}x(\tau)d\tau
\]

判断 BIBO 稳定性。

**第 1 步**　取有界输入 \(x(t)=u(t)\)，它的幅度不超过 1。对 \(t>0\)，积分下限可改成 0，上限为 \(2t\)，因此面积随时间线性增长。

**第 2 步**　选择有界单位阶跃。

**第 3 步**　负时间没有非零贡献，正时间从零累计到两倍当前时刻。

**第 4 步**

\[
x(t)=u(t)\quad\Rightarrow\quad y(t)=2tu(t)
\]

## 作答

不稳定。输入始终不超过一，输出却没有统一有限上界。构造一个这样的输入已足够。

---

[← 上一问](/wiki/basics/signal-processing/paper-28-01d/)　[全卷目录](/wiki/basics/signal-processing/paper-28/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-28-02/)
