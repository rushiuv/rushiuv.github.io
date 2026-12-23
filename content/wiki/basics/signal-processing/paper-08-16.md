{
  "title": "阶跃驱动二阶差分的零状态响应",
  "description": "广东工业大学 2021 · 信号与系统 · 题册第 41 页 · 原题 三3(b) · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-08/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

\(y[k]-y[k-1]-2y[k-2]=u[k]\)，求零状态部分。

<div class="solve-flow" aria-label="推导顺序"><span>清空历史</span><span>求常数特解</span><span>匹配前两项</span></div>

## 原理与推导

历史样值全部置零，前两项为 1、2。常数特解满足 \(C-C-2C=1\)，所以 \(C=-1/2\)。齐次解为 \(A2^k+B(-1)^k\)。用前两项定出 \(A=4/3,B=1/6\)。

## 结论与核对

\[
y_{zs}[k]=[\tfrac432^k+\tfrac16(-1)^k-\tfrac12]u[k]
\]

若另有 \(y[-1]=-1,y[-2]=1/4\)，再叠加零输入部分，就得到 \(2^k/3+2(-1)^k/3-1/2\)。

---

广东工业大学 2021 · 信号与系统 · 题册第 41 页 · 原题 三3(b) · 条件重述。本卷参考解见答案册 PDF 第 41–44 页。

[← 上一问](/wiki/basics/signal-processing/paper-08-15/)　[全卷目录](/wiki/basics/signal-processing/paper-08/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-08-17/)
