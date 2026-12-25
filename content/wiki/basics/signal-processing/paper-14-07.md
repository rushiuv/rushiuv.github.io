{
  "title": "离散信号和数字信号的边界",
  "description": "昆明理工大学 2021 · 第一题第7小题 · 选择题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-14/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 选择题 · 第一题第7小题

下列叙述正确的是（　）。

**A.** 各种离散信号都是数字信号

**B.** 数字信号的幅度只能取 1 或 0

**C.** 各种数字信号都是离散信号

**D.** 将模拟信号抽样可得数字信号

## 解题过程

判断采样是否足以获得数字信号，以及数字信号能否取多种幅值。

**第 1 步**　依次判断时间与幅度是否离散。采样只把时刻变成整数编号，样值可以是任意实数。再按量化间隔把幅度映射到允许的等级，才同时实现两种离散化。

**第 2 步**　时间离散化只限制横轴的取值。

**第 3 步**　采样后每一点的幅度仍可连续变化。

**第 4 步**　数字表示还需要量化，多个二进制位可以表示多个幅度等级。

## 作答

选 C，数字信号属于离散信号。一个 8 位样本可用 256 种码字，不能把单个二进制位与样本混为一谈。

---

[← 上一问](/wiki/basics/signal-processing/paper-14-06/)　[全卷目录](/wiki/basics/signal-processing/paper-14/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-14-08/)
