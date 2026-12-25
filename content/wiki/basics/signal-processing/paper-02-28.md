{
  "title": "用两级共享延时实现二阶滤波器",
  "description": "北京航空航天大学 2021 · 第七题第2小题 · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-02/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第七题第2小题

已知某因果线性时不变系统的差分方程为

\[
\begin{aligned}y(n)&+0.3y(n-1)-0.1y(n-2)\\&=x(n)-x(n-1)\end{aligned}
\]

试求下列各问。

① 求系统函数 \(H(z)\) 和单位样值响应 \(h(n)\)。

② 以最少的延时器画出系统框图。

③ 若激励 \(x_1(n)=(-1)^nu(n)\)，求系统响应 \(y_1(n)\)（设系统为零起始状态）。

④ 若激励 \(x_2(n)=(-1)^n\)，求系统响应 \(y_2(n)\)。

**本题各问**　[由差分方程找极点与收敛域](/wiki/basics/signal-processing/paper-02-26/)　·　[两个实极点怎样组合成单位样值响应](/wiki/basics/signal-processing/paper-02-27/)　·　**用两级共享延时实现二阶滤波器**　·　[从零时刻接通交替序列的暂态](/wiki/basics/signal-processing/paper-02-29/)　·　[一直存在的交替序列为何没有接通暂态](/wiki/basics/signal-processing/paper-02-30/)

## 解题过程

**本问**　用两级共享延时实现二阶滤波器

要求用最少延时器实现

\[
H(z)=\frac{1-z^{-1}}{1+0.3z^{-1}-0.1z^{-2}}
\]

画出框图。

**第 1 步**　取中间变量 \(V\)，令输入先通过全极点部分。

\[
(1+0.3z^{-1}-0.1z^{-2})V=X
\]

再从同一条延时链取出 \(V\) 和它的一拍延迟送到输出端相减。这样分子与分母不需各用一条链。

**第 2 步**　先实现分母，再用同一条延时链完成分子。

**第 3 步**　令内部节点为 \(w[n]\)，输入加法器汇合原输入与两个反馈支路。

**第 4 步**

\[
w[n]=x[n]-0.3w[n-1]+0.1w[n-2]
\]

接线时从当前节点串联两个单位延时，第一级抽头乘 −0.3、第二级乘 0.1 回到输入加法器。

![用两级共享延时实现二阶滤波器](/images/signal819/papers/paper-02-28.svg)

## 作答

输出加法器取当前值减第一级抽头，即 \(y[n]=w[n]-w[n-1]\)。分子分母没有公因子，两个独立极点需要两级状态，不能压至一级。

---

[← 上一问](/wiki/basics/signal-processing/paper-02-27/)　[全卷目录](/wiki/basics/signal-processing/paper-02/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-02-29/)
