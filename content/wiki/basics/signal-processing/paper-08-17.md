{
  "title": "用两组全响应消去初始状态",
  "description": "广东工业大学 2021 · 信号与系统 · 题册第 41 页 · 原题 三4 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-08/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

一阶线性时不变系统初值为 1、2 时，输入分别为 \(u[k],ku[k]\)，全响应分别为 \(u[k]/2,(k-1)u[k]\)。求 \((1/2)^ku[k]\) 的零状态输出。

<div class="solve-flow" aria-label="推导顺序"><span>两组相减</span><span>初值抵消</span><span>输入等于输出</span><span>单位系统</span></div>

## 原理与推导

题面第二次把全响应误标成输入，按上下文视作输出。第二组减第一组两倍，初值变成零。新输入与新输出都为 \((k-2)u[k]\)。其变换不恒为零，由有理系统函数相乘关系得到 \(H(z)=1\)。

## 结论与核对

\[
y_{zs}[k]=(1/2)^ku[k]
\]

这个推理依赖初值按同一状态坐标线性缩放。单独用任一全响应除以输入会混入初始状态。

---

广东工业大学 2021 · 信号与系统 · 题册第 41 页 · 原题 三4 · 条件重述。本卷参考解见答案册 PDF 第 41–44 页。

[← 上一问](/wiki/basics/signal-processing/paper-08-16/)　[全卷目录](/wiki/basics/signal-processing/paper-08/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-08-18/)
