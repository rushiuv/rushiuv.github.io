{
  "title": "正弦零点生成的冲激列",
  "description": "清华大学 2022 年 · 第一题第9小题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-18/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

求 \(\delta(\sin t)\) 的拉普拉斯变换并说明收敛性。

<div class="solve-flow" aria-label="推导顺序"><span>求全部简单根</span><span>正负尾分开</span><span>收敛要求冲突</span></div>

## 原理与推导

每个简单根 \(k\pi\) 的冲激权重为 \(1/|\cos(k\pi)|=1\)。双边变换成为 \(\sum_{k\in\mathbb Z}e^{-k\pi s}\)。正尾要求实部正，负尾要求实部负。

## 结论与核对

双边收敛域为空，故不存在。若采用单边且含零点，则为 \(1/(1-e^{-\pi s})\)，要求 \(\Re s>0\)。

---

[← 上一问](/wiki/basics/signal-processing/paper-18-08/)　[全卷目录](/wiki/basics/signal-processing/paper-18/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-18-10/)
