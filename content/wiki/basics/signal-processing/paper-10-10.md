{
  "title": "如何构造环形收敛域",
  "description": "国防科技大学 2021 · 第一题第10小题 · 选择题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-10/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 选择题 · 第一题第10小题

下列序列中，\(z\) 变换的收敛域为 \(2<|z|<5\) 的是（　）。

**A.** \(2^nu(n)+5^nu(n)\)

**B.**

\[
2^nu(-n-1)+5^nu(-n-1)
\]

**C.** \(2^nu(n)+5^nu(-n-1)\)

**D.** \(2^nu(-n-1)+5^nu(n)\)

## 解题过程

将 \(2^n\) 与 \(5^n\) 各自截为左边或右边再相加，要求 Z 变换收敛域为 \(2<|z|<5\)，选哪种？

**第 1 步**　右边等比序列在极点外部收敛，左边序列在极点内部收敛。

\[
\{|z|>2\}\cap\{|z|<5\}=\{2<|z|<5\}
\]

交换两个支撑方向，两个区域就没有交集。

**第 2 步**　右边 \(a^nu[n]\) 按正幂级数求和，要求 \(|a/z|<1\)。

**第 3 步**　左边 \(a^nu[-n-1]\) 则要求 \(|z/a|<1\)。

**第 4 步**　内边界由右边项给出，外边界由左边项给出。

**第 5 步**

\[
x[n]=2^nu[n]+5^nu[-n-1]
\]

## 作答

选 C。若颠倒两项的方向，两收敛域将没有公共部分。

---

[← 上一问](/wiki/basics/signal-processing/paper-10-09/)　[全卷目录](/wiki/basics/signal-processing/paper-10/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-10-11/)
