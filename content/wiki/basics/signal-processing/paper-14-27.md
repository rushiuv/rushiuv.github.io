{
  "title": "电荷重分配后的电阻电压",
  "description": "昆明理工大学 2021 · 第四题第4小题(2a) · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-14/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第四题第4小题(2a)

如下图所示电路，已知 \(C_1=1\) F，\(C_2=2\) F，\(R=1\,\Omega\)，若 \(C_1\) 上的初始电压为 \(u_c(0_-)=U_0\)，若 \(C_2\) 上的初始电压为零。当 \(t=0\) 时开关 S 闭合。

（1）画出 \(t>0\) 时电路的 \(s\) 域模型。

（2）求 \(i(t)\) 和 \(u_R(t)\)。

![题图](/images/signal819/diagrams/14-26.svg)

**本题各问**　[带初始电压的两只电容并联](/wiki/basics/signal-processing/paper-14-26/)　·　**电荷重分配后的电阻电压**　·　[理想开关闭合时的冲激电流](/wiki/basics/signal-processing/paper-14-28/)

## 解题过程

**本问**　电荷重分配后的电阻电压

1 F 电容原有电压 \(U_0\)，闭合后与空的 2 F 电容和 1 Ω 电阻并联，求电阻电压。

**第 1 步**　按原图选定电压极性和电流正方向。在关联参考方向下，电阻、电感、电容分别满足

\[
v_R=Ri_R,\qquad v_L=L\frac{di_L}{dt},\qquad i_C=C\frac{dv_C}{dt}
\]

据节点电流守恒或回路电压守恒消去中间量。非零初值需另行带入。

**第 2 步**　闭合瞬间电阻不能在零时长内带走有限电荷。

**第 3 步**　总电荷 \(U_0\) 由 3 F 电容共享，故初压降至 \(U_0/3\)。

**第 4 步**　随后以时间常数 3 秒自然放电。

## 作答

\[
u_R(t)=\frac{U_0}3e^{-t/3},\quad t>0
\]

初始值来自电荷守恒，不能假定两只理想电容各自保持原电压。

---

[← 上一问](/wiki/basics/signal-processing/paper-14-26/)　[全卷目录](/wiki/basics/signal-processing/paper-14/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-14-28/)
