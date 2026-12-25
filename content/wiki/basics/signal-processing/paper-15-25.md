{
  "title": "RL 幅频曲线的半功率点",
  "description": "陆军工程大学 2021 · 第四题第2小题(2a) · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-15/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第四题第2小题(2a)

图 8 所示电路中，\(v_i(t)\) 为激励，\(v_R(t)\) 为响应。

（1）求系统函数 \(H(\omega)\) 的表达式。

（2）画出系统幅频特性和相频特性曲线。

（3）判断该系统是否为无失真传输系统。

![题图](/images/signal819/diagrams/15-24.svg)

**本题各问**　[串联 RL 电路的电阻分压](/wiki/basics/signal-processing/paper-15-24/)　·　**RL 幅频曲线的半功率点**　·　[RL 相频曲线的走向](/wiki/basics/signal-processing/paper-15-26/)　·　[一阶低通能否无失真传输](/wiki/basics/signal-processing/paper-15-27/)

## 解题过程

**本问**　RL 幅频曲线的半功率点

已知串联电路频响为 \(2/(2+j\omega)\)，画幅频特性。

**第 1 步**　把频响看成复平面上的点，记实部为 \(A\)、虚部为 \(B\)。

\[
|H|^2=A^2+B^2,\qquad\phi=\operatorname{atan2}(B,A)
\]

分式的幅值相除、相位相减。频响为零的频点没有确定的相位。

**第 2 步**　对分母的实虚部分别平方相加后开根。

**第 3 步**　得到

\[
|H|=\frac2{\sqrt{4+\omega^2}}.
\]

 只涉及频率平方，所以以纵轴为对称轴。

![RL 幅频曲线的半功率点](/images/signal819/papers/paper-15-25.svg)

## 作答

零频处一，正负二处为 \(1/\sqrt2\)，向两端逐渐趋零。此时幅度平方为一半。

---

[← 上一问](/wiki/basics/signal-processing/paper-15-24/)　[全卷目录](/wiki/basics/signal-processing/paper-15/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-15-26/)
