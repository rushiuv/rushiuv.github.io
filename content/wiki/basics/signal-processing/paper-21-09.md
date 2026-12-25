{
  "title": "瞬时乘法的因果性",
  "description": "天津大学 2021 · 第一题第2小题(2c) · 简答题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-21/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 简答题 · 第一题第2小题(2c)

设 \(e(t)\) 为输入，\(r(t)\) 为输出，请判断下列系统的线性、时不变性、因果性和稳定性，并解释原因。

（1）\(r(t)=e(-t)\)。

（2）\(r(t)=e(t)\cos(t)\)。

**本题各问**　[时间反转的线性](/wiki/basics/signal-processing/paper-21-03/)　·　[反转与平移不交换](/wiki/basics/signal-processing/paper-21-04/)　·　[负时间的输出引用未来](/wiki/basics/signal-processing/paper-21-05/)　·　[时间重排不增加最大幅度](/wiki/basics/signal-processing/paper-21-06/)　·　[正弦本振作为固定乘数](/wiki/basics/signal-processing/paper-21-07/)　·　[本振时钟的移位测试](/wiki/basics/signal-processing/paper-21-08/)　·　**瞬时乘法的因果性**　·　[有界本振的稳定界](/wiki/basics/signal-processing/paper-21-10/)

## 解题过程

**本问**　瞬时乘法的因果性

判断 \(r(t)=e(t)\cos t\) 的因果性。

**第 1 步**　在观察时刻 \(t_0\)，输出等于输入当前值乘一个确定的系数。改变所有晚于该时刻的样值，乘积保持不变。改变过去样值也不会影响当前结果。

**第 2 步**　余弦系数由当前时钟给定，计算时只需当前输入样本。

**第 3 步**　两个直到当前相同的输入必定给出相同的当前输出。

## 作答

因果且无记忆。时变与是否利用未来输入是两个独立条件。

---

[← 上一问](/wiki/basics/signal-processing/paper-21-08/)　[全卷目录](/wiki/basics/signal-processing/paper-21/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-21-10/)
