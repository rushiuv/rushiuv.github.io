{
  "title": "含初始储能的电路怎样转入复频域",
  "description": "海南大学 2021 · 第七题第1小题 · 综合题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-11/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 综合题 · 第七题第1小题

如图所示电路，已知

\[
u_s(t)=\varepsilon(t)
\]

 V，\(i_s(t)=\delta(t)\) A，起始状态 \(u_c(0_-)=1\) V，\(i_L(t)=2\) A。求（1）画出电路的 \(s\) 域模型。（2）求电压 \(u(t)\)。（3）指出输出 \(u(t)\) 中的暂态响应和稳态响应。

![题图](/images/signal819/diagrams/11-27.svg)

**本题各问**　**含初始储能的电路怎样转入复频域**　·　[节点电压如何出现二重极点](/wiki/basics/signal-processing/paper-11-28/)　·　[怎样区分衰减暂态与直流稳态](/wiki/basics/signal-processing/paper-11-29/)

## 解题过程

**本问**　含初始储能的电路怎样转入复频域

阶跃电压源串联 1 F 电容接输出节点，电容左正初压 1 V。节点对地并联 0.5 Ω、向上单位冲激电流源及初始向下电流 2 A 的 1 H 电感。求复频域模型。

**第 1 步**　先将初始储能分离成串联电压源。在电流流入电压正端的约定下，单边变换给出

\[
U_L=sLI_L-Li_L(0^-)
\]

\[
U_C=\frac{I_C}{sC}+\frac{u_C(0^-)}s
\]

正负号决定两个初始电压源的极性。

**第 2 步**　电压源换为 \(1/s\)，冲激电流源换为 1。

**第 3 步**　电容按从左向右的电流 \(I_C\) 列式，压降为 \(I_C/s+1/s\)。

**第 4 步**　电感取向下电流，端电压为 \(sI_L-2\)。

![解答图](/images/signal819/diagrams/ans-11-27.svg)

## 作答

电容用阻抗 \(1/s\) 串联左正源 \(1/s\)，电感用阻抗 \(s\) 串联下正源 2。电阻仍为 0.5 Ω，连接关系不变。

---

[← 上一问](/wiki/basics/signal-processing/paper-11-26/)　[全卷目录](/wiki/basics/signal-processing/paper-11/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-11-28/)
