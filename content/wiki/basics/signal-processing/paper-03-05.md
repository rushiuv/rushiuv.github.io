{
  "title": "相同极点能否保证相同响应",
  "description": "北京交通大学 2017 · 第一题第5小题 · 判断题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-03/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 判断题 · 第一题第5小题

离散时间 LTI 系统单位脉冲响应 \(h[k]\) 的形式由系统函数 \(H(z)\) 的极点直接决定，而与零点无关。（　）

## 解题过程

离散 LTI 系统的单位脉冲响应是否仅取决于极点，与零点无关？

**第 1 步**　令两个系统具有相同的单极点而增益不同。

\[
H_1(z)=\frac z{z-a},\qquad H_2(z)=2H_1(z)
\]

同取外域，第二个系统的每个非零样值都翻倍。单知道极点连整体幅值都不能确定。

**第 2 步**　固定因果性和极点 \(a=1/2\)，设

\[
H=(1-bz^{-1})/(1-az^{-1})
\]

**第 3 步**　将分母按几何级数展开，分子再减去一拍延迟，得到

\[
h[0]=1,\quad h[k]=(a-b)a^{k-1},\ k\ge1.
\]

## 作答

错误。取 \(b=1\) 和 \(b=2\)，同一极点却有不同首拍尾值。零点改变模态权重，收敛域还决定左右边。

---

[← 上一问](/wiki/basics/signal-processing/paper-03-04/)　[全卷目录](/wiki/basics/signal-processing/paper-03/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-03-06/)
