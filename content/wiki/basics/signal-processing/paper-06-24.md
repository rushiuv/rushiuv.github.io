{
  "title": "读出前馈和反馈抽头",
  "description": "东北大学 2020 · 信号与系统 · 题册第 36 页 · 原题 四3(1) · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-06/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

求和器接收当前输入、上一拍输入的三分之一、上一拍输出的四分之三、上两拍输出的负八分之一。写差分式。

<div class="solve-flow" aria-label="推导顺序"><span>当前输入</span><span>叠加延迟输入</span><span>两拍反馈</span><span>输出</span></div>

## 原理与推导

每过一级延迟，下标减一。先把求和器四支路一起写到右端，再把两条输出反馈移到左端，移项时符号反转。

\[
y[n]-\tfrac34y[n-1]+\tfrac18y[n-2]=x[n]+\tfrac13x[n-1].
\]

## 结论与核对

静止时施加脉冲，零拍为一，下一拍应为 \(3/4+1/3=13/12\)，可用来检查符号。

---

东北大学 2020 · 信号与系统 · 题册第 36 页 · 原题 四3(1) · 条件重述。本卷参考解见答案册 PDF 第 30–35 页。

[← 上一问](/wiki/basics/signal-processing/paper-06-23/)　[全卷目录](/wiki/basics/signal-processing/paper-06/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-06-25/)
