{
  "title": "用直流增益识别电路数据矛盾",
  "description": "东北大学 2020 · 第三题第4小题 · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-06/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第三题第4小题

如图电路所示，\(R=2\,\Omega\)，

\[
\frac{U_2(s)}{U_1(s)}=\frac2{3s^2+2s+1}
\]

求 \(L\)、\(C\) 的值。

![题图](/images/signal819/diagrams/06-18.svg)

## 解题过程

电感串联后接电容与 \(2\,\Omega\) 电阻并联，输出取电阻两端。给定

\[
U_2/U_1=2/(3s^2+2s+1)
\]

求电感和电容。

**第 1 步**　按原图选定电压极性和电流正方向。在关联参考方向下，电阻、电感、电容分别满足

\[
v_R=Ri_R,\qquad v_L=L\frac{di_L}{dt},\qquad i_C=C\frac{dv_C}{dt}
\]

据节点电流守恒或回路电压守恒消去中间量。非零初值需另行带入。

**第 2 步**　并联阻抗为 \(R/(1+sRC)\)，分压得到

\[
H=\frac{R}{RLCs^2+Ls+R}.
\]

 直流时电感短路、电容开路。

**第 3 步**　增益必为一，但题面给二，所以按原式无解。

## 作答

若按汇编将常数项改为二，比较一次项有 \(L=2\,\mathrm H\)，再由 \(2LC=3\) 得 \(C=3/4\,\mathrm F\)。此为修订条件下的解。

---

[← 上一问](/wiki/basics/signal-processing/paper-06-17/)　[全卷目录](/wiki/basics/signal-processing/paper-06/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-06-19/)
