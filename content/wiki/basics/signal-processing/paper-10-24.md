{
  "title": "反折压缩同时作用于冲激",
  "description": "国防科技大学 2021 · 第三题第1小题(2) · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-10/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第三题第1小题(2)

已知信号 \(x(t)\) 的波形如下。

（1）试写出信号 \(x(t)\) 的解析表达式。

（2）试画出信号 \(x(3-3t)\) 的波形图。

![题图](/images/signal819/diagrams/10-23.svg)

**本题各问**　[用门函数截取斜线](/wiki/basics/signal-processing/paper-10-23/)　·　**反折压缩同时作用于冲激**

## 解题过程

**本问**　反折压缩同时作用于冲激

\(x\) 在负六至零由三线性降到零，另有 \(2\delta(t-3)\)，其余为零。画 \(x(3-3t)\)。

**第 1 步**　原斜段的两端为负六秒处的 3 和零秒处的 0，斜率为负二分之一。原冲激不属于这条直线。处理复合自变量时，先映射两端，再单独利用冲激尺度定理求箭头的面积。

**第 2 步**　解 \(-6\le3-3t\le0\) 得 \(1\le t\le3\)。

**第 3 步**　直线变为 \(1.5(t-1)\)。

**第 4 步**　冲激则变为 \(2\delta(-3t)\)，必须把面积除以三。

**第 5 步**

\[
\begin{aligned}&x(3-3t)=\tfrac32(t-1)[u(t-1)-u(t-3)]\\&\quad +\tfrac23\delta(t)\end{aligned}
\]

![反折压缩同时作用于冲激](/images/signal819/papers/paper-10-24.svg)

## 作答

原点画权重三分之二的向上箭头，一到三秒画从零升到三的线段，随后跌回零。

---

[← 上一问](/wiki/basics/signal-processing/paper-10-23/)　[全卷目录](/wiki/basics/signal-processing/paper-10/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-10-25/)
