{
  "title": "并联谐振支路的分压函数",
  "description": "华北电力大学 2021 · 第四题第4小题(1) · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-12/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第四题第4小题(1)

电路如图所示。

（1）写出电压转移函数

\[
H(s)=\frac{V_0(s)}{E(s)}
\]

（2）若激励信号

\[
e(t)=\cos(2t)\varepsilon(t)
\]

为使响应中不存在正弦稳态分量，求 \(LC\) 约束。

（3）若 \(R=1\,\Omega\)，\(L=1\) H，按第（2）问条件，求 \(v_0(t)\)。

![题图](/images/signal819/diagrams/12-37.svg)

**本题各问**　**并联谐振支路的分压函数**　·　[怎样消除二弧度每秒的稳态分量](/wiki/basics/signal-processing/paper-12-38/)　·　[陷波后的启动瞬态](/wiki/basics/signal-processing/paper-12-39/)

## 解题过程

**本问**　并联谐振支路的分压函数

电感和电容并联后串接电阻 \(R\)，输出取电阻两端。求零状态电压传递函数。

**第 1 步**　按原图选定电压极性和电流正方向。在关联参考方向下，电阻、电感、电容分别满足

\[
v_R=Ri_R,\qquad v_L=L\frac{di_L}{dt},\qquad i_C=C\frac{dv_C}{dt}
\]

据节点电流守恒或回路电压守恒消去中间量。非零初值需另行带入。

**第 2 步**　并联导纳为 \(1/(sL)+sC\)，故阻抗为 \(sL/(1+s^2LC)\)。

**第 3 步**　电阻分压 \(H=R/(R+Z)\)，整理得

\[
H=\frac{s^2+1/(LC)}{s^2+s/(RC)+1/(LC)}.
\]

## 作答

直流时电感近似短路，高频时电容近似短路，两端增益都趋于一，中间存在陷波。

---

[← 上一问](/wiki/basics/signal-processing/paper-12-36/)　[全卷目录](/wiki/basics/signal-processing/paper-12/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-12-38/)
