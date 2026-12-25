{
  "title": "零初态接入二伏",
  "description": "天津大学 2021 · 第一题第5小题(2①) · 简答题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-21/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 简答题 · 第一题第5小题(2①)

如图 2 所示，有一 RL 电路，\(i(t)\) 在 A 处达到稳态。\(t=0\) 时，开关由 A 到 B。

（1）\(t>0\) 时，写出 \(i(t)\) 和 \(v_2\) 之间的微分方程，用 \(v_1\) 求解 \(i(0^-)\) 初始条件的值。

（2）利用单边拉普拉斯变换求下列 \(v_1\)、\(v_2\) 对应的 \(i(t)\)。已知 ① 0 V、2 V；② 4 V、0 V；③ 4 V、2 V。

![题图](/images/signal819/diagrams/21-19.svg)

**本题各问**　[RL 换路后列微分方程](/wiki/basics/signal-processing/paper-21-19/)　·　[换路前如何读取电感电流](/wiki/basics/signal-processing/paper-21-20/)　·　**零初态接入二伏**　·　[四安储能电流的自由衰减](/wiki/basics/signal-processing/paper-21-22/)　·　[四伏切到二伏的过渡](/wiki/basics/signal-processing/paper-21-23/)

## 解题过程

**本问**　零初态接入二伏

一欧一亨串联回路，稳态从零伏切到二伏，单边拉氏求电流。

**第 1 步**　按原图选定电压极性和电流正方向。在关联参考方向下，电阻、电感、电容分别满足

\[
v_R=Ri_R,\qquad v_L=L\frac{di_L}{dt},\qquad i_C=C\frac{dv_C}{dt}
\]

据节点电流守恒或回路电压守恒消去中间量。非零初值需另行带入。

**第 2 步**　初值为零，变换 \(i'+i=2\) 得 \((s+1)I=2/s\)。

**第 3 步**　部分分式为 \(2/s-2/(s+1)\)。

## 作答

\[
i=2(1-e^{-t}),\quad t\ge0.
\]

 从零开始以一秒时间常数趋向二安。

---

[← 上一问](/wiki/basics/signal-processing/paper-21-20/)　[全卷目录](/wiki/basics/signal-processing/paper-21/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-21-22/)
