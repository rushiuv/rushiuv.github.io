{
  "title": "正交支路为何在载频处翻号",
  "description": "重庆邮电大学 2021 · 第19题(2b) · 综合题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-32/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 综合题 · 第19题(2b)

在题 19 图（a）所示的系统结构中，子系统 \(H_1(j\omega)\) 的单位冲激响应 \(h_1(t)=\frac1{\pi t}\)，信号 \(f(t)\) 的频谱 \(F(j\omega)\) 如图（b）所示。

（1）求 \(H_1(j\omega)\) 的表达式。

（2）绘制出信号 \(x_1(t)\) 和 \(x_2(t)\) 的频谱图。

（3）设计一个同步解调系统，能从 \(s(t)\) 中完全恢复出 \(f(t)\)，画出所设计系统的结构框图。

![题图](/images/signal819/diagrams/32-29.svg)

**本题各问**　[希尔伯特变换器的正负频率相移](/wiki/basics/signal-processing/paper-32-29/)　·　[同相支路的两座半圆谱](/wiki/basics/signal-processing/paper-32-30/)　·　**正交支路为何在载频处翻号**　·　[如何从单边带复原消息](/wiki/basics/signal-processing/paper-32-32/)

## 解题过程

**本问**　正交支路为何在载频处翻号

输入谱 \(F\) 为半径 2 的上半圆，中心在零。它先通过

\[
-j\operatorname{sgn}\omega
\]

再乘 \(\sin4t\)，画第二支路频谱。

**第 1 步**　主值核为实奇函数。正负时间的余弦项在积分中相消，只剩正弦项。

\[
H(j\omega)=-\frac{2j}\pi\int_0^\infty\frac{\sin(\omega t)}t\,dt
\]

积分在正、负频率分别为 \(\pi/2\) 和 \(-\pi/2\)。因此应先分频率正负，再处理后续移频。

**第 2 步**　记

\[
G(v)=-j\operatorname{sgn}(v)F(v)
\]

**第 3 步**　正弦使两份平移谱做差。

\[
X_2=\frac{G(\omega-4)-G(\omega+4)}{2j}
\]

正频带中只剩第一项。频率低于 4 时，局部频率为负，得到正半幅。

**第 4 步**　高于 4 时则得负半幅。

**第 5 步**　负侧按偶对称补齐。

![正交支路为何在载频处翻号](/images/signal819/papers/paper-32-31.svg)

## 作答

靠近原点的两瓣向上，外侧两瓣向下。在 \(\pm4\) 取主值零。与上路相加时，外侧抵消而内侧加倍。

---

[← 上一问](/wiki/basics/signal-processing/paper-32-30/)　[全卷目录](/wiki/basics/signal-processing/paper-32/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-32-32/)
