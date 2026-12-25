{
  "title": "怎样区分衰减暂态与直流稳态",
  "description": "海南大学 2021 · 第七题第3小题 · 综合题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-11/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 综合题 · 第七题第3小题

如图所示电路，已知

\[
u_s(t)=\varepsilon(t)
\]

 V，\(i_s(t)=\delta(t)\) A，起始状态 \(u_c(0_-)=1\) V，\(i_L(t)=2\) A。求（1）画出电路的 \(s\) 域模型。（2）求电压 \(u(t)\)。（3）指出输出 \(u(t)\) 中的暂态响应和稳态响应。

![题图](/images/signal819/diagrams/11-27.svg)

**本题各问**　[含初始储能的电路怎样转入复频域](/wiki/basics/signal-processing/paper-11-27/)　·　[节点电压如何出现二重极点](/wiki/basics/signal-processing/paper-11-28/)　·　**怎样区分衰减暂态与直流稳态**

## 解题过程

**本问**　怎样区分衰减暂态与直流稳态

电路在阶跃及冲激作用后，节点电压为 \((1-3t)e^{-t}u(t)\) V。指出暂态和稳态。

**第 1 步**　按原图选定电压极性和电流正方向。在关联参考方向下，电阻、电感、电容分别满足

\[
v_R=Ri_R,\qquad v_L=L\frac{di_L}{dt},\qquad i_C=C\frac{dv_C}{dt}
\]

据节点电流守恒或回路电压守恒消去中间量。非零初值需另行带入。

**第 2 步**　指数衰减快于线性增长，故 \(te^{-t}\) 也趋于零。

**第 3 步**　两个分量都来自负实重极点，没有常量或持续等幅振荡项。

**第 4 步**　电路上看，直流稳态电容开路而电感短路，节点最终接地。

## 作答

暂态是全部 \((1-3t)e^{-t}\)，稳态为 0 V。零交叉发生于三分之一秒，不能把这个瞬间当成已经达到稳态。

---

[← 上一问](/wiki/basics/signal-processing/paper-11-28/)　[全卷目录](/wiki/basics/signal-processing/paper-11/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-11-30/)
