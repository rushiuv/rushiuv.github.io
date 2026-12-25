{
  "title": "两个离散余弦能否同时重复",
  "description": "华南理工大学 2021 · 第一题第2小题 · 解答题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-13/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 解答题 · 第一题第2小题

已知离散信号

\[
x(n)=\cos\frac95\pi n+\cos\frac34\pi n
\]

判断该信号是否为周期信号，若为周期信号，写出其基波周期，并判断 \(x(n)\) 是功率信号还是能量信号。

**本题各问**　**两个离散余弦能否同时重复**　·　[两个余弦相加的最小周期](/wiki/basics/signal-processing/paper-13-02b/)　·　[周期余弦和属于能量还是功率信号](/wiki/basics/signal-processing/paper-13-02c/)

## 解题过程

**本问**　两个离散余弦能否同时重复

判断

\[
x[n]=\cos(9\pi n/5)+\cos(3\pi n/4)
\]

 是否周期。

**第 1 步**　在整数下标上，若每步相位占整圈的最简分数为 \(p/q\)，走 \(q\) 拍正好转 \(p\) 圈。故两项的拍数约束分别为 10 的倍数和 8 的倍数。

**第 2 步**　离散正弦有周期，要求每拍相位增量占一整周的比例为有理数。

**第 3 步**　两项分别为 \(9/10\) 与 \(3/8\)，故均可在整数拍内走完整数周。

## 作答

是周期序列。两个单项都具有整数周期，一定能找到共同倍数使它们同时重现。

---

[← 上一问](/wiki/basics/signal-processing/paper-13-01b/)　[全卷目录](/wiki/basics/signal-processing/paper-13/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-13-02b/)
