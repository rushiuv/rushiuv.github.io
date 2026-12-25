{
  "title": "单位 RC 低通对直流与余弦分别做什么",
  "description": "西南交通大学 2021 · 第三题第4小题(2) · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-26/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第三题第4小题(2)

对于下图所示系统，系统 \(H_1\) 的输出 \(y_1(t)\) 为系统 \(H_2\) 中的输入电压，\(y(t)\) 为系统 \(H_2\) 中电容两端的电压。求解下列问题。

（1）求出 \(y_1(t)\)，画出其频谱 \(Y_1(j\omega)\)。

（2）求出 \(y(t)\)。

![题图](/images/signal819/diagrams/26-20.svg)

**本题各问**　[通过抽样函数低通后还剩几条谱线](/wiki/basics/signal-processing/paper-26-20/)　·　**单位 RC 低通对直流与余弦分别做什么**

## 解题过程

**本问**　单位 RC 低通对直流与余弦分别做什么

上级

\[
4\operatorname{Sa}(2t)
\]

 滤波后电压为 \(6+6\cos t\)，接 1 Ω 串联 1 F，从电容取输出。求稳态波形。

**第 1 步**　按原图选定电压极性和电流正方向。在关联参考方向下，电阻、电感、电容分别满足

\[
v_R=Ri_R,\qquad v_L=L\frac{di_L}{dt},\qquad i_C=C\frac{dv_C}{dt}
\]

据节点电流守恒或回路电压守恒消去中间量。非零初值需另行带入。

**第 2 步**　分压关系给 \(H_2=1/(1+j\omega)\)，直流增益为 1，角频率 1 时模为 \(1/\sqrt2\)、相位为负 45°。

**第 3 步**　因此保留直流，余弦分量缩小并滞后。

## 作答

\[
y(t)=6+3\sqrt2\cos(t-\pi/4)
\]

沿用上一级正确归一化后，整体幅度是汇编结果的一半。

---

[← 上一问](/wiki/basics/signal-processing/paper-26-20/)　[全卷目录](/wiki/basics/signal-processing/paper-26/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-26-22/)
