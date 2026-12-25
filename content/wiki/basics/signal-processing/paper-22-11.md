{
  "title": "样值有界和冲激列有界的差别",
  "description": "武汉理工大学 2021 · 第二题(4) · 分析题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-22/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 分析题 · 第二题(4)

已知

\[
r(t)=\sum_{k=0}^{\infty}e(t)\delta(t-kT)
\]

则该系统是否线性？时不变？因果？稳定？

**本题各问**　[冲激抽样是否线性](/wiki/basics/signal-processing/paper-22-08/)　·　[冲激抽样的时钟会跟着输入走吗](/wiki/basics/signal-processing/paper-22-09/)　·　[采样时刻与因果性](/wiki/basics/signal-processing/paper-22-10/)　·　**样值有界和冲激列有界的差别**

## 解题过程

**本问**　样值有界和冲激列有界的差别

\[
r=\sum_{k=0}^\infty e(t)\delta(t-kT)
\]

\(T>0\)，判断有界输入有界输出。

**第 1 步**　用冲激的筛选性质逐项化简。

\[
r(t)=\sum_{k=0}^{\infty}e(kT)\delta(t-kT)
\]

采样时刻固定。检验叠加性时只需看各冲激权重，检验平移时还要核对冲激位置。

**第 2 步**　先明确输出类型。

**第 3 步**　若把输出理解为离散样值，\(|e(t)|\le M\) 推出 \(|e(kT)|\le M\)，所以样值映射有界。

**第 4 步**　若严格保留题面连续冲激列，取常数一就会产生单位冲激列。

## 作答

参考解的稳定结论只适用于样值权重。理想冲激是分布，不属于普通有界函数，不能直接声称连续输出幅度有界。

---

[← 上一问](/wiki/basics/signal-processing/paper-22-10/)　[全卷目录](/wiki/basics/signal-processing/paper-22/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-22-12/)
