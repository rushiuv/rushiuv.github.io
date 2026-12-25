{
  "title": "负反馈如何改写微分方程",
  "description": "中南大学 2021 · 第五题(2) · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-31/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第五题(2)

某因果 LTI 系统，如下图所示，其中子系统的系统函数为

\[
H_1(s)=\frac1{s^2+4s+3}
\]

求

（1）该子系统的单位冲激响应 \(h_1(t)\)。

（2）求该系统的微分方程。

（3）当常数 \(k\) 满足什么条件时，系统稳定。

![题图](/images/signal819/diagrams/31-13.svg)

**本题各问**　[因果前向通路的两个时间常数](/wiki/basics/signal-processing/paper-31-13/)　·　**负反馈如何改写微分方程**　·　[二阶闭环的反馈增益范围](/wiki/basics/signal-processing/paper-31-15/)

## 解题过程

**本问**　负反馈如何改写微分方程

因果前向 \(H_1=1/(s^2+4s+3)\)，输出乘实数 \(k\) 反馈至输入减端，求输入输出微分方程。

**第 1 步**　把一次微分记成 \(D\)，将输出项和输入项分别合并成算子多项式。

\[
P(D)y=Q(D)x
\]

在零初始条件下可把 \(D\) 替换为 \(s\)，系统函数为 \(Q(s)/P(s)\)。有初值时还要另外求初态引起的响应。

**第 2 步**　前向实际输入为 \(F-kY\)，由 \(Y=H_1(F-kY)\) 交叉相乘，移反馈项至左边。

**第 3 步**

\[
y''+4y'+(3+k)y=f
\]

## 作答

反馈没有微分环节，所以只改变输出的常数系数。令 \(k=0\) 回到原式。

---

[← 上一问](/wiki/basics/signal-processing/paper-31-13/)　[全卷目录](/wiki/basics/signal-processing/paper-31/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-31-15/)
