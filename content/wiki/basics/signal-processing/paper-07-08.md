{
  "title": "时间反折与幅度加倍",
  "description": "福州大学 2021 · 第二题第2小题 · 作图与分析题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-07/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 作图与分析题 · 第二题第2小题

已知 \(f(t)\) 图形如图所示，求下列波形。

（1）\(f(2t-2)\)。

（2）\(2f(1-t)\)。

（3）\(f(-\frac12t-1)\)。

![题图](/images/signal819/diagrams/07-07.svg)

**本题各问**　[梯形的时间压缩](/wiki/basics/signal-processing/paper-07-07/)　·　**时间反折与幅度加倍**　·　[负比例伸展梯形](/wiki/basics/signal-processing/paper-07-09/)

## 解题过程

**本问**　时间反折与幅度加倍

梯形 \(f\) 的四个顶点为

\[
(-1,0),(0,1),(2,1),(3,0)
\]

外部为零。画 \(2f(1-t)\)。

**第 1 步**　若新波形写成 \(x(at+b)\)，原波形在 \(t_i\) 的拐点应移到

\[
t_i'=\frac{t_i-b}{a}
\]

当 \(a<0\) 时左右次序颠倒。普通函数高度不因横轴伸缩而改变，冲激面积则需按绝对尺度换算。

**第 2 步**　方程 \(1-t=a\) 给出新位置 \(1-a\)。

**第 3 步**　斜率为负，旧图右端先出现。

**第 4 步**　外面的二只乘纵坐标，不压缩时间。

**第 5 步**

\[
(-2,0),\ (-1,2),\ (1,2),\ (2,0)
\]

![解答图](/images/signal819/diagrams/ans-07-08.svg)

## 作答

四点之间用直线连接，外面为零。新图关于原点所在的竖轴对称，面积加倍。

---

[← 上一问](/wiki/basics/signal-processing/paper-07-07/)　[全卷目录](/wiki/basics/signal-processing/paper-07/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-07-09/)
