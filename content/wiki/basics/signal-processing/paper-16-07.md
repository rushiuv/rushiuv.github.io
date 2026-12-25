{
  "title": "阶跃卷积中的整数计数",
  "description": "南昌大学 2021 · 第一题第7小题 · 填空题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-16/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 填空题 · 第一题第7小题

求卷积和

\[
u(n+1)*[u(n-2)+\delta(n-1)]=
\]

＿＿。

## 解题过程

计算

\[
u[n+1]*(u[n-2]+\delta[n-1])
\]

**第 1 步**　两阶跃卷积时要求 \(k\ge-1\) 且 \(k\le n-2\)。整数个数为 \(n\)，从 \(n=1\) 起有效。另一路卷积相当于延迟一拍，补上 \(u[n]\)。

**第 2 步**　第一项对满足 \(k\ge-1\) 且 \(k\le n-2\) 的整数求和。

**第 3 步**　含首尾共有 \(n\) 个，最早从 \(n=1\) 开始。

**第 4 步**　第二项把原阶跃向右移动一拍。

**第 5 步**

\[
y[n]=n u[n-1]+u[n]
\]

## 作答

等价于 \((n+1)u[n]\)。零号样点仅有冲激分支，值为一。

---

[← 上一问](/wiki/basics/signal-processing/paper-16-06/)　[全卷目录](/wiki/basics/signal-processing/paper-16/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-16-08/)
