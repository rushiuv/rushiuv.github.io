{
  "title": "梯形的时间压缩",
  "description": "福州大学 2021 · 第二题第1小题 · 作图与分析题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-07/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 作图与分析题 · 第二题第1小题

已知 \(f(t)\) 图形如图所示，求下列波形。

（1）\(f(2t-2)\)。

（2）\(2f(1-t)\)。

（3）\(f(-\frac12t-1)\)。

![题图](/images/signal819/diagrams/07-07.svg)

**本题各问**　**梯形的时间压缩**　·　[时间反折与幅度加倍](/wiki/basics/signal-processing/paper-07-08/)　·　[负比例伸展梯形](/wiki/basics/signal-processing/paper-07-09/)

## 解题过程

**本问**　梯形的时间压缩

梯形 \(f\) 依次连接

\[
(-1,0),(0,1),(2,1),(3,0)
\]

外部为零。画 \(f(2t-2)\)。

**第 1 步**　若新波形写成 \(x(at+b)\)，原波形在 \(t_i\) 的拐点应移到

\[
t_i'=\frac{t_i-b}{a}
\]

当 \(a<0\) 时左右次序颠倒。普通函数高度不因横轴伸缩而改变，冲激面积则需按绝对尺度换算。

**第 2 步**　原图每个折点的横坐标记作 \(a\)。

**第 3 步**　在新图上使自变量等于 \(a\)，解得 \(t=(a+2)/2\)。

**第 4 步**　幅值只由原函数决定。

**第 5 步**

\[
t=0.5,\ 1,\ 2,\ 2.5
\]

![解答图](/images/signal819/diagrams/ans-07-07.svg)

## 作答

按顺序连接高度零、一、一、零，外面补零。底宽由四缩成二，中心由一移到一点五。

---

[← 上一问](/wiki/basics/signal-processing/paper-07-06/)　[全卷目录](/wiki/basics/signal-processing/paper-07/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-07-08/)
