{
  "title": "利用电流连续性检查放电解",
  "description": "南京大学 2021 · 第八题第2小题(a) · 综合题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-17/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 综合题 · 第八题第2小题(a)

如图所示电路，\(t<0\) 时开关位于“1”且已达到稳态，\(t=0\) 时刻开关自“1”转至“2”。

（1）画出 \(t\ge0\) 时的 \(s\) 域等效模型的电路图。

（2）求 \(t\ge0\) 时电流 \(i(t)\) 和电容两端的电压 \(V_C(t)\)。

![题图](/images/signal819/diagrams/17-25.svg)

**本题各问**　[直流源断开后的储能回路模型](/wiki/basics/signal-processing/paper-17-25/)　·　**利用电流连续性检查放电解**　·　[由电感电流反算电容电压](/wiki/basics/signal-processing/paper-17-27/)

## 解题过程

**本问**　利用电流连续性检查放电解

1 H 电感初流向下 5 A，0.2 F 电容上正初压 5 V，串联总电阻 2 Ω，断开外源后求原方向电流。

**第 1 步**　按原图选定电压极性和电流正方向。在关联参考方向下，电阻、电感、电容分别满足

\[
v_R=Ri_R,\qquad v_L=L\frac{di_L}{dt},\qquad i_C=C\frac{dv_C}{dt}
\]

据节点电流守恒或回路电压守恒消去中间量。非零初值需另行带入。

**第 2 步**　沿电感电流方向，\(i'+2i=v_C\)，电容放电满足 \(v_C'=-5i\)。

**第 3 步**　消去电压得 \(i''+2i'+5i=0\)，初始导数为 \(5-10=-5\)。

**第 4 步**　根为 \(-1\pm2j\)。

## 作答

\[
i(t)=5e^{-t}\cos(2t)\ \mathrm A,\quad t\ge0
\]

汇编的电流在零时为 −5 A，与图示初流不连续。按初值直接检查可纠正符号。

---

[← 上一问](/wiki/basics/signal-processing/paper-17-25/)　[全卷目录](/wiki/basics/signal-processing/paper-17/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-17-27/)
