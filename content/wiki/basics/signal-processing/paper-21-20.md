{
  "title": "换路前如何读取电感电流",
  "description": "天津大学 2021 · 第一题第5小题(1b) · 简答题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-21/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 简答题 · 第一题第5小题(1b)

如图 2 所示，有一 RL 电路，\(i(t)\) 在 A 处达到稳态。\(t=0\) 时，开关由 A 到 B。

（1）\(t>0\) 时，写出 \(i(t)\) 和 \(v_2\) 之间的微分方程，用 \(v_1\) 求解 \(i(0^-)\) 初始条件的值。

（2）利用单边拉普拉斯变换求下列 \(v_1\)、\(v_2\) 对应的 \(i(t)\)。已知 ① 0 V、2 V；② 4 V、0 V；③ 4 V、2 V。

![题图](/images/signal819/diagrams/21-19.svg)

**本题各问**　[RL 换路后列微分方程](/wiki/basics/signal-processing/paper-21-19/)　·　**换路前如何读取电感电流**　·　[零初态接入二伏](/wiki/basics/signal-processing/paper-21-21/)　·　[四安储能电流的自由衰减](/wiki/basics/signal-processing/paper-21-22/)　·　[四伏切到二伏的过渡](/wiki/basics/signal-processing/paper-21-23/)

## 解题过程

**本问**　换路前如何读取电感电流

一欧电阻和一亨电感与直流 \(v_1\) 串联已达稳态，求切换前初始电流。

**第 1 步**　稳态条件是电流导数为零，故回路方程简化为

\[
v_1=Ri(0^-)+L\,i'(0^-)=Ri(0^-)
\]

分母是 1 欧，结果的单位是安培。

**第 2 步**　稳态电流不再变化，因此电感压降为零，全部电源电压加在电阻上。

**第 3 步**

\[
i(0^-)=v_1/R.
\]

## 作答

以伏与欧代入，电流安培数等于 \(v_1\) 的伏特数。无冲激电压时切换瞬间电流连续。

---

[← 上一问](/wiki/basics/signal-processing/paper-21-19/)　[全卷目录](/wiki/basics/signal-processing/paper-21/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-21-21/)
