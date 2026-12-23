{
  "title": "由电感电流反算电容电压",
  "description": "南京大学 2021 年 · 第八题第2小题(b)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-17/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

放电回路含 1 H、0.2 F 和总阻值 2 Ω。电感向下电流 \(5e^{-t}\cos2t\) A，求上端为正的电容电压。

<div class="solve-flow" aria-label="推导顺序"><span>求电感压降</span><span>加两电阻压降</span><span>检查初压和斜率</span></div>

## 原理与推导

电感端压为电流导数，两只电阻压降总和为电流的两倍。因电容向电感支路供电，\(v_C=i'+2i\)。求导时要保留包络导数和余弦导数。

## 结论与核对

\[
v_C(t)=5e^{-t}(\cos2t-2\sin2t)\ \mathrm V
\]

在零点为 5 V，导数为 −25 V/s，满足 \(0.2v_C'=-i\)。题中电压没有通过此检验。

---

[← 上一问](/wiki/basics/signal-processing/paper-17-26/)　[全卷目录](/wiki/basics/signal-processing/paper-17/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-17-28/)
