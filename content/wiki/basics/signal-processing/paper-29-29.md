{
  "title": "对频谱本身采样时最大间隔是什么",
  "description": "中国科学院大学 2021 · 第六题第3小题 · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-29/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第六题第3小题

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

**本题各问**　[梯形波的频谱为何有两个抽样因子](/wiki/basics/signal-processing/paper-29-27/)　·　[周期延拓后如何从原谱读取级数系数](/wiki/basics/signal-processing/paper-29-28/)　·　**对频谱本身采样时最大间隔是什么**

## 解题过程

**本问**　对频谱本身采样时最大间隔是什么

梯形波 \(f_0\) 在 \([-T/2,T/2]\) 外为零。要求在角频率轴对 \(F_0(j\omega)\) 均匀采样后能无失真重建，求最大步长。

**第 1 步**　频率轴以步长 \(\Delta\omega\) 抽样后，时域副本的中心间隔为 \(2\pi/\Delta\omega\)。每个副本左右各占 \(T/2\)，相邻副本不重叠要求中心间隔至少为 \(T\)。

**第 2 步**　频率域按 \(\Delta\omega\) 取样会使原时间波形按 \(2\pi/\Delta\omega\) 周期复制。

**第 3 步**　只要副本间距至少为底宽 \(T\)，就能截取完整原波形，因此无需以第一谱零点充当带宽。

## 作答

\[
\Delta\omega_{\max}=2\pi/T
\]

若改问时域采样，梯形频谱有无限旁瓣，不存在严格无失真的有限采样率。汇编按首零点估算，不能作精确重建条件。

---

[← 上一问](/wiki/basics/signal-processing/paper-29-28/)　[全卷目录](/wiki/basics/signal-processing/paper-29/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-29-30/)
