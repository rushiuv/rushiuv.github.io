{
  "title": "恒压串联电阻时的二极管温漂",
  "description": "北京航空航天大学 2021 · 通信类专业综合 · 题册第 14 页 · 原题 一1 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-02/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

5 V 电源、固定电阻与正向导通的普通硅二极管串联。20 ℃ 时管压降 0.7 V，升至 40 ℃，它会上升、下降还是不变？

<div class="solve-flow" aria-label="推导顺序"><span>温度升高</span><span>正向电流增大</span><span>电阻分压增大</span><span>管压降下降</span></div>

## 原理与推导

普通硅管在常用电流下具有负的正向压降温度系数。固定原电流升温，所需正向电压降低。实际电路中电流也会增大，串联电阻压降随之增大。由回路关系 

\[
U_D=5-IR
\]

同样可知二极管分到的电压减少。

## 结论与核对

选 C，低于 0.7 V。电源恒压不等于管端恒压。电阻值和器件参数未给，不能把恒流温漂直接当成精确值。

---

北京航空航天大学 2021 · 通信类专业综合 · 题册第 14 页 · 原题 一1 · 条件重述。答案册未收此部分，按题意独立推导。

[全卷目录](/wiki/basics/signal-processing/paper-02/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-02-02/)
