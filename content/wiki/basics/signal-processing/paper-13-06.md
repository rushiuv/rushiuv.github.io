{
  "title": "调制在滤波之后的频谱",
  "description": "华南理工大学 2021 · 第三题(2) · 综合题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-13/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 综合题 · 第三题(2)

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

**本题各问**　[延迟五秒是否改变复振荡](/wiki/basics/signal-processing/paper-13-05/)　·　**调制在滤波之后的频谱**　·　[旁路相加为何仍有新频率](/wiki/basics/signal-processing/paper-13-07/)

## 解题过程

**本问**　调制在滤波之后的频谱

输入 \(z=2e^{j2\pi t/5}\)。上支路与

\[
h_2=e^{jt}\sin t/(\pi t)
\]

 卷积，下支路与 \(2h_2\) 卷积后乘 \(e^{j2t}/2\)，两路相加。求虚线框输出谱 \(F\)。

**第 1 步**　基带矩形谱半宽为 1，乘 \(e^{jt}\) 后通带变成 0 到 2。输入角频率 \(2\pi/5\) 位于其中。下路先通过滤波器再乘复指数，移频只发生一次且方向向右。

**第 2 步**　令 \(b=2\pi/5\)。

**第 3 步**　\(H_2\) 在零到二之间为一，故频率 \(b\) 通过。

**第 4 步**　下支路先滤波后乘复指数，所以还会生成 \(b+2\) 处的新谱线。

**第 5 步**

\[
F(\omega)=4\pi[\delta(\omega-b)+\delta(\omega-b-2)]
\]

## 作答

若另求核

\[
h_2(t)+2h_2(t)e^{j2t}/2
\]

 的变换，才会得到中心一和三的两块矩形。它不等于图中输出谱，调制与卷积不能任意交换。

---

[← 上一问](/wiki/basics/signal-processing/paper-13-05/)　[全卷目录](/wiki/basics/signal-processing/paper-13/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-13-07/)
