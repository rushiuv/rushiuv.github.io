{
  "title": "累加上限经过冲激时发生什么",
  "description": "电子科技大学 2021 · 第一题第1小题 · 选择题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-05/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 选择题 · 第一题第1小题

计算下式的值（　）。

\[
\sum_{k=0}^{n}\cos\frac{k\pi}4\cdot\delta(k-4)
\]

**A.** \(1\)

**B.** \(-u(n-4)\)

**C.** \(-1\)

**D.** \(-u(n)\)

## 解题过程

求

\[
\sum_{k=0}^n\cos(k\pi/4)\delta[k-4]
\]

**第 1 步**　将冲激的唯一非零位置与求和区间比较。

\[
S[3]=0,\qquad S[4]=S[3]+\cos(4\pi/4)=-1
\]

若选单个负冲激，第 5 拍会回到零，而累加值仍为负一。

**第 2 步**　离散冲激只在 \(k=4\) 非零。

**第 3 步**　若上限还没到 4，求和中每项都是零。

**第 4 步**　上限到达 4 后，新增的唯一非零项是 \(\cos\pi=-1\)，其后所有新增项都为零。

## 作答

选 B，

\[
-u[n-4]
\]

在第 4 拍就跳变。求和把单个脉冲变成了持续的阶跃。

---

[全卷目录](/wiki/basics/signal-processing/paper-05/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-05-02/)
