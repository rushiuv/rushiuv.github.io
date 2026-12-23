{
  "title": "功率信号的总能量",
  "description": "国防科技大学 2021 年 · 第二题第1小题（1）",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-10/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

正的有限平均功率信号，其总能量是多少？

<div class="solve-flow" aria-label="推导顺序"><span>扩大时间窗</span><span>保持正平均功率</span><span>能量无界增加</span></div>

## 原理与推导

记以原点为中心、长度为 \(T\) 的观察窗内能量为 \(E_T\)。若平均功率为正，就存在足够大的窗口，使单位时间收集的能量至少为平均值的一半。

\[
E_T/T\to P>0\quad\Rightarrow\quad E_T>PT/2
\]

## 结论与核对

总能量无穷大。这里按功率信号的定义要求平均功率严格为正，如果仅要求功率有限且允许为零，就不能直接推出结论。

---

[← 上一问](/wiki/basics/signal-processing/paper-10-15/)　[全卷目录](/wiki/basics/signal-processing/paper-10/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-10-16b/)
