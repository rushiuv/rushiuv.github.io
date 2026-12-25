{
  "title": "双边谱折到单边怎样标高度",
  "description": "华北电力大学 2021 · 第四题第3小题(2) · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-12/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第四题第3小题(2)

已知周期信号 \(f(t)\) 的双边频谱如下图（a）和（b）所示。

（1）写出信号 \(f(t)\) 的指数形式的傅里叶级数。

（2）画出 \(f(t)\) 的三角形式傅里叶级数的频谱图。

（3）写出信号 \(f(t)\) 的三角形式傅里叶级数。

![题图](/images/signal819/diagrams/12-34.svg)

**本题各问**　[由双边幅相图写指数级数](/wiki/basics/signal-processing/paper-12-34/)　·　**双边谱折到单边怎样标高度**　·　[共轭成对化为余弦](/wiki/basics/signal-processing/paper-12-36/)

## 解题过程

**本问**　双边谱折到单边怎样标高度

双边幅谱在零、一、二、三处高度为一、一、二、一，正频相位依次 \(\pi/4,\pi/2,-\pi/4\)，负频共轭。画单边三角级数幅相谱。

**第 1 步**　把频响看成复平面上的点，记实部为 \(A\)、虚部为 \(B\)。

\[
|H|^2=A^2+B^2,\qquad\phi=\operatorname{atan2}(B,A)
\]

分式的幅值相除、相位相减。频响为零的频点没有确定的相位。

**第 2 步**　每对正负频率相加成为实余弦，振幅等于正侧模的两倍，相位保持正侧值。

**第 3 步**　直流只出现一次，按正均值一处理。

![双边谱折到单边怎样标高度](/images/signal819/papers/paper-12-35.svg)

## 作答

幅值依次为 \(1,2,4,2\)，正频相位依次为 \(\pi/4,\pi/2,-\pi/4\)。若采用 \(a_0/2\) 记法，\(a_0=2\)，均值仍是一。

---

[← 上一问](/wiki/basics/signal-processing/paper-12-34/)　[全卷目录](/wiki/basics/signal-processing/paper-12/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-12-36/)
