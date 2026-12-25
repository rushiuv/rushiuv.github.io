{
  "title": "低通滤波时先统一频率单位",
  "description": "中国石油大学 2021 · 第一题第9小题 · 简答题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-30/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 简答题 · 第一题第9小题

某理想低通滤波器的截止频率为 75 Hz，通带内的幅频响应为常数 1，相频特性 \(\varphi(\omega)=0\)。计算当输入为

\[
f(t)=1+\cos(100\pi t)+\cos(200\pi t)
\]

 时，滤波器的零状态响应 \(y_{zs}(t)\)。

## 解题过程

理想低通截止 75 Hz，通带增益为 1 且相位为零。输入

\[
1+\cos100\pi t+\cos200\pi t
\]

求零状态输出。

**第 1 步**　先把余弦的角频率转换成赫兹。

\[
100\pi/(2\pi)=50,\quad200\pi/(2\pi)=100
\]

将直流也列为 0 Hz 分量，三项分别与 75 Hz 比较。

**第 2 步**　常数是直流，两个余弦的角频率分别除以 \(2\pi\) 可得 50 Hz 和 100 Hz。

**第 3 步**　低通只截掉最后一项，保留项的幅度和相位都不变。

## 作答

\[
y=1+\cos100\pi t
\]

不能将角频率数值直接与 75 Hz 比较。

---

[← 上一问](/wiki/basics/signal-processing/paper-30-09/)　[全卷目录](/wiki/basics/signal-processing/paper-30/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-30-11/)
