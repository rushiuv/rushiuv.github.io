{
  "title": "调制时相位直线也要平移",
  "description": "天津大学 2021 · 第五题(2) · 作图与分析题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-21/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 作图与分析题 · 第五题(2)

已知 \(x(t)\) 的频谱 \(X(j\omega)\) 如图 7 所示，试画出 \(e^{j2t}x(1-2t)\) 的幅度谱和相位谱。

![题图](/images/signal819/diagrams/21-45.svg)

**本题各问**　[翻转压缩再调制的三角幅谱](/wiki/basics/signal-processing/paper-21-45/)　·　**调制时相位直线也要平移**

## 解题过程

**本问**　调制时相位直线也要平移

\(X\) 为原点居中的实非负三角谱，支撑 \([-1,1]\)，求 \(e^{j2t}x(1-2t)\) 相位。

**第 1 步**　令 \(v=1-2t\)，则 \(t=(1-v)/2\)。先不计调制项，变换得到

\[
\frac12e^{-j\omega/2}X(-\omega/2)
\]

再以 \(\omega-2\) 替代整个频率变量，相位中的频率也要一起换。

**第 2 步**　写 \(1-2t=-2(t-1/2)\)，平移产生 \(e^{-j\omega/2}\)。

**第 3 步**　调制使整个复谱变量换成 \(\omega-2\)，因此相位不是仅有原直线斜率。

![解答图](/images/signal819/diagrams/ans-21-46.svg)

## 作答

\[
\phi=1-\omega/2,\quad0<\omega<4.
\]

 在二处过零，零幅频点相位未定义。

---

[← 上一问](/wiki/basics/signal-processing/paper-21-45/)　[全卷目录](/wiki/basics/signal-processing/paper-21/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-21-47/)
