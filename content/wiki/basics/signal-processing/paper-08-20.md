{
  "title": "两个负反馈支路共用输出的等效系统",
  "description": "广东工业大学 2021 · 信号与系统 · 题册第 41 页 · 原题 四2 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-08/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

前向先经过 \(h_1[k]=2^ku[k]\) 再经过 \(h_2[k]=\delta[k]\)。总输出分别经两个 \(h_3[k]=u[k]\) 负反馈到两级入口。求总单位样值响应。

<div class="solve-flow" aria-label="推导顺序"><span>从输出列反馈</span><span>代入前向节点</span><span>消去公共因子</span><span>反变换</span></div>

## 原理与推导

记 \(q=z^{-1}\)，则 \(H_1=1/(1-2q),H_2=1,H_3=1/(1-q)\)。第二级为单位系统，故 \(Y=H_1(X-H_3Y)-H_3Y\)。整理后

\[
\frac YX=\frac{1-q}{3-5q+2q^2}=\frac1{3-2q}
\]

## 结论与核对

因果反变换得到 \(h[k]=(2/3)^ku[k]/3\)。分子分母中 \(1-q\) 相消，总输入输出响应衰减，不能凭此断言所有内部状态都稳定。

---

广东工业大学 2021 · 信号与系统 · 题册第 41 页 · 原题 四2 · 条件重述。本卷参考解见答案册 PDF 第 41–44 页。

[← 上一问](/wiki/basics/signal-processing/paper-08-19/)　[全卷目录](/wiki/basics/signal-processing/paper-08/)　[多校试题](/wiki/basics/signal-processing/papers/)
