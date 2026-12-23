{
  "title": "直流源断开后的储能回路模型",
  "description": "南京大学 2021 年 · 第八题第1小题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-17/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

5 V 电源长期并接两支路，第一支路 1 Ω 串 0.2 F，第二支路 1 H 串 1 Ω。零时断开电源，电感支路向下为正。画复频域模型。

<div class="solve-flow" aria-label="推导顺序"><span>直流初值</span><span>断开外源</span><span>两个初值源</span><span>回路方程</span></div>

## 原理与推导

稳态时电容开路，因此原电压 5 V；电感短路，初始向下电流 5 A。断开电源后两支路围成闭合回路。电容阻抗为 \(5/s\)，串联上正初压源 \(5/s\)。电感向下压降为 \(sI-5\)，等效源下正。

## 结论与核对

绕回路有

\[
(s+2+5/s)I=5+5/s
\]

初值源符号应使高频极限 \(sI\to5\)，保证电感电流连续。

---

[← 上一问](/wiki/basics/signal-processing/paper-17-24/)　[全卷目录](/wiki/basics/signal-processing/paper-17/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-17-26/)
