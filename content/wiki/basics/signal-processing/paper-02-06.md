{
  "title": "两级共射电路中的电流并联反馈",
  "description": "北京航空航天大学 2021 · 第二题第1小题 · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-02/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第二题第1小题

放大电路如题二图所示。已知

\[
V_{CC}=12\,\mathrm V,\quad\beta=80
\]

\[
R_{b1}=9\,\mathrm{k\Omega},\quad R_{b2}=3\,\mathrm{k\Omega}
\]

\[
R_{c1}=4\,\mathrm{k\Omega},\quad R_{c2}=2\,\mathrm{k\Omega}
\]

\[
R_{e1}=2.7\,\mathrm{k\Omega},\quad R_{e2}=7.3\,\mathrm{k\Omega}
\]

\[
R_L=2\,\mathrm{k\Omega},\quad R_s=R_f=1\,\mathrm{k\Omega}
\]

设各电容对交流短路。求下列各问。

① 找出该电路的反馈元件，并指出反馈类型。

② 计算电路主反馈的反馈系数。

③ 计算深度负反馈条件下的 \(\dot A_{vfs}\)。

![题图](/images/signal819/diagrams/02-06.svg)

**本题各问**　**两级共射电路中的电流并联反馈**　·　[反馈电流应除以哪一路电流](/wiki/basics/signal-processing/paper-02-07/)　·　[深负反馈下如何换算源电压增益](/wiki/basics/signal-processing/paper-02-08/)

配套答案未收录模拟电路部分，以下为独立推导。

## 解题过程

**本问**　两级共射电路中的电流并联反馈

两级共射直耦。第一级发射极电阻被电容旁路，第二级发射极通过串联的 \(R_f,C_f\) 接回第一级基极。交流时电容视为短路，辨认反馈。

**第 1 步**　分别检验输出取样和输入混合。对交流小信号把负载端短路，第二级发射极电流仍能在发射极电阻上产生电压。再看反馈支路回到第一级的哪个节点：它与信号源支路在基极汇合，节点上相加的是电流。

**第 2 步**　第一级基极电位升高会拉低其集电极电位，从而使第二级发射极电位下降，反馈支路便从输入节点吸走电流，抑制最初变化。

**第 3 步**　输出取自第二级集电极，反馈却检测发射极电流，即使输出交流短接仍能取样。

## 作答

主环路由第二级发射极网络及 \(R_f,C_f\) 构成交流电流并联负反馈。第二级未旁路的 \(R_{e2}\) 还形成局部电流串联负反馈。第一级发射极电阻在直流下仍有稳定偏置的作用。

---

[← 上一问](/wiki/basics/signal-processing/paper-02-05/)　[全卷目录](/wiki/basics/signal-processing/paper-02/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-02-07/)
