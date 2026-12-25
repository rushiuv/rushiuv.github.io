{
  "title": "从抽头位置读单位样值响应",
  "description": "北京邮电大学 2021 · 第一题第8小题 · 填空题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-04/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 填空题 · 第一题第8小题

某离散时间系统的方框图如图一 B 所示，则该系统的单位样值响应为＿＿。

![题图](/images/signal819/diagrams/04-08.svg)

## 解题过程

三个单位延时串接，输入、一级末、三级末分别乘 \(1,-5,8\) 后求和。求单位样值响应。

**第 1 步**　令 \(D\) 表示一个单位延迟。下标每减一，变换中多一个负幂。

\[
D^m x[n]=x[n-m]\longleftrightarrow z^{-m}X(z)
\]

这个变换对按双边变换书写。用单边变换处理非零历史时，要另列起始项。

**第 2 步**　给输入一个零号单位脉冲。

**第 3 步**　经过每个延时器，它的出现时间都向右移一个样点。

**第 4 步**　二级末没有引到加法器，因此该处权重是零。

**第 5 步**

\[
h[n]=\delta[n]-5\delta[n-1]+8\delta[n-3]
\]

![从抽头位置读单位样值响应](/images/signal819/papers/paper-04-08.svg)

## 作答

从零号起依次为 \(1,-5,0,8\)，之后全零。检查直流增益等于各权重和四。

---

[← 上一问](/wiki/basics/signal-processing/paper-04-07/)　[全卷目录](/wiki/basics/signal-processing/paper-04/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-04-09/)
