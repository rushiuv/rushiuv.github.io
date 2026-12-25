{
  "title": "负反馈传递函数还原微分方程",
  "description": "海南大学 2021 · 第八题第2小题 · 综合题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-11/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 综合题 · 第八题第2小题

某系统框图如题八图，状态变量选取如图中所示。

（1）列出其状态方程和输出方程。

（2）若输入为 \(f(t)\)，输出为 \(y_1(t)\)，求该系统对应的微分方程。

（3）若输入为 \(f(t)=2\)，求输出 \(y_2(t)\)。

![题图](/images/signal819/diagrams/11-30.svg)

**本题各问**　[含直通项的状态方程](/wiki/basics/signal-processing/paper-11-30/)　·　**负反馈传递函数还原微分方程**　·　[常量输入下的反馈误差信号](/wiki/basics/signal-processing/paper-11-32/)

## 解题过程

**本问**　负反馈传递函数还原微分方程

前向通道 \(G=(s+4)/[(s+1)(s+2)]\)、反馈通道 \(B=1/(s+3)\)，求从输入 \(f\) 到前向输出 \(y_1\) 的微分方程。

**第 1 步**　把一次微分记成 \(D\)，将输出项和输入项分别合并成算子多项式。

\[
P(D)y=Q(D)x
\]

在零初始条件下可把 \(D\) 替换为 \(s\)，系统函数为 \(Q(s)/P(s)\)。有初值时还要另外求初态引起的响应。

**第 2 步**　负反馈给 \(Y_1/F=G/(1+GB)\)。

**第 3 步**　分母为

\[
(s+1)(s+2)(s+3)+(s+4)
\]

分子为 \((s+3)(s+4)\)。

**第 4 步**　展开后依次用微分算子代替 \(s\)。

## 作答

\[
y_1'''+6y_1''+12y_1'+10y_1=f''+7f'+12f
\]

最高阶相差 1，符合前向通道整体的相对阶次。

---

[← 上一问](/wiki/basics/signal-processing/paper-11-30/)　[全卷目录](/wiki/basics/signal-processing/paper-11/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-11-32/)
