{
  "title": "两个衰减序列卷积的有限和",
  "description": "广东工业大学 2021 · 第一题第4小题 · 填空题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-08/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 填空题 · 第一题第4小题

\[
[(0.2)^k\varepsilon(k)]*[(0.4)^k\varepsilon(k)]=
\]

＿＿。

## 解题过程

求 \((0.2)^ku[k]\) 与 \((0.4)^ku[k]\) 的卷积。

**第 1 步**　当 \(k\ge0\) 时把第二个因子中不含求和下标的部分提出。

\[
y[k]=0.4^k\sum_{m=0}^k(0.2/0.4)^m
\]

这是首项为一、公比为二分之一、项数为 \(k+1\) 的有限几何级数。

**第 2 步**　两序列都从零开始，所以只有 \(0\le m\le k\) 的项贡献。

**第 3 步**　提出 \(0.4^k\) 后剩下公比为一半的几何和，共有 \(k+1\) 项。

**第 4 步**

\[
0.4^k\sum_{m=0}^k(1/2)^m=2(0.4)^k-(0.2)^k
\]

## 作答

结果还需乘 \(u[k]\)。首两项应为 1、0.6，直接卷积即可核对。

---

[← 上一问](/wiki/basics/signal-processing/paper-08-04/)　[全卷目录](/wiki/basics/signal-processing/paper-08/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-08-06/)
