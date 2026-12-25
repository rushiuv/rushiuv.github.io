{
  "title": "中心三点窗的卷积下标",
  "description": "长安大学 2021 · 第二题第6小题 · 填空题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-27/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 填空题 · 第二题第6小题

已知某 LTI 离散系统的激励为

\[
f(k)=2^k[\varepsilon(k)-\varepsilon(k-3)]
\]

单位序列响应为

\[
h(k)=\{\ldots,0,1,\underset{k=0}1,1,0,\ldots\}
\]

则 \(f(k)*h(k)\) 为＿＿。

## 解题过程

输入 \(2^k(u[k]-u[k-3])\)，响应核在负一、零、一各为一，求卷积。

**第 1 步**　输入在第零、一、二拍为 1、2、4。卷积核以零为中心，故每次取三个相邻样值之和。

\[
y[k]=x[k+1]+x[k]+x[k-1]
\]

中间一拍正好同时覆盖所有非零输入。

**第 2 步**　输入零至二拍为一、二、四。

**第 3 步**　以当前拍为中心把相邻三项相加，得到

\[
y[k]=f[k+1]+f[k]+f[k-1]
\]

## 作答

从负一到三拍为 \(1,3,7,6,4\)。原图原点标在三个一的中间，因此零拍是三，不能标到第一项。

---

[← 上一问](/wiki/basics/signal-processing/paper-27-15/)　[全卷目录](/wiki/basics/signal-processing/paper-27/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-27-17/)
