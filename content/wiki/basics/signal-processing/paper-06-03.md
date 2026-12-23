{
  "title": "零状态线性的准确含义",
  "description": "东北大学 2020 · 信号与系统 · 题册第 34 页 · 原题 一3 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-06/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

如何定义系统的零状态线性？

<div class="solve-flow" aria-label="推导顺序"><span>每次清零</span><span>分别施加输入</span><span>加权叠加验证</span></div>

## 原理与推导

每次实验都将初始储能清零，记此时的输入输出映射为 \(S_0\)。任意两输入和常系数都应满足 

\[
S_0[af+bg]=aS_0[f]+bS_0[g].
\]

 这同时检验可加性和齐次性。

## 结论与核对

要求的是零状态响应随输入线性变化。若保留相同非零初态，把两次全响应相加会重复计入自由响应。

---

东北大学 2020 · 信号与系统 · 题册第 34 页 · 原题 一3 · 条件重述。本卷参考解见答案册 PDF 第 30–35 页。

[← 上一问](/wiki/basics/signal-processing/paper-06-02/)　[全卷目录](/wiki/basics/signal-processing/paper-06/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-06-04/)
