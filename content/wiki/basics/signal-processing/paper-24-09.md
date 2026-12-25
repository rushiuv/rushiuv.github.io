{
  "title": "连续时间的谱周期",
  "description": "西安邮电大学 2021 · 第一题第8小题(2) · 填空题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-24/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 填空题 · 第一题第8小题(2)

离散信号的频谱是＿＿的，连续信号的频谱是＿＿的。

**本题各问**　[离散时间的谱周期](/wiki/basics/signal-processing/paper-24-08/)　·　**连续时间的谱周期**

## 解题过程

**本问**　连续时间的谱周期

连续时间信号的频谱是否必然周期重复？

**第 1 步**　取一个连续时间反例 \(x(t)=e^{-t}u(t)\)。

\[
X(j\omega)=\int_0^\infty e^{-(1+j\omega)t}dt=\frac1{1+j\omega}
\]

它在零频处模为 1，在任何非零频率处模都小于 1，因此找不到非零周期。

**第 2 步**　连续时间变量可以取任何实数，增加固定频率无法使 \(e^{-j\omega t}\) 对所有时刻都转整圈。

**第 3 步**　例如 \(e^{-t}u(t)\) 的谱为 \(1/(1+j\omega)\)，模不重复。

## 作答

一般为非周期谱。特殊的时间冲激列可以产生周期谱，所以不能将“一般”改成“绝对”。

---

[← 上一问](/wiki/basics/signal-processing/paper-24-08/)　[全卷目录](/wiki/basics/signal-processing/paper-24/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-24-10/)
