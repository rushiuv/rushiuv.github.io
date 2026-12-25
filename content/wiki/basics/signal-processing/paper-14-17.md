{
  "title": "低通核与带外余弦卷积",
  "description": "昆明理工大学 2021 · 第二题第7小题 · 填空题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-14/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 填空题 · 第二题第7小题

连续时间信号

\[
f(t)=[\sin(100t)/50t]*\cos(1000t)
\]

该信号的最高频率为＿＿ rad/s。

## 解题过程

求

\[
[\sin(100t)/(50t)]*\cos(1000t)
\]

 的最高角频率，星号按卷积解释。

**第 1 步**　将卷积变为频谱乘积。第一个信号的谱只在角频率绝对值不超过 100 时非零，第二个信号只有正负 1000 两条谱线。两者支撑无交集，故每个频点相乘都为零。

**第 2 步**　前一项频谱只在 \(|\omega|\le100\) 有值。

**第 3 步**　余弦仅有 \(\pm1000\) 两条谱线。

**第 4 步**　卷积要求频谱相乘，两者没有共同支集，所以乘积恒零。

## 作答

输出是零信号，没有非零最高谱线。汇编填 100 忽略了余弦不是从零连续占到 1000 的低通信号。若改成点乘，最高才是 1100 rad/s。

---

[← 上一问](/wiki/basics/signal-processing/paper-14-16/)　[全卷目录](/wiki/basics/signal-processing/paper-14/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-14-18/)
