{
  "title": "有界本振的稳定界",
  "description": "天津大学 2021 · 第一题第2小题(2d) · 简答题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-21/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 简答题 · 第一题第2小题(2d)

设 \(e(t)\) 为输入，\(r(t)\) 为输出，请判断下列系统的线性、时不变性、因果性和稳定性，并解释原因。

（1）\(r(t)=e(-t)\)。

（2）\(r(t)=e(t)\cos(t)\)。

**本题各问**　[时间反转的线性](/wiki/basics/signal-processing/paper-21-03/)　·　[反转与平移不交换](/wiki/basics/signal-processing/paper-21-04/)　·　[负时间的输出引用未来](/wiki/basics/signal-processing/paper-21-05/)　·　[时间重排不增加最大幅度](/wiki/basics/signal-processing/paper-21-06/)　·　[正弦本振作为固定乘数](/wiki/basics/signal-processing/paper-21-07/)　·　[本振时钟的移位测试](/wiki/basics/signal-processing/paper-21-08/)　·　[瞬时乘法的因果性](/wiki/basics/signal-processing/paper-21-09/)　·　**有界本振的稳定界**

## 解题过程

**本问**　有界本振的稳定界

判断 \(r(t)=e(t)\cos t\) 的 BIBO 稳定性。

**第 1 步**　设输入满足 \(|e(t)|\le M\)。逐点估计乘积。

\[
|e(t)\cos t|\le M|\cos t|\le M
\]

界与观察时刻无关，也不要求输入具有周期性。

**第 2 步**　余弦绝对值不超过一。

**第 3 步**　给定输入上界 \(M\)，有

\[
|r(t)|\le |e(t)|\le M.
\]

 无需积分也能建立对所有时刻都成立的界。

## 作答

稳定。对这个时变系统直接估计比套用 LTI 冲激响应判据更合适。

---

[← 上一问](/wiki/basics/signal-processing/paper-21-09/)　[全卷目录](/wiki/basics/signal-processing/paper-21/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-21-11/)
