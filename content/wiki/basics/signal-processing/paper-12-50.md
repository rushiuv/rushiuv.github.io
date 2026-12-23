{
  "title": "从两个储能元件建立状态方程",
  "description": "华北电力大学 2021 · 信号与系统 · 题册第 60 页 · 原题 四7(1) · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-12/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

左电源 \(u_{s1}\) 经一欧电阻、二亨电感向中心节点供电。节点经一欧电阻接地，并经一法电容接右电源 \(u_{s2}\)。电流向右，电容左正，写状态方程。

<div class="solve-flow" aria-label="推导顺序"><span>先定节点电位</span><span>节点分流</span><span>左侧回路压降</span></div>

## 原理与推导

节点电位 \(v=u_c+u_{s2}\)。流入的电感电流分给电阻和电容，故 \(\dot u_c=i_L-v\)。左侧电源减去电阻压降和节点电位就是电感电压。

## 结论与核对

\[
\dot u_c=i_L-u_c-u_{s2}.
\]



\[
\dot i_L=(u_{s1}-i_L-u_c-u_{s2})/2.
\]

 电阻耗能，所以电感电流的自身系数为负。

---

华北电力大学 2021 · 信号与系统 · 题册第 60 页 · 原题 四7(1) · 条件重述。本卷参考解见答案册 PDF 第 62–68 页。

[← 上一问](/wiki/basics/signal-processing/paper-12-49/)　[全卷目录](/wiki/basics/signal-processing/paper-12/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-12-51/)
