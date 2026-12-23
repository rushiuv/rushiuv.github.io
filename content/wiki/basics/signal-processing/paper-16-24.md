{
  "title": "输出方程如何读取支路正负号",
  "description": "南昌大学 2021 · 信号与系统 · 题册第 75 页 · 原题 18(2) · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-16/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

状态顺序为 \(x_1,x_2,x_3\)，末加法器正端接 \(x_1\)，负端接增益二的 \(x_2\)，第三状态只回馈前级，写输出方程。

<div class="solve-flow" aria-label="推导顺序"><span>第一状态正入</span><span>第二状态减两倍</span><span>无直通项</span></div>

## 原理与推导

输出端没有延迟元件，按当前节点电平直接组合。负端系数必须带负号。第三路没有直接连入输出，外部输入也没有直达项。

\[
y[n]=x_1[n]-2x_2[n]
\]

## 结论与核对

因此输出行向量 \(C=[1,-2,0]\)，直通项 \(D=0\)。第三状态仍会通过递推影响未来输出。

---

南昌大学 2021 · 信号与系统 · 题册第 75 页 · 原题 18(2) · 条件重述。本卷参考解见答案册 PDF 第 83–88 页。

[← 上一问](/wiki/basics/signal-processing/paper-16-23/)　[全卷目录](/wiki/basics/signal-processing/paper-16/)　[多校试题](/wiki/basics/signal-processing/papers/)
