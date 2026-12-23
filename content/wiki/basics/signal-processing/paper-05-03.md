{
  "title": "两个非线性系统级联仍一定非线性吗",
  "description": "电子科技大学 2021 · 信号与系统 · 题册第 30 页 · 原题 一3 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-05/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

判断周期输入经时不变线性系统、周期与非周期相加、两个线性时不变系统级联、两个非线性系统级联这四类断言，找错误项。

<div class="solve-flow" aria-label="推导顺序"><span>先立方</span><span>再取立方根</span><span>得到线性恒等映射</span></div>

## 原理与推导

时移一个输入周期不改变输入，时不变性保证输出同样重复。周期函数加孤立脉冲通常不再周期。两个线性时不变映射的复合保留叠加和时移性质。最后看实数上的立方再开立方，两个操作各自非线性，合成却是恒等映射。

## 结论与核对

选 D。

\[
\sqrt[3]{x^3}=x
\]

一个反例就能否定级联后必然非线性的断言。

---

电子科技大学 2021 · 信号与系统 · 题册第 30 页 · 原题 一3 · 条件重述。本卷参考解见答案册 PDF 第 26–29 页。

[← 上一问](/wiki/basics/signal-processing/paper-05-02/)　[全卷目录](/wiki/basics/signal-processing/paper-05/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-05-04/)
