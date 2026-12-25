{
  "title": "旁路相加为何仍有新频率",
  "description": "华南理工大学 2021 · 第三题(3) · 综合题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-13/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 综合题 · 第三题(3)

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

**本题各问**　[延迟五秒是否改变复振荡](/wiki/basics/signal-processing/paper-13-05/)　·　[调制在滤波之后的频谱](/wiki/basics/signal-processing/paper-13-06/)　·　**旁路相加为何仍有新频率**

## 解题过程

**本问**　旁路相加为何仍有新频率

\(x=e^{jbt}\)，\(b=2\pi/5\)。第一段 \(2\delta(t-5)\) 后，分上路通过零至二单位增益滤波，下路同滤波但增益二再乘 \(e^{j2t}/2\)，最后加原输入，求输出。

**第 1 步**　延迟五秒后，输入复指数的附加相位为负一整圈。

\[
x(t-5)=e^{j2\pi t/5}e^{-j2\pi}=x(t)
\]

所以第一段只留下权重 2。后面的并联支路应先对这个频率分别求复增益，再相加。

**第 2 步**　第一段给出 \(2e^{jbt}\)。

**第 3 步**　上支路原频率无衰减，与直通的单位幅度同相叠加。

**第 4 步**　下支路滤波后为 \(4e^{jbt}\)，乘法把幅度减半并把频率增加二。

**第 5 步**

\[
y(t)=3e^{jbt}+2e^{j(b+2)t}
\]

## 作答

按题图乘法器位于下支路滤波器之后。参考解只保留第一项，等效于把时变支路误当成了固定滤波器。

---

[← 上一问](/wiki/basics/signal-processing/paper-13-06/)　[全卷目录](/wiki/basics/signal-processing/paper-13/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-13-08/)
