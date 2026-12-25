{
  "title": "对偶性为什么翻转频率",
  "description": "北京邮电大学 2021 · 第一题第2小题 · 填空题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-04/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 填空题 · 第一题第2小题

信号 \(x(t)=\frac1{1+jt}\) 的傅里叶变换为＿＿。

## 解题过程

求 \(1/(1+jt)\) 的傅里叶变换，正变换核取 \(e^{-j\omega t}\)。

**第 1 步**　先选取已知变换对。

\[
e^{-t}u(t)\longleftrightarrow\frac1{1+j\omega}
\]

若交换时域与频域变量，两次正变换会把自变量反向并乘 \(2\pi\)，因此原本的右边支撑要改为左边支撑。

**第 2 步**　从熟悉的右边指数出发，\(e^{-t}u(t)\) 的频谱是 \(1/(1+j\omega)\)。

**第 3 步**　将频谱当作时间函数再变换一次，由逆变换的正指数和归一化因子可知，连续两次正变换会得到 \(2\pi x(-\omega)\)。

**第 4 步**

\[
X(\omega)=2\pi e^\omega u(-\omega)
\]

## 作答

非零部分在负半轴，向左衰减。反变换在零时刻应等于一，谱面积除以 \(2\pi\) 正好为一。

---

[← 上一问](/wiki/basics/signal-processing/paper-04-01/)　[全卷目录](/wiki/basics/signal-processing/paper-04/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-04-03/)
