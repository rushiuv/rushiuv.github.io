{
  "title": "有限脉冲串与周期延拓的差异",
  "description": "西安邮电大学 2021 · 第二题第6小题 · 选择题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-24/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 选择题 · 第二题第6小题

已知 \(f(t)\) 的波形如图所示，则其单边拉普拉斯变换 \(F(s)\) 是（　）。

**A.**

\[
\frac1{s(1+e^{-s})},\ \Re[s]>0
\]

**B.**

\[
\frac1{s(1+e^s)},\ \Re[s]>0
\]

**C.**

\[
\frac1{s(1-e^{-s})},\ \Re[s]>0
\]

**D.**

\[
\frac1{s(1-e^s)},\ \Re[s]>0
\]

![题图](/images/signal819/diagrams/24-17.svg)

## 解题过程

图上零至一、二至三、四至五为一，其余未标重复。求单边拉氏变换。

**第 1 步**　若只按图中三段求和，零频处的拉氏变换等于总面积。

\[
F(0)=\int_0^1dt+\int_2^3dt+\int_4^5dt=3
\]

无限重复则总面积发散。可用这一差别判断备选式是否额外假设了周期延拓。

**第 2 步**　按可见三个脉冲，每份宽一给 \((1-e^{-s})/s\)，后两份各乘延迟因子。

**第 3 步**

\[
F=(1-e^{-s})(1+e^{-2s}+e^{-4s})/s.
\]

 有限时长使零处奇点可去。

## 作答

按有限图无匹配选项，\(F(0)=3\)。若意指无限周期重复，几何求和得到 \(1/[s(1+e^{-s})]\)，此时才选 A。

---

[← 上一问](/wiki/basics/signal-processing/paper-24-16/)　[全卷目录](/wiki/basics/signal-processing/paper-24/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-24-18/)
