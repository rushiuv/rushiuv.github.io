{
  "title": "级联的单位脉冲列",
  "description": "海南大学 2021 · 信号与系统 · 题册第 54 页 · 原题 三2 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-11/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

两级 FIR 传递函数分别为 \(3+6z^{-1}\) 和 \(z^{-2}+z^{-3}/3\)。求级联单位脉冲响应。

<div class="solve-flow" aria-label="推导顺序"><span>首级两样值</span><span>延迟两个副本</span><span>叠加三个抽头</span></div>

## 原理与推导

第一级对单位脉冲产生首拍 3、次拍 6。第二级将这个序列延迟两拍，再加上其延迟三拍、缩小到三分之一的副本。两份副本仅在第 3 拍相遇。

## 结论与核对

\[
h[n]=3\delta[n-2]+7\delta[n-3]+2\delta[n-4]
\]

第 0、1 拍为零，响应到第 4 拍结束。

---

海南大学 2021 · 信号与系统 · 题册第 54 页 · 原题 三2 · 条件重述。本卷参考解见答案册 PDF 第 58–61 页。

[← 上一问](/wiki/basics/signal-processing/paper-11-11/)　[全卷目录](/wiki/basics/signal-processing/paper-11/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-11-13/)
