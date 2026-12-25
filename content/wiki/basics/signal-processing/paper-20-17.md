{
  "title": "全通系统为什么也会失真",
  "description": "四川大学 2020 · 第三题第2小题 · 简答题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-20/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 简答题 · 第三题第2小题

一连续 LTI 系统的频率响应

\[
H(j\omega)=\frac{1-j\omega}{1+j\omega}
\]

输入信号 \(x(t)=\cos t+\cos3t\)。简述系统具有何种滤波特性？是否为无失真传输？请说明理由，如果不是，则将存在什么失真？

## 解题过程

\[
H=(1-j\omega)/(1+j\omega)
\]

输入 \(\cos t+\cos3t\)，判断滤波类型和失真。

**第 1 步**　计算基频处的相移为 \(-\pi/2\)。若为同一纯延迟，三次谐波应相移 \(-3\pi/2\)，模一整圈后等于 \(\pi/2\)。实际相位为 \(-2\arctan3\)，两者不相等。

**第 2 步**　分子分母互为共轭，模恒为 1，是全通系统。

**第 3 步**　相位为 \(-2\arctan\omega\)。

**第 4 步**　第一个分量相移 \(-\pi/2\)，第三谐波相移约 −2.498 rad，与统一延迟要求的 \(-3\pi/2\) 不同，模整圈也不相等。

## 作答

幅度没有失真，但相位失真。群时延 \(2/(1+\omega^2)\) 随频率改变，波形内部相对位置被改变。

---

[← 上一问](/wiki/basics/signal-processing/paper-20-16/)　[全卷目录](/wiki/basics/signal-processing/paper-20/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-20-18/)
