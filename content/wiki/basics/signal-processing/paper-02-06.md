{
  "title": "两级共射电路中的电流并联反馈",
  "description": "北京航空航天大学 2021 · 通信类专业综合 · 题册第 15 页 · 原题 二1 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-02/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

两级共射直耦。第一级发射极电阻被电容旁路，第二级发射极通过串联的 \(R_f,C_f\) 接回第一级基极。交流时电容视为短路，辨认反馈。

<div class="solve-flow" aria-label="推导顺序"><span>基极电位升高</span><span>第二级驱动下降</span><span>反馈支路分流</span><span>抵消输入变化</span></div>

## 原理与推导

第一级基极电位升高会拉低其集电极电位，从而使第二级发射极电位下降，反馈支路便从输入节点吸走电流，抑制最初变化。输出取自第二级集电极，反馈却检测发射极电流，即使输出交流短接仍能取样。

## 结论与核对

主环路由第二级发射极网络及 \(R_f,C_f\) 构成交流电流并联负反馈。第二级未旁路的 \(R_{e2}\) 还形成局部电流串联负反馈。第一级发射极电阻在直流下仍有稳定偏置的作用。

---

北京航空航天大学 2021 · 通信类专业综合 · 题册第 15 页 · 原题 二1 · 条件重述。答案册未收此部分，按题意独立推导。

[← 上一问](/wiki/basics/signal-processing/paper-02-05/)　[全卷目录](/wiki/basics/signal-processing/paper-02/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-02-07/)
