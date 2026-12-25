{
  "title": "四安储能电流的自由衰减",
  "description": "天津大学 2021 · 第一题第5小题(2②) · 简答题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-21/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 简答题 · 第一题第5小题(2②)

如图 2 所示，有一 RL 电路，\(i(t)\) 在 A 处达到稳态。\(t=0\) 时，开关由 A 到 B。

（1）\(t>0\) 时，写出 \(i(t)\) 和 \(v_2\) 之间的微分方程，用 \(v_1\) 求解 \(i(0^-)\) 初始条件的值。

（2）利用单边拉普拉斯变换求下列 \(v_1\)、\(v_2\) 对应的 \(i(t)\)。已知 ① 0 V、2 V；② 4 V、0 V；③ 4 V、2 V。

![题图](/images/signal819/diagrams/21-19.svg)

**本题各问**　[RL 换路后列微分方程](/wiki/basics/signal-processing/paper-21-19/)　·　[换路前如何读取电感电流](/wiki/basics/signal-processing/paper-21-20/)　·　[零初态接入二伏](/wiki/basics/signal-processing/paper-21-21/)　·　**四安储能电流的自由衰减**　·　[四伏切到二伏的过渡](/wiki/basics/signal-processing/paper-21-23/)

## 解题过程

**本问**　四安储能电流的自由衰减

一欧一亨串联回路稳态从四伏切换至零伏，求电流。

**第 1 步**　切换后应用基尔霍夫电压定律。

\[
Li'(t)+Ri(t)=0,\qquad i(0^+)=4
\]

把电阻和电感各取 1，得到导数等于电流的相反数，时间常数是一秒。

**第 2 步**　换路前电流四安，之后没有外加电压。

**第 3 步**　单边变换导数得 \(sI-4\)，所以 \((s+1)I=4\)。

## 作答

\[
i=4e^{-t},\quad t\ge0.
\]

 能量在电阻中消耗，最终电流归零。

---

[← 上一问](/wiki/basics/signal-processing/paper-21-21/)　[全卷目录](/wiki/basics/signal-processing/paper-21/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-21-23/)
