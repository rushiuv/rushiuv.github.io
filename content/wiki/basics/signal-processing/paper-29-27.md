{
  "title": "梯形波的频谱为何有两个抽样因子",
  "description": "中国科学院大学 2021 · 第六题第1小题 · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-29/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第六题第1小题

设 \(f(t)\) 的表达式如下

\[
f_0(t)=\begin{cases}\frac{2E}{T-\tau}(t+\frac T2),&-\frac T2<t<-\frac\tau2\\E,&-\frac\tau2<t<-\frac\tau2\\\frac{2E}{T-\tau}(\frac T2-t),&\frac\tau2<t<\frac T2\\0,&\text{其他}\end{cases}
\]

（1）求傅里叶变换 \(F_0(j\omega)\)。

（2）若

\[
f(t)=\sum_{n=-\infty}^{+\infty}f_0(t-nT_1)
\]

周期 \(T_1\)，\(T_1>T\)，求 \(f(t)\) 的傅里叶级数的系数和 \(F_0(j\omega)\) 之间的关系。

（3）计算对 \(F_0(j\omega)\) 无失真采样的最大采样间隔。

原卷第二行左右端点均印为 \(-\tau/2\)。按两侧斜坡连续衔接，右端应为 \(+\tau/2\)。以下按连续梯形求解。若照字面取空区间，频谱应再减去中部矩形的频谱

\[
E\tau\mathrm{Sa}(\omega\tau/2)
\]

**本题各问**　**梯形波的频谱为何有两个抽样因子**　·　[周期延拓后如何从原谱读取级数系数](/wiki/basics/signal-processing/paper-29-28/)　·　[对频谱本身采样时最大间隔是什么](/wiki/basics/signal-processing/paper-29-29/)

## 解题过程

**本问**　梯形波的频谱为何有两个抽样因子

中心对称梯形高 \(E\)、底宽 \(T\)、顶宽 \(\tau\)，\(0<\tau<T\)。求频谱。

**第 1 步**　把梯形视为两个矩形的卷积。设两宽度为 \(a\ge b\)，由底宽、顶宽得 \(a+b=T\) 和 \(a-b=\tau\)。两单位高度矩形完全重叠时面积为 \(b\)，故还要乘 \(E/b\)。

**第 2 步**　宽度

\[
a=(T+\tau)/2,b=(T-\tau)/2
\]

 的两只单位矩形卷积，底宽为和、顶宽为差、峰高为 \(b\)。

**第 3 步**　乘 \(E/b\) 后正确归一。

**第 4 步**　令

\[
\operatorname{Sa}(v)=\sin v/v
\]

## 作答

\[
F_0=Ea\operatorname{Sa}(\omega a/2)\operatorname{Sa}(\omega b/2)
\]

在零点得到 \(E(T+\tau)/2\)，正是梯形面积。

---

[← 上一问](/wiki/basics/signal-processing/paper-29-26/)　[全卷目录](/wiki/basics/signal-processing/paper-29/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-29-28/)
