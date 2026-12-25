{
  "title": "陷波后的启动瞬态",
  "description": "华北电力大学 2021 · 第四题第4小题(3) · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-12/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第四题第4小题(3)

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

**本题各问**　[并联谐振支路的分压函数](/wiki/basics/signal-processing/paper-12-37/)　·　[怎样消除二弧度每秒的稳态分量](/wiki/basics/signal-processing/paper-12-38/)　·　**陷波后的启动瞬态**

## 解题过程

**本问**　陷波后的启动瞬态

并联 LC 串联电阻，

\[
R=1\,\Omega,L=1\,\mathrm H
\]

按 \(LC=1/4\) 设计，输入 \(\cos(2t)u(t)\)，求电阻电压。

**第 1 步**　无初始储能时并联电感电容的阻抗为

\[
Z_p(s)=\frac{sL}{1+s^2LC}
\]

与电阻串联后，电阻输出的分压比为 \(R/(R+Z_p)\)。在并联谐振点，稳态分压和刚接通时的响应要分开求。

**第 2 步**　由条件得 \(C=1/4\,\mathrm F\)。

**第 3 步**　将 \(H=(s^2+4)/(s+2)^2\) 与 \(s/(s^2+4)\) 相乘，正弦极点抵消。

**第 4 步**

\[
V_0=\frac1{s+2}-\frac2{(s+2)^2}.
\]

## 作答

\[
v_0=(1-2t)e^{-2t}u(t).
\]

 初始值一，半秒过零，最终衰减到零。重极点产生时间因子。

---

[← 上一问](/wiki/basics/signal-processing/paper-12-38/)　[全卷目录](/wiki/basics/signal-processing/paper-12/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-12-40/)
