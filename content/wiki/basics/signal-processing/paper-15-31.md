{
  "title": "开关断开前电容电压",
  "description": "陆军工程大学 2021 · 第四题第4小题(1a) · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-15/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第四题第4小题(1a)

如图 10 所示电路，\(t<0\) 时开关一直闭合，电路处于稳定状态，其中激励 \(e(t)=2\) V，当 \(t=0\) 时开关断开。

（1）求电容的起始电压 \(v_C(0_-)\) 和电感的起始电流 \(i_L(0_-)\)。

（2）画出开关断开后，电路的 \(s\) 域等效模型。

（3）求 \(t>0\) 时电阻电压 \(v_R(t)\)。

![题图](/images/signal819/diagrams/15-31.svg)

**本题各问**　**开关断开前电容电压**　·　[开关断开前电感电流](/wiki/basics/signal-processing/paper-15-32/)　·　[带初始储能的串联等效模型](/wiki/basics/signal-processing/paper-15-33/)　·　[二阶开关电路的电阻电压](/wiki/basics/signal-processing/paper-15-34/)

## 解题过程

**本问**　开关断开前电容电压

二伏直流经二欧电阻和一亨电感后，接半法电容与闭合开关控制的二欧并联支路，长时间稳态。求初始电容电压。

**第 1 步**　按原图选定电压极性和电流正方向。在关联参考方向下，电阻、电感、电容分别满足

\[
v_R=Ri_R,\qquad v_L=L\frac{di_L}{dt},\qquad i_C=C\frac{dv_C}{dt}
\]

据节点电流守恒或回路电压守恒消去中间量。非零初值需另行带入。

**第 2 步**　稳态电感电压为零，电容电流为零，剩下两只等值电阻串联分压。

**第 3 步**　电容与第二只电阻并联，故

\[
v_C(0^-)=2\frac2{2+2}=1\ \mathrm V.
\]

## 作答

断开时无冲激电流，右初值也为一伏。电容开路仅表示直流电流零。

---

[← 上一问](/wiki/basics/signal-processing/paper-15-30/)　[全卷目录](/wiki/basics/signal-processing/paper-15/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-15-32/)
