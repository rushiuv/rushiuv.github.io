{
  "title": "分段直线求导后的特殊点",
  "description": "北京交通大学 2017 · 第三题第3小题(2) · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-03/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第三题第3小题(2)

已知信号 \(x(t)\) 的波形如图 1 所示。

（1）利用冲激信号 \(\delta(t)\)、阶跃信号 \(u(t)\) 和斜坡信号 \(r(t)\) 表示 \(x(t)\)。注 \(r(t)=tu(t)\)。

（2）计算 \(x(t)\) 的导数 \(x'(t)\)，并画出其波形。

（3）画出 \(x(-2t-1)\) 的波形。

![题图](/images/signal819/diagrams/03-25.svg)

**本题各问**　[用斜坡记录斜率变化](/wiki/basics/signal-processing/paper-03-25/)　·　**分段直线求导后的特殊点**　·　[翻转压缩时冲激面积如何改变](/wiki/basics/signal-processing/paper-03-27/)

## 解题过程

**本问**　分段直线求导后的特殊点

信号在 \((-1,1)\) 为 \(-t\)，在 \((1,3)\) 为负一，其他处为零，另在 2 有单位冲激。求导并描述图形。

**第 1 步**　先标普通部分的变化：负一处从零跳到 1，负一至一之间斜率为负一，一至三之间斜率为零，三处从负一跳回零。此外还有时刻 2 的独立冲激。斜率变化用斜坡表示，跳变用阶跃表示，原冲激单列。

**第 2 步**　斜段的导数是负一矩形，平台斜率为零。

**第 3 步**　原信号在 \(-1,3\) 各上跳一，导数各有一个单位冲激。

**第 4 步**　在 1 处只有拐角，没有跳跃。

**第 5 步**　冲激求导单独保留。

![分段直线求导后的特殊点](/images/signal819/papers/paper-03-26.svg)

## 作答

\[
\begin{aligned}&x'=-u(t+1)+u(t-1)\\&\quad +\delta(t+1)+\delta(t-3)+\delta'(t-2).\end{aligned}
\]

 普通矩形面积负二，与两处跳变抵消。二处为冲激偶，不能画成普通冲激。

---

[← 上一问](/wiki/basics/signal-processing/paper-03-25/)　[全卷目录](/wiki/basics/signal-processing/paper-03/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-03-27/)
