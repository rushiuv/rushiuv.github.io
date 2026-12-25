{
  "title": "理想开关闭合时的冲激电流",
  "description": "昆明理工大学 2021 · 第四题第4小题(2b) · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-14/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第四题第4小题(2b)

如下图所示电路，已知 \(C_1=1\) F，\(C_2=2\) F，\(R=1\,\Omega\)，若 \(C_1\) 上的初始电压为 \(u_c(0_-)=U_0\)，若 \(C_2\) 上的初始电压为零。当 \(t=0\) 时开关 S 闭合。

（1）画出 \(t>0\) 时电路的 \(s\) 域模型。

（2）求 \(i(t)\) 和 \(u_R(t)\)。

![题图](/images/signal819/diagrams/14-26.svg)

**本题各问**　[带初始电压的两只电容并联](/wiki/basics/signal-processing/paper-14-26/)　·　[电荷重分配后的电阻电压](/wiki/basics/signal-processing/paper-14-27/)　·　**理想开关闭合时的冲激电流**

## 解题过程

**本问**　理想开关闭合时的冲激电流

1 F 电容初压 \(U_0\)，向 2 F 空电容及 1 Ω 并联负载送电，公共电压为 \((U_0/3)e^{-t/3}\)。求开关电流。

**第 1 步**　按原图选定电压极性和电流正方向。在关联参考方向下，电阻、电感、电容分别满足

\[
v_R=Ri_R,\qquad v_L=L\frac{di_L}{dt},\qquad i_C=C\frac{dv_C}{dt}
\]

据节点电流守恒或回路电压守恒消去中间量。非零初值需另行带入。

**第 2 步**　原电容电压从 \(U_0\) 跳到 \(U_0/3\)，丢失电荷 \(2U_0/3\)，因此存在这个面积的正向冲激。

**第 3 步**　其后流出电流为负的电压导数乘 1 F。

## 作答

\[
i(t)=\tfrac{2U_0}3\delta(t)+\tfrac{U_0}9e^{-t/3}u(t)
\]

严格在 \(t>0\) 时只剩第二项。两项面积之和为原有电荷。

---

[← 上一问](/wiki/basics/signal-processing/paper-14-27/)　[全卷目录](/wiki/basics/signal-processing/paper-14/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-14-29/)
