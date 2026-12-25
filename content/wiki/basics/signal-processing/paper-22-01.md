{
  "title": "冲激反折后保留多少面积",
  "description": "武汉理工大学 2021 · 第一题第1小题 · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-22/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第一题第1小题

\[
\int_{-\infty}^{+\infty}(1-2t^2+\sin\frac{\pi}{3}t)\delta(1-2t)\,dt=
\]

 ＿＿。

## 解题过程

求

\[
[1-2t^2+\sin(\pi t/3)]\delta(1-2t)
\]

 的全轴积分。

**第 1 步**　将冲激标准化。

\[
\delta(1-2t)=\tfrac12\delta(t-\tfrac12)
\]

系数函数在半秒处取值 \(1-1/2+1/2=1\)，最后还要乘尺度因子二分之一。

**第 2 步**　冲激发生在 \(t=1/2\)。

**第 3 步**　括号对时间的斜率为负二，缩放规律取绝对值，故冲激权重减半。

**第 4 步**

\[
I=\tfrac12[1-2(1/2)^2+\sin(\pi/6)]=\tfrac12
\]

## 作答

取样乘子正好为一，负斜率只改变时间方向，不会带来负面积。

---

[全卷目录](/wiki/basics/signal-processing/paper-22/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-22-02/)
