{
  "title": "三脉冲间距翻倍能否由原波形推出",
  "description": "南京大学 2021 · 第三题 · 综合题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-17/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 综合题 · 第三题

一个 LTI 系统，输入信号 \(x_1(t)\) 产生的零状态响应是 \(y_1(t)\)，如图所示。画出输入信号 \(x_2(t)\) 产生的零状态响应 \(y_2(t)\) 的波形。

![题图](/images/signal819/diagrams/17-16.svg)

## 解题过程

输入一为相同三角脉冲分别从 0、1、2 起始，输入二把起始点改为 0、2、4。第一输出从 0 到 1 线性升至单位高，维持到 3，在 4 降至零。求第二输出。

**第 1 步**　令 \(D\) 表示延迟一秒。第一种输入对应 \(1+D+D^2\)，第二种对应 \(1+D^2+D^4\)。

\[
(1+D+D^2)(1-D+D^2)=1+D^2+D^4
\]

同一 LTI 系统的输出也可用这一组延迟和加减组合。

**第 2 步**　令 \(D\) 表示延迟一秒。

**第 3 步**　两种输入的排列满足

\[
(1+D+D^2)(1-D+D^2)=1+D^2+D^4
\]

**第 4 步**　因此可以把第一输入、其延迟一秒的负副本和延迟两秒的副本相加。

**第 5 步**　线性时不变性允许把完全相同的操作移到输出。

![三脉冲间距翻倍能否由原波形推出](/images/signal819/papers/paper-17-16.svg)

## 作答

\[
y_2(t)=y_1(t)-y_1(t-1)+y_1(t-2)
\]

连接

\[
(0,0),(1,1),(2,0),(3,1),(4,0),(5,1),(6,0)
\]

汇编称无解，其实等间隔结构提供了有限组合。

---

[← 上一问](/wiki/basics/signal-processing/paper-17-15/)　[全卷目录](/wiki/basics/signal-processing/paper-17/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-17-17/)
