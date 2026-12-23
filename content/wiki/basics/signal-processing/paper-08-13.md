{
  "title": "两级积分框图的冲激响应",
  "description": "广东工业大学 2021 · 信号与系统 · 题册第 41 页 · 原题 三2(a) · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-08/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

两个积分器串联，两级输出分别以 3、2 负反馈至入口，最终输出是第一级加第二级的三倍。求冲激响应。

<div class="solve-flow" aria-label="推导顺序"><span>定义误差</span><span>两次积分</span><span>消去反馈</span><span>留数反演</span></div>

## 原理与推导

令入口误差为 \(E\)，两级输出分别为 \(E/s,E/s^2\)，故 \(E=F-3E/s-2E/s^2\)。输出取 \(E/s+3E/s^2\)，消去误差得

\[
H(s)=\frac{s+3}{(s+1)(s+2)}=\frac2{s+1}-\frac1{s+2}
\]

## 结论与核对

因果反变换得 \(h(t)=(2e^{-t}-e^{-2t})u(t)\)。两个反馈系数进入分母，输出加权决定分子。

---

广东工业大学 2021 · 信号与系统 · 题册第 41 页 · 原题 三2(a) · 条件重述。本卷参考解见答案册 PDF 第 41–44 页。

[← 上一问](/wiki/basics/signal-processing/paper-08-12/)　[全卷目录](/wiki/basics/signal-processing/paper-08/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-08-14/)
