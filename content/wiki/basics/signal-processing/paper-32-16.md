{
  "title": "从三个延迟阶跃画输入",
  "description": "重庆邮电大学 2021 · 第13题(1) · 作图与分析题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-32/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 作图与分析题 · 第13题(1)

设 \(F(s)\) 和 \(Y(s)\) 分别是信号 \(f(t)\) 和 \(y(t)\) 的单边拉普拉斯变换，

\[
F(s)=\frac1s(1-2e^{-s}+e^{-2s})
\]

\[
Y(s)=\frac{F(s)}{1-e^{-2s}}
\]

分别画出 \(f(t)\) 和 \(y(t)\) 的时域波形图。

**本题各问**　**从三个延迟阶跃画输入**　·　[几何分母如何把波形重复起来](/wiki/basics/signal-processing/paper-32-17/)

## 解题过程

**本问**　从三个延迟阶跃画输入

求

\[
F(s)=(1-2e^{-s}+e^{-2s})/s
\]

 的单边逆变换并画图。

**第 1 步**　将分子中的三个系数看成单位阶跃的跳变量。零秒从 0 升至 1，一秒下降 2 变为负一，两秒再升 1 归零。后一问的分母若按等比级数展开，每项都再延迟两秒。

**第 2 步**　\(1/s\) 表示从原点接通的单位阶跃。

**第 3 步**　每个指数因子让跳变向后推迟相应时间，系数记录跳跃大小。

**第 4 步**

\[
f(t)=u(t)-2u(t-1)+u(t-2)
\]

沿时间轴累加跳变量，先从零升到一，再下降二，最后升一回到零。

![从三个延迟阶跃画输入](/images/signal819/papers/paper-32-16.svg)

## 作答

前一秒为正一，后一秒为负一，其他区间为零。两段面积抵消，故 \(F(0)\) 的极限为零。

---

[← 上一问](/wiki/basics/signal-processing/paper-32-15/)　[全卷目录](/wiki/basics/signal-processing/paper-32/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-32-17/)
