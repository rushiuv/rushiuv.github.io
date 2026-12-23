{
  "title": "双阻容网络的无失真条件",
  "description": "厦门大学 2020 年 · 第5题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-19/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

第一组 \(R_1\parallel C_1\) 串接第二组 \(R_2\parallel C_2\)，输出跨第二组，均为正值。求无失真条件。

<div class="solve-flow" aria-label="推导顺序"><span>导纳分压</span><span>对齐高低频增益</span><span>时间常数相等</span></div>

## 原理与推导

记导纳 \(Y_i=1/R_i+sC_i\)。由阻抗分压 \(H=Y_1/(Y_1+Y_2)\)，低频增益为 \(R_2/(R_1+R_2)\)，高频增益为 \(C_1/(C_1+C_2)\)。两者相等时分子分母同倍率，极零抵消。

\[
R_1C_1=R_2C_2
\]

## 结论与核对

匹配使所有频率分量按相同比例输出，等价于无延时的纯衰减。

---

[← 上一问](/wiki/basics/signal-processing/paper-19-10/)　[全卷目录](/wiki/basics/signal-processing/paper-19/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-19-12/)
