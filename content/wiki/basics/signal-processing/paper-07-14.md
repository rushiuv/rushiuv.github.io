{
  "title": "不同谐波的时间平均自相关",
  "description": "福州大学 2021 · 信号与系统 · 题册第 38 页 · 原题 五1 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-07/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

\(f=4\cos(700\pi t+4\pi/3)+8\sin(2100\pi t+7\pi/16)\)，求自相关。

<div class="solve-flow" aria-label="推导顺序"><span>副本相乘</span><span>去除交叉项</span><span>同频保留</span></div>

## 原理与推导

两频率之比为一比三。把原信号与延时副本相乘并在公共周期平均，异频成分因正交而消失。同频相乘只剩相位差，原来的初相自动抵消。

\[
R(\tau)=8\cos(700\pi\tau)+32\cos(2100\pi\tau)
\]

## 结论与核对

每项系数均为幅度平方的一半。相关函数为偶函数，零延时值四十等于平均功率。

---

福州大学 2021 · 信号与系统 · 题册第 38 页 · 原题 五1 · 条件重述。本卷参考解见答案册 PDF 第 36–40 页。

[← 上一问](/wiki/basics/signal-processing/paper-07-13/)　[全卷目录](/wiki/basics/signal-processing/paper-07/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-07-15/)
