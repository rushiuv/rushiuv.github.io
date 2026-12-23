{
  "title": "三脉冲间距翻倍能否由原波形推出",
  "description": "南京大学 2021 年 · 第三题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-17/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

输入一为相同三角脉冲分别从 0、1、2 起始，输入二把起始点改为 0、2、4。第一输出从 0 到 1 线性升至单位高，维持到 3，在 4 降至零。求第二输出。

![三脉冲间距翻倍能否由原波形推出](/images/signal819/papers/paper-17-16.svg)

<div class="solve-flow" aria-label="推导顺序"><span>一秒间距</span><span>减去延迟一秒</span><span>加回延迟两秒</span><span>三个三角峰</span></div>

## 原理与推导

令 \(D\) 表示延迟一秒。两种输入的排列满足 \((1+D+D^2)(1-D+D^2)=1+D^2+D^4\)。因此可以把第一输入、其延迟一秒的负副本和延迟两秒的副本相加。线性时不变性允许把完全相同的操作移到输出。

## 结论与核对

\[
y_2(t)=y_1(t)-y_1(t-1)+y_1(t-2)
\]

连接 \((0,0),(1,1),(2,0),(3,1),(4,0),(5,1),(6,0)\)。看似无解，其实等间隔结构提供了有限组合。

---

[← 上一问](/wiki/basics/signal-processing/paper-17-15/)　[全卷目录](/wiki/basics/signal-processing/paper-17/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-17-17/)
