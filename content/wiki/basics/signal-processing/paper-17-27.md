{
  "title": "由电感电流反算电容电压",
  "description": "南京大学 2021 · 第八题第2小题(b) · 综合题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-17/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 综合题 · 第八题第2小题(b)

如图所示电路，\(t<0\) 时开关位于“1”且已达到稳态，\(t=0\) 时刻开关自“1”转至“2”。

（1）画出 \(t\ge0\) 时的 \(s\) 域等效模型的电路图。

（2）求 \(t\ge0\) 时电流 \(i(t)\) 和电容两端的电压 \(V_C(t)\)。

![题图](/images/signal819/diagrams/17-25.svg)

**本题各问**　[直流源断开后的储能回路模型](/wiki/basics/signal-processing/paper-17-25/)　·　[利用电流连续性检查放电解](/wiki/basics/signal-processing/paper-17-26/)　·　**由电感电流反算电容电压**

## 解题过程

**本问**　由电感电流反算电容电压

放电回路含 1 H、0.2 F 和总阻值 2 Ω。电感向下电流 \(5e^{-t}\cos2t\) A，求上端为正的电容电压。

**第 1 步**　按原图选定电压极性和电流正方向。在关联参考方向下，电阻、电感、电容分别满足

\[
v_R=Ri_R,\qquad v_L=L\frac{di_L}{dt},\qquad i_C=C\frac{dv_C}{dt}
\]

据节点电流守恒或回路电压守恒消去中间量。非零初值需另行带入。

**第 2 步**　电感端压为电流导数，两只电阻压降总和为电流的两倍。

**第 3 步**　因电容向电感支路供电，\(v_C=i'+2i\)。

**第 4 步**　求导时要保留包络导数和余弦导数。

## 作答

\[
v_C(t)=5e^{-t}(\cos2t-2\sin2t)\ \mathrm V
\]

在零点为 5 V，导数为 −25 V/s，满足 \(0.2v_C'=-i\)。汇编电压没有通过此检验。

---

[← 上一问](/wiki/basics/signal-processing/paper-17-26/)　[全卷目录](/wiki/basics/signal-processing/paper-17/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-17-28/)
