{
  "title": "反转伸展后再平移的频谱",
  "description": "电子科技大学 2021 · 第一题第6小题 · 选择题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-05/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 选择题 · 第一题第6小题

设信号 \(x(t)\) 的频谱函数为 \(X(j\omega)\)，则信号 \(x(-t/3+2)\) 的频谱函数为（　）。

**A.**

\[
\frac13 X(-j\omega/3)e^{-j2\omega/3}
\]

**B.**

\[
\frac13 X(j\omega/3)e^{j2\omega/3}
\]

**C.**

\[
3X(-j3\omega)e^{-j6\omega}
\]

**D.**

\[
3X(-j3\omega)e^{j6\omega}
\]

## 解题过程

已知 \(x(t)\) 的频谱为 \(X(j\omega)\)，求 \(x(-t/3+2)\) 的频谱。

**第 1 步**　把自变量整理成先缩放、再平移的形式。

\[
-t/3+2=-(t-6)/3
\]

缩放系数的倒数决定频率变量，倒数的绝对值决定幅度。平移量是 6，不能把括号外的常数 2 当成延迟。

**第 2 步**　先提取比例因子，写成 \(x(-(t-6)/3)\)。

**第 3 步**　未平移的波形在时间上反转、伸展三倍，换元给出 \(3X(-j3\omega)\)。

**第 4 步**　对这个波形延迟六个时间单位，再乘线性相位。

## 作答

选 C，

\[
3X(-j3\omega)e^{-j6\omega}
\]

幅度因子用绝对值，频率变量仍保留反转符号。

---

[← 上一问](/wiki/basics/signal-processing/paper-05-05/)　[全卷目录](/wiki/basics/signal-processing/paper-05/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-05-07/)
