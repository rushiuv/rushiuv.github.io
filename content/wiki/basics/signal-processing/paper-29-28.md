{
  "title": "周期延拓后如何从原谱读取级数系数",
  "description": "中国科学院大学 2021 · 第六题第2小题 · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-29/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第六题第2小题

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

**本题各问**　[梯形波的频谱为何有两个抽样因子](/wiki/basics/signal-processing/paper-29-27/)　·　**周期延拓后如何从原谱读取级数系数**　·　[对频谱本身采样时最大间隔是什么](/wiki/basics/signal-processing/paper-29-29/)

## 解题过程

**本问**　周期延拓后如何从原谱读取级数系数

有限长梯形 \(f_0\) 长度 \(T\)，每隔 \(T_1>T\) 重复叠加得到 \(f\)。求其指数级数系数和 \(F_0\) 的关系。

**第 1 步**　先由周期求基波角频率，再在任一完整周期内投影。

\[
\omega_0=\frac{2\pi}{T},\qquad c_k=\frac1T\int_{t_0}^{t_0+T}x(t)e^{-jk\omega_0t}dt
\]

零次系数为平均值。实信号的正负频率系数互为共轭，合成实余弦时要同时计入两项。

**第 2 步**　一周期内只有一份完整波形。

**第 3 步**　把级数系数的一周期积分延伸到实轴，并以单个 \(f_0\) 代替周期函数，积分就是原傅里叶变换在谐波频率的值。

## 作答

\[
a_n=\frac1{T_1}F_0(j2\pi n/T_1)
\]

汇编末行漏了周期倒数。检查 \(a_0\) 应为面积除以周期，而不是总面积。

---

[← 上一问](/wiki/basics/signal-processing/paper-29-27/)　[全卷目录](/wiki/basics/signal-processing/paper-29/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-29-29/)
