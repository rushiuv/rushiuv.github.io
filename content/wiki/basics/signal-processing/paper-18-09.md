{
  "title": "正弦零点生成的冲激列",
  "description": "清华大学 2022 · 第一题第9小题 · 填空题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-18/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 填空题 · 第一题第9小题

\(\delta(\sin t)\) 的拉氏变换为＿＿。

## 解题过程

求 \(\delta(\sin t)\) 的拉普拉斯变换并说明收敛性。

**第 1 步**　零点满足 \(t=k\pi\)，每个零点的导数绝对值均为 1。按单边变换从 \(0^-\) 起算，首项取完整面积。各冲激经变换后形成公比为 \(e^{-\pi s}\) 的几何级数。

**第 2 步**　每个简单根 \(k\pi\) 的冲激权重为 \(1/|\cos(k\pi)|=1\)。

**第 3 步**　双边变换成为

\[
\sum_{k\in\mathbb Z}e^{-k\pi s}
\]

**第 4 步**　正尾要求实部正，负尾要求实部负。

## 作答

双边收敛域为空，故不存在。若采用单边且含零点，则为 \(1/(1-e^{-\pi s})\)，要求 \(\Re s>0\)。

---

[← 上一问](/wiki/basics/signal-processing/paper-18-08/)　[全卷目录](/wiki/basics/signal-processing/paper-18/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-18-10/)
