{
  "title": "用斜坡记录斜率变化",
  "description": "北京交通大学 2017 · 第三题第3小题(1) · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-03/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第三题第3小题(1)

已知信号 \(x(t)\) 的波形如图 1 所示。

（1）利用冲激信号 \(\delta(t)\)、阶跃信号 \(u(t)\) 和斜坡信号 \(r(t)\) 表示 \(x(t)\)。注 \(r(t)=tu(t)\)。

（2）计算 \(x(t)\) 的导数 \(x'(t)\)，并画出其波形。

（3）画出 \(x(-2t-1)\) 的波形。

![题图](/images/signal819/diagrams/03-25.svg)

**本题各问**　**用斜坡记录斜率变化**　·　[分段直线求导后的特殊点](/wiki/basics/signal-processing/paper-03-26/)　·　[翻转压缩时冲激面积如何改变](/wiki/basics/signal-processing/paper-03-27/)

## 解题过程

**本问**　用斜坡记录斜率变化

波形在 \((-1,1)\) 为 \(-t\)，在 \((1,3)\) 为 \(-1\)，其余普通部分为零，另有位于 2 的单位冲激。用阶跃、斜坡和冲激表示。

**第 1 步**　先标普通部分的变化：负一处从零跳到 1，负一至一之间斜率为负一，一至三之间斜率为零，三处从负一跳回零。此外还有时刻 2 的独立冲激。斜率变化用斜坡表示，跳变用阶跃表示，原冲激单列。

**第 2 步**　在 \(-1\) 处上跳一且斜率减一，故先写 \(u(t+1)-r(t+1)\)，其中 \(r(t)=tu(t)\)。

**第 3 步**　到 1 时斜率恢复零，加 \(r(t-1)\)。

**第 4 步**　到 3 时再上跳一，最后单独放入冲激。

![用斜坡记录斜率变化](/images/signal819/papers/paper-03-25.svg)

## 作答

\[
\begin{aligned}&x=u(t+1)-r(t+1)\\&\quad +r(t-1)+u(t-3)+\delta(t-2).\end{aligned}
\]

 检查 \(t>3\) 时两条斜坡合计为负二，恰好抵消两个阶跃。

---

[← 上一问](/wiki/basics/signal-processing/paper-03-24/)　[全卷目录](/wiki/basics/signal-processing/paper-03/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-03-26/)
