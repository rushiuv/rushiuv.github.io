{
  "title": "从因果卷积反推斜坡",
  "description": "重庆邮电大学 2021 · 第2题 · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-32/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第2题

已知

\[
f(t)*e^{-t}\varepsilon(t)=(t+e^{-t}-1)\varepsilon(t)
\]

求 \(f(t)\)。

## 解题过程

已知

\[
f* [e^{-t}u(t)]=(t+e^{-t}-1)u(t)
\]

求因果输入。

**第 1 步**　原卷积核的系统函数为 \(1/(s+1)\)，故逆算子是一次求导后再加原函数。

\[
f(t)=y'(t)+y(t)
\]

零点处输出右极限为零，没有额外的冲激项。

**第 2 步**　记输出为 \(y\)。

**第 3 步**　核 \(h=e^{-t}u(t)\) 满足 \(h'+h=\delta\)，因此在卷积两侧做同一个微分加法，就能消掉卷积核。

**第 4 步**　输出右极限为零，求导没有额外冲激。

**第 5 步**

\[
f=y'+y=(1-e^{-t}+t+e^{-t}-1)u(t)
\]

## 作答

得到 \(tu(t)\)。输入从零开始线性爬升，经过惯性系统后起始斜率为零，与题给输出一致。

---

[← 上一问](/wiki/basics/signal-processing/paper-32-01/)　[全卷目录](/wiki/basics/signal-processing/paper-32/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-32-03/)
