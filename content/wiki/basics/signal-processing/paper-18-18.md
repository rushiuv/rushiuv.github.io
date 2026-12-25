{
  "title": "复合时间函数求导的频谱",
  "description": "清华大学 2022 · 第二题第1小题 · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-18/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第二题第1小题

已知 \(f_1(t)\) 傅里叶变换为 \(F_1(\omega)\)，\(\mathcal F\{\cdot\}\) 表示傅里叶变换，写出

\[
\mathcal F[\frac d{dt}f_1(2t-1)]
\]

## 解题过程

已知 \(f_1\) 的谱 \(F_1(\omega)\)，求

\[
\frac{d}{dt}f_1(2t-1)
\]

 的谱。

**第 1 步**　将 \(2t-1\) 写成 \(2(t-1/2)\)。先作尺度变换得到半幅、双倍频宽的谱，再乘延时相位，最后才对整个波形求导。

\[
G(\omega)=\tfrac12 e^{-j\omega/2}F_1(\omega/2)
\]

**第 2 步**　先写成 \(f_1(2(t-1/2))\)，尺度变换将频率变量除二、幅度除二，延迟半秒再乘线性相位。

**第 3 步**　最后对整段波形微分。

## 作答

\[
Y=\tfrac{j\omega}2 e^{-j\omega/2}F_1(\omega/2).
\]

 复合函数的链式因子已经包含在整体求导内，不要再乘一次二。

---

[← 上一问](/wiki/basics/signal-processing/paper-18-17/)　[全卷目录](/wiki/basics/signal-processing/paper-18/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-18-19/)
