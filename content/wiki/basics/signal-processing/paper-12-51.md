{
  "title": "电阻电压中的直接输入项",
  "description": "华北电力大学 2021 · 第四题第7小题(2) · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-12/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第四题第7小题(2)

列写下图电路的状态方程和以电阻 \(R_1\)、\(R_2\) 两端电压为输出量的输出方程。

![题图](/images/signal819/diagrams/12-50.svg)

**本题各问**　[从两个储能元件建立状态方程](/wiki/basics/signal-processing/paper-12-50/)　·　**电阻电压中的直接输入项**

## 解题过程

**本问**　电阻电压中的直接输入项

一欧左电阻电流从下向上流向电感，电阻电压取上正。中央一欧电阻从节点接地，节点经左正右负的电容接电源 \(u_{s2}\)，写两个电阻输出。

**第 1 步**　按原图选定电压极性和电流正方向。在关联参考方向下，电阻、电感、电容分别满足

\[
v_R=Ri_R,\qquad v_L=L\frac{di_L}{dt},\qquad i_C=C\frac{dv_C}{dt}
\]

据节点电流守恒或回路电压守恒消去中间量。非零初值需另行带入。

**第 2 步**　左电阻参考电压与电流为非关联方向，故乘阻值时加负号。

**第 3 步**　中央电阻上端电位等于电源上端电位加电容电压，下端接地。

## 作答

\[
u_{R1}=-i_L,\qquad u_{R2}=u_c+u_{s2}.
\]

 第二路对右电源存在直接通路，不能只写状态项。

---

[← 上一问](/wiki/basics/signal-processing/paper-12-50/)　[全卷目录](/wiki/basics/signal-processing/paper-12/)　[多校试题](/wiki/basics/signal-processing/papers/)
