{
  "title": "抽取偶数拍后还剩几个非零值",
  "description": "西南交通大学 2021 · 第一题第4小题 · 选择题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-26/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 选择题 · 第一题第4小题

信号 \(x[n]=u[n+2]-u[n-2]\)，则 \(x[2n]\) 包含有（　）个非零值。

**A.** 0

**B.** 1

**C.** 2

**D.** 3

## 解题过程

\(x[n]=u[n+2]-u[n-2]\)，求 \(x[2n]\) 的非零样值数。

**第 1 步**　非零条件先写在原下标上，再换成偶数拍。

\[
-2\le2n<2\quad\Longrightarrow\quad -1\le n<1
\]

可取的整数只有负一与零，右端点不计。

**第 2 步**　原序列仅在 −2、−1、0、1 四个位置为 1。

**第 3 步**　把索引限制为偶数，只能选中 −2 与 0，对应新的 −1 与 0 两拍。

## 作答

选 C，共两个。

\[
x[2n]=\delta[n+1]+\delta[n]
\]

注意右端 2 已经被第二个阶跃抵消。

---

[← 上一问](/wiki/basics/signal-processing/paper-26-03/)　[全卷目录](/wiki/basics/signal-processing/paper-26/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-26-05/)
