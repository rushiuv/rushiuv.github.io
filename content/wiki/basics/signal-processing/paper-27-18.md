{
  "title": "负下标脉冲能否进入求和窗",
  "description": "长安大学 2021 · 第二题第8小题 · 填空题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-27/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 填空题 · 第二题第8小题

\[
\sum_{k=0}^{\infty}(2k+5)\delta(k+3)=
\]

＿＿。

## 解题过程

求

\[
\sum_{k=0}^{\infty}(2k+5)\delta[k+3]
\]

**第 1 步**　令 \(k+3=0\)，解得唯一可能贡献的下标为负三。再检查求和区间从零开始，故没有命中这个下标。

**第 2 步**　单位样值的唯一支撑满足 \(k+3=0\)，即负三拍。

**第 3 步**　求和从第零拍起，所有被累加项的脉冲因子都是零。

## 作答

结果为零。只有下限扩展到负三或更早，才会取到权重负一。

---

[← 上一问](/wiki/basics/signal-processing/paper-27-17/)　[全卷目录](/wiki/basics/signal-processing/paper-27/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-27-19/)
