{
  "title": "时间重排不增加最大幅度",
  "description": "天津大学 2021 · 第一题第2小题(1d) · 简答题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-21/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 简答题 · 第一题第2小题(1d)

设 \(e(t)\) 为输入，\(r(t)\) 为输出，请判断下列系统的线性、时不变性、因果性和稳定性，并解释原因。

（1）\(r(t)=e(-t)\)。

（2）\(r(t)=e(t)\cos(t)\)。

**本题各问**　[时间反转的线性](/wiki/basics/signal-processing/paper-21-03/)　·　[反转与平移不交换](/wiki/basics/signal-processing/paper-21-04/)　·　[负时间的输出引用未来](/wiki/basics/signal-processing/paper-21-05/)　·　**时间重排不增加最大幅度**　·　[正弦本振作为固定乘数](/wiki/basics/signal-processing/paper-21-07/)　·　[本振时钟的移位测试](/wiki/basics/signal-processing/paper-21-08/)　·　[瞬时乘法的因果性](/wiki/basics/signal-processing/paper-21-09/)　·　[有界本振的稳定界](/wiki/basics/signal-processing/paper-21-10/)

## 解题过程

**本问**　时间重排不增加最大幅度

检验 \(r(t)=e(-t)\) 的 BIBO 稳定性。

**第 1 步**　假定对任意实数 \(v\) 都有 \(|e(v)|\le M\)。由于 \(-t\) 仍为实数，取 \(v=-t\) 得到同一个上界。输入的时间次序改变，所有可能幅值的集合保持不变。

**第 2 步**　若任意时间 \(|e(t)|\le M\)，用 \(-t\) 替代也仍是实轴一点，故 \(|r(t)|\le M\)。

**第 3 步**　反射只改变出现顺序。

## 作答

稳定。非因果并不意味着有界信号会被放大到无界。

---

[← 上一问](/wiki/basics/signal-processing/paper-21-05/)　[全卷目录](/wiki/basics/signal-processing/paper-21/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-21-07/)
