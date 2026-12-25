{
  "title": "深负反馈下如何换算源电压增益",
  "description": "北京航空航天大学 2021 · 第二题第3小题 · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-02/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第二题第3小题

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

**本题各问**　[两级共射电路中的电流并联反馈](/wiki/basics/signal-processing/paper-02-06/)　·　[反馈电流应除以哪一路电流](/wiki/basics/signal-processing/paper-02-07/)　·　**深负反馈下如何换算源电压增益**

配套答案未收录模拟电路部分，以下为独立推导。

## 解题过程

**本问**　深负反馈下如何换算源电压增益

两级共射电流并联反馈，源电阻和反馈电阻均 1 kΩ，末级发射极电阻 7.3 kΩ，集电极电阻与负载各 2 kΩ，\(\beta=80\)。求交流源电压增益。

**第 1 步**　先算末级两个等效负载，阻值均以千欧为单位。

\[
R_E'=7.3\parallel1=\frac{7.3}{8.3},\qquad R_C'=2\parallel2=1
\]

把发射极电压换成电流，再折算成集电极电流。

\[
i_c=\frac{\beta}{\beta+1}\frac{v_e}{R_E'},\qquad v_o=-i_cR_C'
\]

**第 2 步**　深负反馈使输入节点近似交流虚地，源电流 \(u_s/R_s\) 经反馈电阻流向末级发射极，所以 \(u_e\simeq-u_sR_f/R_s\)。

**第 3 步**　末级发射极电流增量为

\[
u_e/(R_{e2}\parallel R_f)
\]

再乘 \(80/81\) 转为集电极电流，最后通过集电极并联负载反相。

## 作答

\[
A_{vfs}\simeq\frac{80}{81}\frac{1}{7.3/8.3}\approx1.123
\]

忽略基极电流则约为 1.137。两次反相使结果同相，不能遗漏与集电极电阻并联的负载。

---

[← 上一问](/wiki/basics/signal-processing/paper-02-07/)　[全卷目录](/wiki/basics/signal-processing/paper-02/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-02-09/)
