{
  "title": "三角低通留下锯齿波的哪些分量",
  "description": "东北大学 2020 · 第四题第2小题 · 应用题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-06/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 应用题 · 第四题第2小题

系统关系如图（a），系统函数 \(H(\omega)\) 如图（b），且 \(\varphi(\omega)=0\)，输入信号 \(f(t)\) 波形如图（c）所示。求系统的零状态响应。

![题图](/images/signal819/diagrams/06-23.svg)

## 解题过程

周期一秒的锯齿每周期从零线性升到 \(A\) 后复位。零相位三角频响峰值二，在 \(\pm4\pi\) 降为零，外侧为零。求零状态响应。

**第 1 步**　周期为一秒，谐波间隔为 \(2\pi\)。三角形在零频处高 2，在第一对谐波处高 1，到第二对已降到零。只需求直流项和一次谐波系数。

\[
c_0=\int_0^1 At\,dt=A/2
\]

**第 2 步**　在一周期内对 \(At\) 作级数积分，均值为 \(A/2\)，非零次分部积分得 \(C_k=jA/(2\pi k)\)。

**第 3 步**　各谱线间距 \(2\pi\)，直流乘二，正负基波乘一，二次及以上被抑制。

## 作答

\[
y=A-\frac A\pi\sin(2\pi t).
\]

 图未标峰值，若按单位峰值取 \(A=1\)。对锯齿求导再积分会丢失均值，必须从原波形补回。

---

[← 上一问](/wiki/basics/signal-processing/paper-06-22/)　[全卷目录](/wiki/basics/signal-processing/paper-06/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-06-24/)
