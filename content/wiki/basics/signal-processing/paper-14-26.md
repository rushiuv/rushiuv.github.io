{
  "title": "带初始电压的两只电容并联",
  "description": "昆明理工大学 2021 · 第四题第4小题(1) · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-14/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第四题第4小题(1)

如下图所示电路，已知 \(C_1=1\) F，\(C_2=2\) F，\(R=1\,\Omega\)，若 \(C_1\) 上的初始电压为 \(u_c(0_-)=U_0\)，若 \(C_2\) 上的初始电压为零。当 \(t=0\) 时开关 S 闭合。

（1）画出 \(t>0\) 时电路的 \(s\) 域模型。

（2）求 \(i(t)\) 和 \(u_R(t)\)。

![题图](/images/signal819/diagrams/14-26.svg)

**本题各问**　**带初始电压的两只电容并联**　·　[电荷重分配后的电阻电压](/wiki/basics/signal-processing/paper-14-27/)　·　[理想开关闭合时的冲激电流](/wiki/basics/signal-processing/paper-14-28/)

## 解题过程

**本问**　带初始电压的两只电容并联

1 F 电容初压 \(U_0\)，与初压零的 2 F 电容、1 Ω 电阻在零时并联。画复频域模型。

**第 1 步**　按原图选定电压极性和电流正方向。在关联参考方向下，电阻、电感、电容分别满足

\[
v_R=Ri_R,\qquad v_L=L\frac{di_L}{dt},\qquad i_C=C\frac{dv_C}{dt}
\]

据节点电流守恒或回路电压守恒消去中间量。非零初值需另行带入。

**第 2 步**　初压电容可表示为阻抗 \(1/s\) 串联上正下负的电压源 \(U_0/s\)，未充电电容直接用 \(1/(2s)\)，电阻保持 1 Ω。

**第 3 步**　三支路接在同一对节点。

![解答图](/images/signal819/diagrams/ans-14-26.svg)

## 作答

记第一电容向右送出的电流为 \(I\)，公共电压为 \(U\)，则 \(U=U_0/s-I/s\)，同时 \(I=(2s+1)U\)。

---

[← 上一问](/wiki/basics/signal-processing/paper-14-25/)　[全卷目录](/wiki/basics/signal-processing/paper-14/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-14-27/)
