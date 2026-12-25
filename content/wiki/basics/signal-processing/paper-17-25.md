{
  "title": "直流源断开后的储能回路模型",
  "description": "南京大学 2021 · 第八题第1小题 · 综合题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-17/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 综合题 · 第八题第1小题

如图所示电路，\(t<0\) 时开关位于“1”且已达到稳态，\(t=0\) 时刻开关自“1”转至“2”。

（1）画出 \(t\ge0\) 时的 \(s\) 域等效模型的电路图。

（2）求 \(t\ge0\) 时电流 \(i(t)\) 和电容两端的电压 \(V_C(t)\)。

![题图](/images/signal819/diagrams/17-25.svg)

**本题各问**　**直流源断开后的储能回路模型**　·　[利用电流连续性检查放电解](/wiki/basics/signal-processing/paper-17-26/)　·　[由电感电流反算电容电压](/wiki/basics/signal-processing/paper-17-27/)

## 解题过程

**本问**　直流源断开后的储能回路模型

5 V 电源长期并接两支路，第一支路 1 Ω 串 0.2 F，第二支路 1 H 串 1 Ω。零时断开电源，电感支路向下为正。画复频域模型。

**第 1 步**　按原图选定电压极性和电流正方向。在关联参考方向下，电阻、电感、电容分别满足

\[
v_R=Ri_R,\qquad v_L=L\frac{di_L}{dt},\qquad i_C=C\frac{dv_C}{dt}
\]

据节点电流守恒或回路电压守恒消去中间量。非零初值需另行带入。

**第 2 步**　稳态时电容开路，因此原电压 5 V；

**第 3 步**　电感短路，初始向下电流 5 A。断开电源后两支路围成闭合回路。

**第 4 步**　电容阻抗为 \(5/s\)，串联上正初压源 \(5/s\)。

**第 5 步**　电感向下压降为 \(sI-5\)，等效源下正。

![解答图](/images/signal819/diagrams/ans-17-25.svg)

## 作答

绕回路有

\[
(s+2+5/s)I=5+5/s
\]

初值源符号应使高频极限 \(sI\to5\)，保证电感电流连续。

---

[← 上一问](/wiki/basics/signal-processing/paper-17-24/)　[全卷目录](/wiki/basics/signal-processing/paper-17/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-17-26/)
