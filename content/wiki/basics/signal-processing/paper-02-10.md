{
  "title": "反相加法器的两路权重",
  "description": "北京航空航天大学 2021 · 第三题第2小题(a) · 设计题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-02/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 设计题 · 第三题第2小题(a)

已知理想运放电路如题三图所示。

\[
R_{11}=4\,\mathrm{k\Omega},\quad R_{12}=R_{21}=6\,\mathrm{k\Omega}
\]

\[
R_{13}=R_{22}=24\,\mathrm{k\Omega}
\]

\[
R_{31}=R_{32}=R_{33}=R_{34}=10\,\mathrm{k\Omega}
\]

\[
R_{41}=100\,\mathrm{k\Omega},\quad C=1\,\mathrm{\mu F}
\]

求下列各问。

① 电阻 \(R_1\)、\(R_2\)、\(R_3\) 应选多大？

② 求输出电压 \(U_{o1}\)、\(U_{o2}\) 和 \(U_{o3}\) 的表达式。当

\[
U_{i1}=0.6\,\mathrm V
\]

、

\[
U_{i2}=0.4\,\mathrm V
\]

、\(U_{i3}=-1\,\mathrm V\) 时，求三个输出电压的值。

③ 计算输出电压 \(U_{o4}\) 的表达式及值。

④ 设电容 \(C\) 初始电压为 2 V，求使 \(U_{o4}=-8\,\mathrm V\) 所需的时间 \(t\)。

![题图](/images/signal819/diagrams/02-09.svg)

**本题各问**　[运放平衡电阻怎样选取](/wiki/basics/signal-processing/paper-02-09/)　·　**反相加法器的两路权重**　·　[同相级为何多出单位增益](/wiki/basics/signal-processing/paper-02-11/)　·　[四只相同电阻构成的减法器](/wiki/basics/signal-processing/paper-02-12/)　·　[积分器输出为何必须说明初值](/wiki/basics/signal-processing/paper-02-13/)　·　[根据电容标注判断输出起点](/wiki/basics/signal-processing/paper-02-14/)

配套答案未收录模拟电路部分，以下为独立推导。

## 解题过程

**本问**　反相加法器的两路权重

理想反相加法器两路输入 \(U_{i1}=0.6\) V、\(U_{i2}=0.4\) V，分别经 4、6 kΩ 接反相端，反馈为 24 kΩ，同相端接地。求第一路输出。

**第 1 步**　计算偏置补偿电阻时，先把独立电压源置零，再从各运放输入端向外看。理想运放两输入端近似等电位，但不相连，电阻不能跨过虚短节点直接合并。第一路应计算

\[
R_1^{-1}=1/4+1/6+1/24
\]

这里电阻统一用千欧表示。

**第 2 步**　负反馈使反相端近似零电位，两个输入各自通过电阻产生电流。

**第 3 步**　运放输入不吸收电流，所以两路电流都经过反馈电阻。

**第 4 步**

\[
U_{o1}=-24(U_{i1}/4+U_{i2}/6)
\]

## 作答

输出为 \(-6(0.6)-4(0.4)=-5.2\) V。阻值较小的输入支路权重更大，正输入引起负输出。

---

[← 上一问](/wiki/basics/signal-processing/paper-02-09/)　[全卷目录](/wiki/basics/signal-processing/paper-02/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-02-11/)
