{
  "title": "自卷积支撑左端",
  "description": "天津大学 2021 · 第一题第8小题(3) · 简答题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-21/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 简答题 · 第一题第8小题(3)

已知

\[
f(t)=[f_1(t)+f_2(t)]*[f_1(t)+f_2(t)]
\]

求 \(f(0)\)、\(f(1)\)、\(f(-1)\)。

![题图](/images/signal819/diagrams/21-28.svg)

**本题各问**　[异号矩形在零处的自卷积](/wiki/basics/signal-processing/paper-21-28/)　·　[自卷积在一处的重合窗](/wiki/basics/signal-processing/paper-21-29/)　·　**自卷积支撑左端**

## 解题过程

**本问**　自卷积支撑左端

\(g\) 在负半至零为一，在零至一为负一，其他零，求 \((g*g)(-1)\)。

**第 1 步**　设卷积的观察时刻是 \(t\)。第一因子要求积分变量在负二分之一到一之间，第二因子要求它在 \(t-1\) 到 \(t+1/2\) 之间。

\[
L=\max(-1/2,t-1),\quad U=\min(1,t+1/2)
\]

比较上下限后，还要在零和 \(t\) 处分开检查乘积符号。

**第 2 步**　原支撑左端负半，翻移后第二因子 \(g(-1-v)\) 的右端为负半。

**第 3 步**　两者最多只在一个点相接，且都是普通有界函数。

## 作答

积分为零。支撑端点相加标志开始接触，不能据一个孤立点算出有限面积。

---

[← 上一问](/wiki/basics/signal-processing/paper-21-29/)　[全卷目录](/wiki/basics/signal-processing/paper-21/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-21-31/)
