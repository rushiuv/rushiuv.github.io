{
  "title": "接通瞬间为什么多出冲激",
  "description": "重庆邮电大学 2021 · 第1题 · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-32/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第1题

某系统

\[
y(t)=\frac d{dt}[f(t)]
\]

当输入信号

\[
f(t)=e^{-2t}\varepsilon(t)
\]

求系统输出 \(y(t)\)。

## 解题过程

微分器输入为 \(e^{-2t}u(t)\)。求包含零时刻的完整输出。

**第 1 步**　右侧函数在接通瞬间从零跃变至 1，导数中对应一个面积为 1 的冲激。

\[
\frac d{dt}e^{-2t}=-2e^{-2t},\quad t>0
\]

常规导数在正半轴的积分为负一，与冲激面积相消。

**第 2 步**　指数段在正时间光滑，斜率为负。

**第 3 步**　接通时信号从零跳到一，导数还必须包含面积为一的冲激。

**第 4 步**　按乘积法则，阶跃的导数为冲激，冲激前的指数只取零点值。

**第 5 步**

\[
y(t)=\delta(t)-2e^{-2t}u(t)
\]

## 作答

积分核对时整条导数面积应为零，因为输入在两端都趋零。正冲激的面积一正好抵消后面的负面积。

---

[全卷目录](/wiki/basics/signal-processing/paper-32/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-32-02/)
