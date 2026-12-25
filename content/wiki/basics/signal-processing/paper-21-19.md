{
  "title": "RL 换路后列微分方程",
  "description": "天津大学 2021 · 第一题第5小题(1a) · 简答题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-21/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 简答题 · 第一题第5小题(1a)

如图 2 所示，有一 RL 电路，\(i(t)\) 在 A 处达到稳态。\(t=0\) 时，开关由 A 到 B。

（1）\(t>0\) 时，写出 \(i(t)\) 和 \(v_2\) 之间的微分方程，用 \(v_1\) 求解 \(i(0^-)\) 初始条件的值。

（2）利用单边拉普拉斯变换求下列 \(v_1\)、\(v_2\) 对应的 \(i(t)\)。已知 ① 0 V、2 V；② 4 V、0 V；③ 4 V、2 V。

![题图](/images/signal819/diagrams/21-19.svg)

**本题各问**　**RL 换路后列微分方程**　·　[换路前如何读取电感电流](/wiki/basics/signal-processing/paper-21-20/)　·　[零初态接入二伏](/wiki/basics/signal-processing/paper-21-21/)　·　[四安储能电流的自由衰减](/wiki/basics/signal-processing/paper-21-22/)　·　[四伏切到二伏的过渡](/wiki/basics/signal-processing/paper-21-23/)

## 解题过程

**本问**　RL 换路后列微分方程

一欧电阻与一亨电感串联，开关从电源 \(v_1\) 切换到 \(v_2\)，写正时间方程。

**第 1 步**　把一次微分记成 \(D\)，将输出项和输入项分别合并成算子多项式。

\[
P(D)y=Q(D)x
\]

在零初始条件下可把 \(D\) 替换为 \(s\)，系统函数为 \(Q(s)/P(s)\)。有初值时还要另外求初态引起的响应。

**第 2 步**　沿电源驱动方向列回路电压，电阻压降为 \(Ri\)，电感压降为 \(Ldi/dt\)。

**第 3 步**　代入数值得

\[
i'+i=v_2.
\]

## 作答

时间常数 \(L/R=1\) 秒。换路前的电源仅通过初值影响后续波形。

---

[← 上一问](/wiki/basics/signal-processing/paper-21-18/)　[全卷目录](/wiki/basics/signal-processing/paper-21/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-21-20/)
