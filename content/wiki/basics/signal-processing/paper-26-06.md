{
  "title": "复频移与时移怎样安排顺序",
  "description": "西南交通大学 2021 · 第一题第6小题 · 选择题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-26/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 选择题 · 第一题第6小题

\[
X(s)=\frac{s+1}{(s+1)^2+1}e^{-(s+1)}
\]

\(\Re\{s\}>-1\) 的原函数为（　）。

**A.** \(e^{-t}\cos t\,u(t-1)\)

**B.** \(e^{-t}\cos t\,u(t)\)

**C.**

\[
e^{-t}\cos(t-1)u(t-1)
\]

**D.**

\[
e^{-(t-1)}\cos(t-1)u(t-1)
\]

## 解题过程

\[
X(s)=e^{-(s+1)}(s+1)/[(s+1)^2+1]
\]

收敛域 \(\Re s>-1\)，求原函数。

**第 1 步**　令 \(p=s+1\)，得到

\[
X=e^{-p}\frac p{p^2+1}
\]

先在新变量下识别延迟一秒的余弦，回到原变量再整体乘 \(e^{-t}\)。指数包络作用于整个延迟信号。

**第 2 步**　先看 \(e^{-s}s/(s^2+1)\)，是余弦延迟一秒后开启。

**第 3 步**　将整式的 \(s\) 换成 \(s+1\)，包括延迟因子在内都随之改变，对应时域乘 \(e^{-t}\)。

## 作答

选 C，

\[
x(t)=e^{-t}\cos(t-1)u(t-1)
\]

包络在 1 秒时是 \(e^{-1}\)，不能错成 1。

---

[← 上一问](/wiki/basics/signal-processing/paper-26-05/)　[全卷目录](/wiki/basics/signal-processing/paper-26/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-26-07/)
