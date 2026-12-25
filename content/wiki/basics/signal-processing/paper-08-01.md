{
  "title": "阶跃接通时导数中的冲激",
  "description": "广东工业大学 2021 · 第一题第1小题 · 填空题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-08/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 填空题 · 第一题第1小题

\[
\frac d{dt}\{[\cos(2t)+\sin t]\varepsilon(t)\}=
\]

＿＿。

## 解题过程

求

\[
[\cos(2t)+\sin t]u(t)
\]

 对时间的导数。

**第 1 步**　对平滑因子和阶跃分别求导。

\[
[g(t)u(t)]'=g'(t)u(t)+g(0)\delta(t)
\]

题中 \(g(0)=1\)，故导数在原点必须有面积为 1 的冲激。

**第 2 步**　乘积求导包含两项。

**第 3 步**　平滑部分照常求导并保留阶跃，阶跃的导数为冲激。

**第 4 步**　冲激乘连续函数只抽取零点的函数值，这里的值是 1。

## 作答

\[
[-2\sin(2t)+\cos t]u(t)+\delta(t)
\]

在零点附近积分，冲激面积等于接通前后的跃变量 1。

---

[全卷目录](/wiki/basics/signal-processing/paper-08/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-08-02/)
