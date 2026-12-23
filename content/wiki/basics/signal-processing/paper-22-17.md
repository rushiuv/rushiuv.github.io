{
  "title": "阶跃启动的零状态响应",
  "description": "武汉理工大学 2021 年 · 第五题(2)（1）",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-22/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

系统初始松弛，\(H=2(s-1)/[(s+1)(s+2)]\)，输入单位阶跃，求零状态响应。

<div class="solve-flow" aria-label="推导顺序"><span>乘阶跃变换</span><span>求三个留数</span><span>还原时间函数</span></div>

## 原理与推导

输出变换等于系统函数乘 \(1/s\)。在零、负一、负二三个极点分别求留数，得到负一、四、负三，均对应从原点开启的右边信号。

\[
r_{zs}=(-1+4e^{-t}-3e^{-2t})u(t)
\]

## 结论与核对

初始值为零，终值负一，符合直流增益。前两秒的启动过程不能仅靠直流增益表示。

---

[← 上一问](/wiki/basics/signal-processing/paper-22-16/)　[全卷目录](/wiki/basics/signal-processing/paper-22/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-22-17b/)
