{
  "title": "时间翻转不改变冲激面积",
  "description": "华北电力大学 2021 · 第一题第6小题 · 选择题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-12/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 选择题 · 第一题第6小题

下列关于冲激函数性质的表达式不正确的是（　）。

**A.**

\[
f(t)\delta(t)=f(0)\delta(t)
\]

**B.**

\[
\delta(at)=\frac1a\delta(t)
\]

**C.**

\[
\int_{-\infty}^t\delta(\tau)d\tau=\varepsilon(t)
\]

**D.** \(\delta(-t)=\delta(t)\)

## 解题过程

比较冲激抽取、尺度变换、积分得阶跃和偶对称，哪条写成

\[
\delta(at)=\delta(t)/a
\]

 时出错？

**第 1 步**　取 \(a=-1\) 验证尺度公式。错误写法预言冲激反号，但单位冲激为偶分布，反折后面积仍为 1。

\[
\delta(at)=\frac{\delta(t)}{|a|},\quad a\ne0
\]

**第 2 步**　对负尺度，换元会同时反转积分上下限，抵消微分中的负号。

**第 3 步**　故

\[
\delta(at)=\delta(t)/|a|,\quad a\ne0.
\]

 取负一立即验证偶对称性。

## 作答

选 B。取正尺度时原写法凑巧成立，因此要用负尺度检验。

---

[← 上一问](/wiki/basics/signal-processing/paper-12-05/)　[全卷目录](/wiki/basics/signal-processing/paper-12/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-12-07/)
