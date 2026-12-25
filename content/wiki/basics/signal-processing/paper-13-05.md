{
  "title": "延迟五秒是否改变复振荡",
  "description": "华南理工大学 2021 · 第三题(1) · 综合题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-13/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 综合题 · 第三题(1)

某系统的系统框图如图所示，已知

\[
x(t)=e^{j\frac25\pi t}
\]

\(h_1(t)=2\delta(t-5)\)，

\[
h_2(t)=e^{jt}\frac{\sin t}{\pi t}
\]

\(h_3(t)=2h_2(t)\)，

\[
h_4(t)=\frac12e^{j2t}
\]

（1）求 \(z(t)\) 的表达式。

（2）求虚线所示系统 \(f(t)\) 的傅里叶变换 \(F(j\omega)\) 的表达式。

（3）求系统的输出 \(y(t)\)。

![题图](/images/signal819/diagrams/13-05.svg)

**本题各问**　**延迟五秒是否改变复振荡**　·　[调制在滤波之后的频谱](/wiki/basics/signal-processing/paper-13-06/)　·　[旁路相加为何仍有新频率](/wiki/basics/signal-processing/paper-13-07/)

## 解题过程

**本问**　延迟五秒是否改变复振荡

输入 \(x=e^{j2\pi t/5}\)，与 \(h_1=2\delta(t-5)\) 卷积，求 \(z\)。

**第 1 步**　延迟五秒后，输入复指数的附加相位为负一整圈。

\[
x(t-5)=e^{j2\pi t/5}e^{-j2\pi}=x(t)
\]

所以第一段只留下权重 2。后面的并联支路应先对这个频率分别求复增益，再相加。

**第 2 步**　延迟冲激卷积将原波形整体右移，再乘冲激权重。

**第 3 步**　该信号周期正好五秒，延迟只带来完整一圈相位。

**第 4 步**

\[
z(t)=2e^{j2\pi(t-5)/5}=2e^{j2\pi t/5}
\]

## 作答

幅度翻倍，相位等效不变。若延迟不是整数周期，则必须保留相位因子。

---

[← 上一问](/wiki/basics/signal-processing/paper-13-04/)　[全卷目录](/wiki/basics/signal-processing/paper-13/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-13-06/)
