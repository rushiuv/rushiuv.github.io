{
  "title": "反折后只保留窗内部分",
  "description": "厦门大学 2020 · 第1题 · 作图与分析题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-19/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 作图与分析题 · 第1题

已知 \(f(t)\) 波形如下图所示，画出

\[
f(4-2t)[u(t+3)-u(t-1)]
\]

 波形图。

![题图](/images/signal819/diagrams/19-01.svg)

## 解题过程

\(f\) 从原点直线上升到 \((2,2)\)，跳至 \((2,3)\) 后直线下降到 \((5,0)\)，八秒处另有权重三的冲激。画

\[
f(4-2t)[u(t+3)-u(t-1)]
\]

**第 1 步**　原时刻依次取 0、2、5、8，解 \(4-2t=t_i\)，得到 2、1、负半、负二。反折后按新的横坐标从左到右排序，普通段再与窗口取交集。

**第 2 步**　令旧时刻 \(v=4-2t\)，窗口要求 \(-3\le t<1\)，故只保留 \(v>2\) 的一段。

**第 3 步**　下降线 \(5-v\) 变成 \(1+2t\)，原八秒冲激移到负二秒且权重减半。

**第 4 步**

\[
\begin{aligned}&y=(1+2t)[u(t+1/2)-u(t-1)]\\&\quad +\tfrac32\delta(t+2)\end{aligned}
\]

![反折后只保留窗内部分](/images/signal819/papers/paper-19-01.svg)

## 作答

负二秒标权重一点五，负半秒到一秒画上升斜坡，左极限到三后截断。

---

[全卷目录](/wiki/basics/signal-processing/paper-19/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-19-02/)
