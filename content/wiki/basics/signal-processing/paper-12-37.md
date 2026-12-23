{
  "title": "并联谐振支路的分压函数",
  "description": "华北电力大学 2021 · 信号与系统 · 题册第 59 页 · 原题 四4(1) · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-12/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

电感和电容并联后串接电阻 \(R\)，输出取电阻两端。求零状态电压传递函数。

<div class="solve-flow" aria-label="推导顺序"><span>并联导纳</span><span>求等效阻抗</span><span>电阻分压</span></div>

## 原理与推导

并联导纳为 \(1/(sL)+sC\)，故阻抗为 \(sL/(1+s^2LC)\)。电阻分压 \(H=R/(R+Z)\)，整理得

\[
H=\frac{s^2+1/(LC)}{s^2+s/(RC)+1/(LC)}.
\]

## 结论与核对

直流时电感近似短路，高频时电容近似短路，两端增益都趋于一，中间存在陷波。

---

华北电力大学 2021 · 信号与系统 · 题册第 59 页 · 原题 四4(1) · 条件重述。本卷参考解见答案册 PDF 第 62–68 页。

[← 上一问](/wiki/basics/signal-processing/paper-12-36/)　[全卷目录](/wiki/basics/signal-processing/paper-12/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-12-38/)
