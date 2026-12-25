{
  "title": "卷积与相关差在哪里",
  "description": "北京工业大学 2021 · 822 信号与系统 · 选择题 · 第 2 题（2 分）",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-01/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 选择题 · 第 2 题（2 分）

从下列四个备选答案中选出正确答案。

两个序列的卷积和运算就是一个序列与另一个序列______的相关运算。

**A.** 相乘后

**B.** 相加后

**C.** 反折后

**D.** 积分后

## 解题过程

**第 1 步**　按本题实序列的约定，先并列写出卷积与相关。

\[
y[n]=\sum_k x[k]h[n-k]
\]

\[
r_{xg}[n]=\sum_k x[k]g[k-n]
\]

**第 2 步**　比较两个自变量，它们相差一个负号。令 \(g[m]=h[-m]\)，则

\[
g[k-n]=h[-(k-n)]=h[n-k]
\]

**第 3 步**　代回相关和，得到与卷积逐项相同的结果。相乘、相加、积分都不能实现这个自变量变换。若用带共轭的复相关定义，还需对反折序列取共轭。

## 作答

答 C。先反折，再作相关。

---

[← 上一题](/wiki/basics/signal-processing/paper-01-01/)　[全卷目录](/wiki/basics/signal-processing/paper-01/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一题 →](/wiki/basics/signal-processing/paper-01-03/)
