{
  "title": "负时间的输出引用未来",
  "description": "天津大学 2021 · 第一题第2小题(1c) · 简答题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-21/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 简答题 · 第一题第2小题(1c)

设 \(e(t)\) 为输入，\(r(t)\) 为输出，请判断下列系统的线性、时不变性、因果性和稳定性，并解释原因。

（1）\(r(t)=e(-t)\)。

（2）\(r(t)=e(t)\cos(t)\)。

**本题各问**　[时间反转的线性](/wiki/basics/signal-processing/paper-21-03/)　·　[反转与平移不交换](/wiki/basics/signal-processing/paper-21-04/)　·　**负时间的输出引用未来**　·　[时间重排不增加最大幅度](/wiki/basics/signal-processing/paper-21-06/)　·　[正弦本振作为固定乘数](/wiki/basics/signal-processing/paper-21-07/)　·　[本振时钟的移位测试](/wiki/basics/signal-processing/paper-21-08/)　·　[瞬时乘法的因果性](/wiki/basics/signal-processing/paper-21-09/)　·　[有界本振的稳定界](/wiki/basics/signal-processing/paper-21-10/)

## 解题过程

**本问**　负时间的输出引用未来

判定全时间轴上 \(r(t)=e(-t)\) 的因果性。

**第 1 步**　固定一个观察时刻，列出输出实际使用的输入时刻集合。只用当前样值是无记忆，只用当前和过去是因果。若存在未来时刻且其系数非零，改变该处输入就可以构造反例。

**第 2 步**　因果要求任意时刻都不能引用未来。

**第 3 步**　取 \(t=-1\)，有 \(r(-1)=e(1)\)，这个输入比当前晚两秒。

## 作答

非因果。只检查正时间会忽略这个反例。

---

[← 上一问](/wiki/basics/signal-processing/paper-21-04/)　[全卷目录](/wiki/basics/signal-processing/paper-21/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-21-06/)
