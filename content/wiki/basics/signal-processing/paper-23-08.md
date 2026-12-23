{
  "title": "积分反馈网络的阶跃响应",
  "description": "西安理工大学 2020 年 · 第4题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-23/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

两个积分器串联，一级和二级输出分别乘 −3、−2 回到入口。系统输出取一级的两倍加二级。求单位阶跃零状态响应。

<div class="solve-flow" aria-label="推导顺序"><span>定义积分器入口</span><span>合并双反馈</span><span>分解三个极点</span><span>检查首尾</span></div>

## 原理与推导

入口信号为 \(E\)，则 \(E=F-3E/s-2E/s^2\)，输出 \(Y=2E/s+E/s^2\)。代入 \(F=1/s\)，得

\[
Y=\frac{2s+1}{s(s+1)(s+2)}=\frac1{2s}+\frac1{s+1}-\frac3{2(s+2)}
\]

## 结论与核对

\[
y(t)=[1/2+e^{-t}-1.5e^{-2t}]u(t)
\]

起点为零，终值为 0.5，恰与系统直流增益相等。

---

[← 上一问](/wiki/basics/signal-processing/paper-23-07/)　[全卷目录](/wiki/basics/signal-processing/paper-23/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-23-09/)
