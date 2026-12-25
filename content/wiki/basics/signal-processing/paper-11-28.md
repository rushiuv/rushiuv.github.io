{
  "title": "节点电压如何出现二重极点",
  "description": "海南大学 2021 · 第七题第2小题 · 综合题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-11/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 综合题 · 第七题第2小题

如图所示电路，已知

\[
u_s(t)=\varepsilon(t)
\]

 V，\(i_s(t)=\delta(t)\) A，起始状态 \(u_c(0_-)=1\) V，\(i_L(t)=2\) A。求（1）画出电路的 \(s\) 域模型。（2）求电压 \(u(t)\)。（3）指出输出 \(u(t)\) 中的暂态响应和稳态响应。

![题图](/images/signal819/diagrams/11-27.svg)

**本题各问**　[含初始储能的电路怎样转入复频域](/wiki/basics/signal-processing/paper-11-27/)　·　**节点电压如何出现二重极点**　·　[怎样区分衰减暂态与直流稳态](/wiki/basics/signal-processing/paper-11-29/)

## 解题过程

**本问**　节点电压如何出现二重极点

阶跃源经初压 1 V 的 1 F 电容接节点；对地并联 0.5 Ω 电阻、初流 2 A 的 1 H 电感和向上单位冲激电流源。求节点电压。

**第 1 步**　按原图选定电压极性和电流正方向。在关联参考方向下，电阻、电感、电容分别满足

\[
v_R=Ri_R,\qquad v_L=L\frac{di_L}{dt},\qquad i_C=C\frac{dv_C}{dt}
\]

据节点电流守恒或回路电压守恒消去中间量。非零初值需另行带入。

**第 2 步**　源电压与电容初值在复频域相抵，故左侧流入电流 \(I_C=-sU\)。

**第 3 步**　电阻电流为 \(2U\)，电感电流为 \((U+2)/s\)。

**第 4 步**　由节点电流守恒得 \(-sU+1=2U+(U+2)/s\)。

## 作答

\[
U=\frac{s-2}{(s+1)^2}=\frac1{s+1}-\frac3{(s+1)^2}
\]

所以电压为 \((1-3t)e^{-t}u(t)\) V。二重极点给出额外的时间因子。

---

[← 上一问](/wiki/basics/signal-processing/paper-11-27/)　[全卷目录](/wiki/basics/signal-processing/paper-11/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-11-29/)
