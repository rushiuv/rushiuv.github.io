{
  "title": "先识别元件再求斜坡响应",
  "description": "福州大学 2021 · 第六题 · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-07/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第六题

已知电路如图所示，系统输入 \(e(t)\) 如图，系统的初始状态为 0，求解电感两端的电压 \(V(t)\)。

![题图](/images/signal819/diagrams/07-18.svg)

## 解题过程

题中文字称电容，图中实际为 \(0.3\) H 电感。按图取输入 \(0\le t\le1\) 时 \(e=2(1-t)\)、其他时刻零。串联二欧后并接二欧与五欧串电感支路，零初态，求电感上端对地电压。

**第 1 步**　按原图选定电压极性和电流正方向。在关联参考方向下，电阻、电感、电容分别满足

\[
v_R=Ri_R,\qquad v_L=L\frac{di_L}{dt},\qquad i_C=C\frac{dv_C}{dt}
\]

据节点电流守恒或回路电压守恒消去中间量。非零初值需另行带入。

**第 2 步**　左侧戴维南等效电压为输入一半，内阻一欧，加上五欧得六欧，故 \(H(s)=s/[2(s+20)]\)。

**第 3 步**　输入在原点跳升二，导数含冲激，

\[
sE(s)=2-2(1-e^{-s})/s
\]

**第 4 步**　令

\[
g(t)=(1-e^{-20t})u(t)/20
\]

分别反变换。

**第 5 步**

\[
v(t)=e^{-20t}u(t)-g(t)+g(t-1)
\]

## 作答

初始电流不能突变，故 \(v(0^+)=1\) V。忽略初始跳变会漏掉首项。图上没有电容参数，不能另求电容电压。

---

[← 上一问](/wiki/basics/signal-processing/paper-07-17/)　[全卷目录](/wiki/basics/signal-processing/paper-07/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-07-19/)
