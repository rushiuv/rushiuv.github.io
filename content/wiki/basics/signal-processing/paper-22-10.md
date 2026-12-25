{
  "title": "采样时刻与因果性",
  "description": "武汉理工大学 2021 · 第二题(3) · 分析题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-22/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 分析题 · 第二题(3)

已知

\[
r(t)=\sum_{k=0}^{\infty}e(t)\delta(t-kT)
\]

则该系统是否线性？时不变？因果？稳定？

**本题各问**　[冲激抽样是否线性](/wiki/basics/signal-processing/paper-22-08/)　·　[冲激抽样的时钟会跟着输入走吗](/wiki/basics/signal-processing/paper-22-09/)　·　**采样时刻与因果性**　·　[样值有界和冲激列有界的差别](/wiki/basics/signal-processing/paper-22-11/)

## 解题过程

**本问**　采样时刻与因果性

\[
r=\sum_{k=0}^\infty e(t)\delta(t-kT)
\]

\(T>0\)，判断因果性。

**第 1 步**　固定一个观察时刻，列出输出实际使用的输入时刻集合。只用当前样值是无记忆，只用当前和过去是因果。若存在未来时刻且其系数非零，改变该处输入就可以构造反例。

**第 2 步**　冲激抽取性质把每个输出权重写成 \(e(kT)\)。

**第 3 步**　在第 \(k\) 个采样点，系统只需要当下输入，其他时刻输出没有冲激。

## 作答

因果。未来的冲激虽然写进无穷和，但在考察当前及更早时刻的输出时没有贡献。

---

[← 上一问](/wiki/basics/signal-processing/paper-22-09/)　[全卷目录](/wiki/basics/signal-processing/paper-22/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-22-11/)
