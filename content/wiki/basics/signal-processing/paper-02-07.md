{
  "title": "反馈电流应除以哪一路电流",
  "description": "北京航空航天大学 2021 · 第二题第2小题 · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-02/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第二题第2小题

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

**本题各问**　[两级共射电路中的电流并联反馈](/wiki/basics/signal-processing/paper-02-06/)　·　**反馈电流应除以哪一路电流**　·　[深负反馈下如何换算源电压增益](/wiki/basics/signal-processing/paper-02-08/)

配套答案未收录模拟电路部分，以下为独立推导。

## 解题过程

**本问**　反馈电流应除以哪一路电流

第二级发射极经

\[
7.3\,\mathrm{k\Omega}
\]

 接地，又经 \(1\,\mathrm{k\Omega}\) 反馈至第一级输入。交流短接输入端，求反馈电流与第二级发射极电流之比。

**第 1 步**　在第一级输入端交流短接后，设末级发射极电压为 \(v_e\)，按从发射极流出的方向取正。

\[
i_f=v_e/R_f,\qquad i_e=v_e/R_f+v_e/R_{e2}
\]

\[
\frac{i_f}{i_e}=\frac{1/R_f}{1/R_f+1/R_{e2}}
\]

分子分母同乘两个电阻的乘积，即可得到电阻分流式。

**第 2 步**　输入端短接后，发射极电流在两只并联电阻间分配。

**第 3 步**　并联支路电压相同，反馈支路电流占比等于其电导占总电导的比例。

**第 4 步**

\[
|F_i|=\frac{7.3}{7.3+1}=0.8795
\]

## 作答

以发射极电流作基准，幅值约 0.880。以集电极电流为基准，\(\beta=80\) 时还要乘 \(81/80\)，约 0.891。正负号随反馈电流参考箭头确定。

---

[← 上一问](/wiki/basics/signal-processing/paper-02-06/)　[全卷目录](/wiki/basics/signal-processing/paper-02/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-02-08/)
