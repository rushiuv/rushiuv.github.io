{
  "title": "有限时移为何不改双边收敛域",
  "description": "西南交通大学 2021 · 第二题第2小题 · 判断题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-26/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 判断题 · 第二题第2小题

连续时间信号在时域中的平移不会导致拉氏变换收敛域的变化。

## 解题过程

判断连续时间信号有限平移会不会改变双边拉普拉斯变换的收敛域。

**第 1 步**　延迟在双边变换中只引入 \(e^{-s t_0}\)。对于给定的有限复数，该因子既非零也不无穷，所以原绝对积分的收敛性不变。

**第 2 步**　延迟 \(t_0\) 后，换元得到 \(e^{-st_0}X(s)\)。

**第 3 步**　每个固定有限 \(s\) 上，这个因子都有限且非零，所以原积分的绝对收敛性不变。

## 作答

成立。这里使用双边变换；单边变换还需检查零时刻之前被截掉的部分。

---

[← 上一问](/wiki/basics/signal-processing/paper-26-11/)　[全卷目录](/wiki/basics/signal-processing/paper-26/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-26-13/)
