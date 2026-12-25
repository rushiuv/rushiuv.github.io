{
  "title": "同相支路的两座半圆谱",
  "description": "重庆邮电大学 2021 · 第19题(2a) · 综合题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-32/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 综合题 · 第19题(2a)

在题 19 图（a）所示的系统结构中，子系统 \(H_1(j\omega)\) 的单位冲激响应 \(h_1(t)=\frac1{\pi t}\)，信号 \(f(t)\) 的频谱 \(F(j\omega)\) 如图（b）所示。

（1）求 \(H_1(j\omega)\) 的表达式。

（2）绘制出信号 \(x_1(t)\) 和 \(x_2(t)\) 的频谱图。

（3）设计一个同步解调系统，能从 \(s(t)\) 中完全恢复出 \(f(t)\)，画出所设计系统的结构框图。

![题图](/images/signal819/diagrams/32-29.svg)

**本题各问**　[希尔伯特变换器的正负频率相移](/wiki/basics/signal-processing/paper-32-29/)　·　**同相支路的两座半圆谱**　·　[正交支路为何在载频处翻号](/wiki/basics/signal-processing/paper-32-31/)　·　[如何从单边带复原消息](/wiki/basics/signal-processing/paper-32-32/)

## 解题过程

**本问**　同相支路的两座半圆谱

实偶频谱为中心在零、半径 2 的上半圆，带外为零。上路输出 \(x_1=f(t)\cos4t\)，画频谱。

**第 1 步**　主值核为实奇函数。正负时间的余弦项在积分中相消，只剩正弦项。

\[
H(j\omega)=-\frac{2j}\pi\int_0^\infty\frac{\sin(\omega t)}t\,dt
\]

积分在正、负频率分别为 \(\pi/2\) 和 \(-\pi/2\)。因此应先分频率正负，再处理后续移频。

**第 2 步**　余弦的两支指数各占一半，分别把原图向正负 4 搬移。

**第 3 步**　移频不拉伸横坐标，所以每份宽度仍是 4。

**第 4 步**

\[
X_1(\omega)=\tfrac12[F(\omega-4)+F(\omega+4)]
\]

![同相支路的两座半圆谱](/images/signal819/papers/paper-32-30.svg)

## 作答

两份支集为 \([-6,-2]\) 和 \([2,6]\)，峰高都为 1。负频率一侧同样朝上，符合实偶时域乘积。

---

[← 上一问](/wiki/basics/signal-processing/paper-32-29/)　[全卷目录](/wiki/basics/signal-processing/paper-32/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-32-31/)
