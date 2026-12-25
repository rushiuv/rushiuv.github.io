{
  "title": "冲激抽样的时钟会跟着输入走吗",
  "description": "武汉理工大学 2021 · 第二题(2) · 分析题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-22/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 分析题 · 第二题(2)

已知

\[
r(t)=\sum_{k=0}^{\infty}e(t)\delta(t-kT)
\]

则该系统是否线性？时不变？因果？稳定？

**本题各问**　[冲激抽样是否线性](/wiki/basics/signal-processing/paper-22-08/)　·　**冲激抽样的时钟会跟着输入走吗**　·　[采样时刻与因果性](/wiki/basics/signal-processing/paper-22-10/)　·　[样值有界和冲激列有界的差别](/wiki/basics/signal-processing/paper-22-11/)

## 解题过程

**本问**　冲激抽样的时钟会跟着输入走吗

\[
r=\sum_{k=0}^\infty e(t)\delta(t-kT)
\]

\(T>0\)，判断时不变性。

**第 1 步**　用冲激的筛选性质逐项化简。

\[
r(t)=\sum_{k=0}^{\infty}e(kT)\delta(t-kT)
\]

采样时刻固定。检验叠加性时只需看各冲激权重，检验平移时还要核对冲激位置。

**第 2 步**　用恒定输入一测试。

**第 3 步**　先延迟半个采样间隔再抽样，输入仍为一，冲激仍在整倍时刻。

**第 4 步**　先抽样再延迟，冲激全部移至半整数倍时刻。

## 作答

两者不等，系统时变。即使输入完全相同，平移输出还会平移采样时钟。

---

[← 上一问](/wiki/basics/signal-processing/paper-22-08/)　[全卷目录](/wiki/basics/signal-processing/paper-22/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-22-10/)
