{
  "title": "串并联与一秒延迟",
  "description": "广州大学 2021 · 第四题第3小题 · 解答题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-09/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 解答题 · 第四题第3小题

图示系统由三个子系统组成，其中 \(H_1(s)=1/s\)，\(H_2(s)=1/(s+2)\)，\(H_3(s)=e^{-s}/(s+1)\)，求整个系统的冲激响应 \(h(t)\)。

![题图](/images/signal819/diagrams/09-37.svg)

## 解题过程

因果系统上支路串联 \(1/s\) 和 \(1/(s+2)\)，下支路 \(e^{-s}/(s+1)\)，两路相加，求冲激响应。

**第 1 步**　先把上下两条支路的系统函数分别写出。

\[
H_1=\frac1{s(s+2)}=\frac12\left(\frac1s-\frac1{s+2}\right)
\]

\[
H_2=e^{-s}\frac1{s+1}
\]

前者是两项之差，后者需要将指数和阶跃一起延迟一秒。

**第 2 步**　上路相乘后是 \((1/s-1/(s+2))/2\)，对应从零逐渐升至二分之一。

**第 3 步**　下路把单位衰减指数整体延迟一秒。

## 作答

\[
h=\tfrac12(1-e^{-2t})u(t)+e^{-(t-1)}u(t-1).
\]

 上路极点为负二，不能在部分分式中改成负一。最终值二分之一可核对。

---

[← 上一问](/wiki/basics/signal-processing/paper-09-36/)　[全卷目录](/wiki/basics/signal-processing/paper-09/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-09-38/)
