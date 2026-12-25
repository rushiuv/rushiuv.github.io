{
  "title": "冲激抽样是否线性",
  "description": "武汉理工大学 2021 · 第二题(1) · 分析题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-22/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 分析题 · 第二题(1)

已知

\[
r(t)=\sum_{k=0}^{\infty}e(t)\delta(t-kT)
\]

则该系统是否线性？时不变？因果？稳定？

**本题各问**　**冲激抽样是否线性**　·　[冲激抽样的时钟会跟着输入走吗](/wiki/basics/signal-processing/paper-22-09/)　·　[采样时刻与因果性](/wiki/basics/signal-processing/paper-22-10/)　·　[样值有界和冲激列有界的差别](/wiki/basics/signal-processing/paper-22-11/)

## 解题过程

**本问**　冲激抽样是否线性

\[
r=\sum_{k=0}^\infty e(t)\delta(t-kT)
\]

\(T>0\)，判断线性。

**第 1 步**　用冲激的筛选性质逐项化简。

\[
r(t)=\sum_{k=0}^{\infty}e(kT)\delta(t-kT)
\]

采样时刻固定。检验叠加性时只需看各冲激权重，检验平移时还要核对冲激位置。

**第 2 步**　令冲激列为 \(p\)，它在输入改变时保持不变。

**第 3 步**　对两个可在采样点取值的输入，分配律给出

\[
p(ae_1+be_2)=a(pe_1)+b(pe_2)
\]

## 作答

系统线性。虽然出现乘法，只有一个因子是待处理输入，另一个是固定采样时钟。

---

[← 上一问](/wiki/basics/signal-processing/paper-22-07b/)　[全卷目录](/wiki/basics/signal-processing/paper-22/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-22-09/)
