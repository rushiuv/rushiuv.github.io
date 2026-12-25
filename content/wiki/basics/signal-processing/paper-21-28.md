{
  "title": "异号矩形在零处的自卷积",
  "description": "天津大学 2021 · 第一题第8小题(1) · 简答题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-21/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 简答题 · 第一题第8小题(1)

已知

\[
f(t)=[f_1(t)+f_2(t)]*[f_1(t)+f_2(t)]
\]

求 \(f(0)\)、\(f(1)\)、\(f(-1)\)。

![题图](/images/signal819/diagrams/21-28.svg)

**本题各问**　**异号矩形在零处的自卷积**　·　[自卷积在一处的重合窗](/wiki/basics/signal-processing/paper-21-29/)　·　[自卷积支撑左端](/wiki/basics/signal-processing/paper-21-30/)

## 解题过程

**本问**　异号矩形在零处的自卷积

\(g\) 在负半至零为一，在零至一为负一，其他零。求 \((g*g)(0)\)。

**第 1 步**　设卷积的观察时刻是 \(t\)。第一因子要求积分变量在负二分之一到一之间，第二因子要求它在 \(t-1\) 到 \(t+1/2\) 之间。

\[
L=\max(-1/2,t-1),\quad U=\min(1,t+1/2)
\]

比较上下限后，还要在零和 \(t\) 处分开检查乘积符号。

**第 2 步**　积分乘积为 \(g(v)g(-v)\)，有贡献处是负半至正半。

**第 3 步**　左右两段各宽半，均为异号相乘，所以面积均为负半。

## 作答

结果负一。自卷积与自相关不同，零点处并非一定非负。

---

[← 上一问](/wiki/basics/signal-processing/paper-21-27/)　[全卷目录](/wiki/basics/signal-processing/paper-21/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-21-29/)
