{
  "title": "时间反转的线性",
  "description": "天津大学 2021 · 第一题第2小题(1a) · 简答题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-21/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 简答题 · 第一题第2小题(1a)

设 \(e(t)\) 为输入，\(r(t)\) 为输出，请判断下列系统的线性、时不变性、因果性和稳定性，并解释原因。

（1）\(r(t)=e(-t)\)。

（2）\(r(t)=e(t)\cos(t)\)。

**本题各问**　**时间反转的线性**　·　[反转与平移不交换](/wiki/basics/signal-processing/paper-21-04/)　·　[负时间的输出引用未来](/wiki/basics/signal-processing/paper-21-05/)　·　[时间重排不增加最大幅度](/wiki/basics/signal-processing/paper-21-06/)　·　[正弦本振作为固定乘数](/wiki/basics/signal-processing/paper-21-07/)　·　[本振时钟的移位测试](/wiki/basics/signal-processing/paper-21-08/)　·　[瞬时乘法的因果性](/wiki/basics/signal-processing/paper-21-09/)　·　[有界本振的稳定界](/wiki/basics/signal-processing/paper-21-10/)

## 解题过程

**本问**　时间反转的线性

判断 \(r(t)=e(-t)\) 的线性。

**第 1 步**　取任意输入的加权和 \(v=ae_1+be_2\)。对整个函数做反转得到

\[
v(-t)=ae_1(-t)+be_2(-t)
\]

反转只更改取值时刻，加权系数不变。

**第 2 步**　将 \(ae_1+be_2\) 在负时间取样，得到 \(ae_1(-t)+be_2(-t)\)。

**第 3 步**　权重不变，时间替换与输入值相互独立。

## 作答

线性。反转的是时间轴，不对输入做平方或取绝对值。

---

[← 上一问](/wiki/basics/signal-processing/paper-21-02/)　[全卷目录](/wiki/basics/signal-processing/paper-21/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-21-04/)
