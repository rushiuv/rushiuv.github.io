{
  "title": "用门函数截取斜线",
  "description": "国防科技大学 2021 · 第三题第1小题(1) · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-10/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第三题第1小题(1)

已知信号 \(x(t)\) 的波形如下。

（1）试写出信号 \(x(t)\) 的解析表达式。

（2）试画出信号 \(x(3-3t)\) 的波形图。

![题图](/images/signal819/diagrams/10-23.svg)

**本题各问**　**用门函数截取斜线**　·　[反折压缩同时作用于冲激](/wiki/basics/signal-processing/paper-10-24/)

## 解题过程

**本问**　用门函数截取斜线

信号在 \(t=-6\) 从零跳至三，直线降到原点，另在 \(t=3\) 有权重二的冲激，其余为零。写出表达式。

**第 1 步**　原斜段的两端为负六秒处的 3 和零秒处的 0，斜率为负二分之一。原冲激不属于这条直线。处理复合自变量时，先映射两端，再单独利用冲激尺度定理求箭头的面积。

**第 2 步**　从两端点计算斜率为负二分之一，直线过原点，截距为零。

**第 3 步**　用阶跃差限制直线的作用区间。

**第 4 步**　冲激与连续段独立相加。

**第 5 步**

\[
x(t)=-\tfrac t2[u(t+6)-u(t)]+2\delta(t-3)
\]

## 作答

检验总面积，三角形贡献九，冲激贡献二，合计十一。

---

[← 上一问](/wiki/basics/signal-processing/paper-10-22b/)　[全卷目录](/wiki/basics/signal-processing/paper-10/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-10-24/)
