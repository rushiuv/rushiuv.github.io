{
  "title": "用频率响应求稳态余弦",
  "description": "南昌大学 2021 · 信号与系统 · 题册第 74 页 · 原题 17(2) · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-16/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

\(H=(s+1)/[(s+2)(s+3)]\)，输入 \(5\cos t\,u(t)\)，求零状态响应中的稳态部分。

<div class="solve-flow" aria-label="推导顺序"><span>剥离暂态</span><span>代入单位角频率</span><span>余弦保相</span></div>

## 原理与推导

极点负二和负三带来的启动项最终衰减。剩下的余弦只受角频率一处复增益影响。

\[
H(j)=\frac{1+j}{(2+j)(3+j)}=\frac15
\]

## 结论与核对

稳态输出为 \(\cos t\)。相位不变，幅度缩为五分之一。完整零状态输出还包含 \(2e^{-2t}-3e^{-3t}\)。

---

南昌大学 2021 · 信号与系统 · 题册第 74 页 · 原题 17(2) · 条件重述。本卷参考解见答案册 PDF 第 83–88 页。

[← 上一问](/wiki/basics/signal-processing/paper-16-21/)　[全卷目录](/wiki/basics/signal-processing/paper-16/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-16-23/)
