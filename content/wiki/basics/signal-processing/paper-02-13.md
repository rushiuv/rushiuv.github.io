{
  "title": "积分器输出为何必须说明初值",
  "description": "北京航空航天大学 2021 · 第三题第3小题 · 设计题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-02/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 设计题 · 第三题第3小题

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

**本题各问**　[运放平衡电阻怎样选取](/wiki/basics/signal-processing/paper-02-09/)　·　[反相加法器的两路权重](/wiki/basics/signal-processing/paper-02-10/)　·　[同相级为何多出单位增益](/wiki/basics/signal-processing/paper-02-11/)　·　[四只相同电阻构成的减法器](/wiki/basics/signal-processing/paper-02-12/)　·　**积分器输出为何必须说明初值**　·　[根据电容标注判断输出起点](/wiki/basics/signal-processing/paper-02-14/)

配套答案未收录模拟电路部分，以下为独立推导。

## 解题过程

**本问**　积分器输出为何必须说明初值

第三路输出 0.2 V 经 100 kΩ 输入反相积分器，反馈电容 1 μF，求输出随时间的表达式。

**第 1 步**　计算偏置补偿电阻时，先把独立电压源置零，再从各运放输入端向外看。理想运放两输入端近似等电位，但不相连，电阻不能跨过虚短节点直接合并。第一路应计算

\[
R_1^{-1}=1/4+1/6+1/24
\]

这里电阻统一用千欧表示。

**第 2 步**　反相节点为虚地，所以输入电流为 2 μA。

**第 3 步**　它全部流入反馈电容，使左端相对右端的电压增加，右端输出因此下降。

**第 4 步**

\[
U_{o4}(t)=U_{o4}(0)-\frac{1}{RC}\int_0^t U_{o3}(v)\,dv
\]

## 作答

时间用秒，输出用伏，得到

\[
U_{o4}(t)=U_{o4}(0)-2t
\]

若从零初值开始才是 \(-2t\)，单独给出恒定输入不能决定初始电压。

---

[← 上一问](/wiki/basics/signal-processing/paper-02-12/)　[全卷目录](/wiki/basics/signal-processing/paper-02/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-02-14/)
