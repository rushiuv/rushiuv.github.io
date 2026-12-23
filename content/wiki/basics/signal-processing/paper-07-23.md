{
  "title": "两级合成后还需要未来样点吗",
  "description": "福州大学 2021 年 · 第八题第2小题（1）",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-07/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

\(y_1[n-2]=x[n]-0.4x[n-1]\)，\(y[n]-y[n-1]/3=y_1[n-2]\)，按向前递推判断总体因果性。

<div class="solve-flow" aria-label="推导顺序"><span>消去中间变量</span><span>检查所有下标</span><span>只用现有数据</span></div>

## 原理与推导

把第一式直接代入第二式，消去超前的中间信号。

\[
y[n]=y[n-1]/3+x[n]-0.4x[n-1]
\]

最终只读取当前及上一拍输入和既有的上一拍输出。

## 结论与核对

整体因果，即使第一级单独看需要未来输入，第二级的两拍延时仍将其抵消。

---

[← 上一问](/wiki/basics/signal-processing/paper-07-22b/)　[全卷目录](/wiki/basics/signal-processing/paper-07/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-07-23b/)
