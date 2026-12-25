{
  "title": "用斜坡响应反求冲激响应",
  "description": "西北工业大学 2020 · 第一题第3小题 · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-25/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第一题第3小题

已知

\[
y(t)=\frac14 t[u(t)-u(t-4)]
\]

\(f(t)=t\cdot u(t)\)，求 \(h(t)\)。

## 解题过程

初始静止 LTI 受到 \(tu(t)\) 激励，输出 \(y=t[u(t)-u(t-4)]/4\)，求 \(h\)。

**第 1 步**　斜坡的二阶导数是单位冲激。第一次对给定输出求导时，四秒处从 1 跳为 0。

\[
y'(t)=\tfrac14[u(t)-u(t-4)]-\delta(t-4)
\]

再求一次导数才是冲激响应。

**第 2 步**　输入二阶导数为冲激，所以 \(h=y''\)。

**第 3 步**　输出在四秒从一跳回零，故一阶导为

\[
[u(t)-u(t-4)]/4-\delta(t-4)
\]

**第 4 步**　再求导得

\[
h=\tfrac14[\delta(t)-\delta(t-4)]-\delta'(t-4)
\]

## 作答

末项必须是冲激导数。与斜坡卷积后正好减去延迟阶跃，消除四秒以后的常数平台。

---

[← 上一问](/wiki/basics/signal-processing/paper-25-02/)　[全卷目录](/wiki/basics/signal-processing/paper-25/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-25-04/)
