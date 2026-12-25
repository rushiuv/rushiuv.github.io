{
  "title": "希尔伯特变换器的正负频率相移",
  "description": "重庆邮电大学 2021 · 第19题(1) · 综合题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-32/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 综合题 · 第19题(1)

在题 19 图（a）所示的系统结构中，子系统 \(H_1(j\omega)\) 的单位冲激响应 \(h_1(t)=\frac1{\pi t}\)，信号 \(f(t)\) 的频谱 \(F(j\omega)\) 如图（b）所示。

（1）求 \(H_1(j\omega)\) 的表达式。

（2）绘制出信号 \(x_1(t)\) 和 \(x_2(t)\) 的频谱图。

（3）设计一个同步解调系统，能从 \(s(t)\) 中完全恢复出 \(f(t)\)，画出所设计系统的结构框图。

![题图](/images/signal819/diagrams/32-29.svg)

**本题各问**　**希尔伯特变换器的正负频率相移**　·　[同相支路的两座半圆谱](/wiki/basics/signal-processing/paper-32-30/)　·　[正交支路为何在载频处翻号](/wiki/basics/signal-processing/paper-32-31/)　·　[如何从单边带复原消息](/wiki/basics/signal-processing/paper-32-32/)

## 解题过程

**本问**　希尔伯特变换器的正负频率相移

冲激响应按主值解释为 \(1/(\pi t)\)。求频率响应。

**第 1 步**　主值核为实奇函数。正负时间的余弦项在积分中相消，只剩正弦项。

\[
H(j\omega)=-\frac{2j}\pi\int_0^\infty\frac{\sin(\omega t)}t\,dt
\]

积分在正、负频率分别为 \(\pi/2\) 和 \(-\pi/2\)。因此应先分频率正负，再处理后续移频。

**第 2 步**　将指数拆成正弦和余弦，余弦除以时间为奇函数，在对称主值积分中消掉。

**第 3 步**　正弦除以时间为偶函数。

**第 4 步**　用衰减因子 \(e^{-\epsilon t}\) 正则化正半轴积分，它等于

\[
\arctan(\omega/\epsilon)
\]

令 \(\epsilon\) 趋向零。

**第 5 步**

\[
H_1(j\omega)=-j\operatorname{sgn}\omega
\]

## 作答

正频率乘负虚数单位，负频率乘正虚数单位，直流按对称主值为零。幅度在非零频率不变，相位方向相反。

---

[← 上一问](/wiki/basics/signal-processing/paper-32-28/)　[全卷目录](/wiki/basics/signal-processing/paper-32/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-32-30/)
