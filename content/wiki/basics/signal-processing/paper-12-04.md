{
  "title": "虚轴与收敛域的位置",
  "description": "华北电力大学 2021 · 第一题第4小题 · 选择题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-12/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 选择题 · 第一题第4小题

四个信号的 Laplace 变换，收敛域均位于右边区域，其中不存在傅里叶变换的是（　）。

**A.** \(1/s\)

**B.** \(1\)

**C.** \(1/(s+2)\)

**D.** \(1/(s-2)\)

## 解题过程

右边信号的拉氏变换依次为

\[
1/s,1,1/(s+2),1/(s-2)
\]

哪项不存在傅里叶变换？

**第 1 步**　对右边指数，先求其拉氏收敛半平面。

\[
e^{at}u(t)\longleftrightarrow\frac1{s-a},\quad\operatorname{Re}s>a
\]

当 \(a=2\) 时虚轴在收敛域之外，且时域指数增长。常数谱对应冲激，阶跃则需广义变换。

**第 2 步**　最后一项对应 \(e^{2t}u(t)\)，收敛域 \(\Re s>2\)，虚轴在外，信号指数增长。

**第 3 步**　其余三项对应阶跃、冲激和衰减指数，前两者可按广义函数处理。

## 作答

按广义傅里叶变换选 D。仅按普通绝对收敛积分，阶跃也不满足条件，必须说明所用约定。

---

[← 上一问](/wiki/basics/signal-processing/paper-12-03/)　[全卷目录](/wiki/basics/signal-processing/paper-12/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-12-05/)
