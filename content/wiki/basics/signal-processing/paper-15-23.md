{
  "title": "反向拉伸分段信号",
  "description": "陆军工程大学 2021 · 第四题第1小题(2) · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-15/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第四题第1小题(2)

已知信号 \(f(t)\) 的波形如图 7 所示。

（1）画出

\[
\frac{df(t)}{dt}
\]

 的波形，并写出其对应的表达式。

（2）画出

\[
f(-\frac t2+1)
\]

 的波形。

![题图](/images/signal819/diagrams/15-22.svg)

**本题各问**　[平台和跳变的广义导数](/wiki/basics/signal-processing/paper-15-22/)　·　**反向拉伸分段信号**

## 解题过程

**本问**　反向拉伸分段信号

原信号零至一从零升到一，一至二为一，二至三为二，其他为零。画 \(f(1-t/2)\)。

**第 1 步**　三个分段交界点要分别检查斜率和跳变量。零到一的斜率为 1，随后两段斜率均为零。一秒处连续，二秒处上跳 1，三秒处下跳 2。只有跳变点才在导数中产生冲激。

**第 2 步**　原横坐标 \(v\) 映射到 \(t=2-2v\)，原断点 \(0,1,2,3\) 变为 \(2,0,-2,-4\)。

**第 3 步**　顺时间看，新波形先经过原来的最后一段。

![反向拉伸分段信号](/images/signal819/papers/paper-15-23.svg)

## 作答

负四到负二高二，负二到零高一，零到二为 \(1-t/2\)，其余为零。时间拉长一倍，平台高度不变。

---

[← 上一问](/wiki/basics/signal-processing/paper-15-22/)　[全卷目录](/wiki/basics/signal-processing/paper-15/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-15-24/)
