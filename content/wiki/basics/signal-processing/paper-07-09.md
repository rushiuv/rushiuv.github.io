{
  "title": "负比例伸展梯形",
  "description": "福州大学 2021 · 第二题第3小题 · 作图与分析题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-07/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 作图与分析题 · 第二题第3小题

已知 \(f(t)\) 图形如图所示，求下列波形。

（1）\(f(2t-2)\)。

（2）\(2f(1-t)\)。

（3）\(f(-\frac12t-1)\)。

![题图](/images/signal819/diagrams/07-07.svg)

**本题各问**　[梯形的时间压缩](/wiki/basics/signal-processing/paper-07-07/)　·　[时间反折与幅度加倍](/wiki/basics/signal-processing/paper-07-08/)　·　**负比例伸展梯形**

## 解题过程

**本问**　负比例伸展梯形

梯形 \(f\) 在横坐标 \(-1,0,2,3\) 处高度为零、一、一、零，区间外为零。画 \(f(-t/2-1)\)。

**第 1 步**　用题给的仿射自变量分别等于负一、零、二、三，解出四个新时刻。若系数为负，新横坐标必须反序排列。原两端高度均为零，中间两点均为一，连接相邻点就能恢复斜坡和平台。

**第 2 步**　逐个解 \(-t/2-1=a\)，得到 \(t=-2(a+1)\)。

**第 3 步**　原图最右端三移至负八，最左端负一落在零，两个平台端点分别落在负六和负二。

**第 4 步**

\[
(-8,0),\ (-6,1),\ (-2,1),\ (0,0)
\]

![解答图](/images/signal819/diagrams/ans-07-09.svg)

## 作答

依次连线并在两侧补零。底宽翻倍、平台高度不变，不能将自变量的二分之一误作横轴缩短。

---

[← 上一问](/wiki/basics/signal-processing/paper-07-08/)　[全卷目录](/wiki/basics/signal-processing/paper-07/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-07-10/)
