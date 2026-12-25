{
  "title": "宽两秒脉冲列与因果正弦卷积",
  "description": "中国科学院大学 2021 · 第四题 · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-29/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第四题

设 \(f(t)=f_1(t)*f_2(t)\)，\(f_1(t)\)、\(f_2(t)\) 图像如图所示，计算 \(f(t)\) 的表达式，并画图。

![题图](/images/signal819/diagrams/29-22.svg)

## 解题过程

\(f_1\) 从零开始每 3 秒出现一个宽 2 秒、高 1 的矩形，\(f_2=\sin(\pi t)u(t)\)。求卷积并画图。

**第 1 步**　先算一个宽度为 2 的矩形激发的响应。令 \(v\) 为相对矩形起点的时间。

\[
y_0(v)=\int_0^{\min(v,2)}\sin[\pi(v-\tau)]d\tau,\quad v\ge0
\]

当 \(v\ge2\) 时积分正好覆盖一个完整周期，面积为零，不会拖到下一段。

**第 2 步**　先算单个矩形。

**第 3 步**　前两秒卷积积到当前时刻，得 \((1-\cos\pi t)/\pi\)。

**第 4 步**　超过两秒后积分区间包含完整正弦周期，故归零。

**第 5 步**　各迟到矩形只需复制这一结果，间隔为 3 秒。

![宽两秒脉冲列与因果正弦卷积](/images/signal819/papers/paper-29-22.svg)

## 作答

令 \(v=t-3k\)，\(k=0,1,\ldots\)。每段 \(0\le v\le2\) 内输出 \((1-\cos\pi v)/\pi\)，其他为零。画出在 1、4、7 秒达 \(2/\pi\) 的圆滑峰，相邻间隔一秒零线。

---

[← 上一问](/wiki/basics/signal-processing/paper-29-21/)　[全卷目录](/wiki/basics/signal-processing/paper-29/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-29-23/)
