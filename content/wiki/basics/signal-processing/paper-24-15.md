{
  "title": "等幅还要等延迟",
  "description": "西安邮电大学 2021 · 第二题第4小题 · 选择题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-24/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 选择题 · 第二题第4小题

信号

\[
f(t)=\cos(10t)\cos(1000t)
\]

 通过下述系统后，不失真的是（　）。

**A.**

\[
H(s)=\frac{s+3}{(s+1)(s+2)}
\]

**B.**

\[
H(s)=\frac{(s-1)(s-2)}{(s+1)(s+2)}
\]

**C.**

\[
H(j\omega)=[\varepsilon(\omega+1100)-\varepsilon(\omega-1100)]e^{-j5\omega}
\]

**D.**

\[
h(t)=\mathrm{Sa}(5t)\cos(1000t)
\]

## 解题过程

\(f=\cos10t\cos1000t\)，从一般低通、全通、截止 1100 且延迟五的理想低通、以千为中心半宽五的带通中选无失真者。

**第 1 步**　展开输入以确定实际需要通过的两个频点。

\[
f(t)=\tfrac12[\cos(1010t)+\cos(990t)]
\]

截止 1100 的低通能同时通过二者。还须两处相位都对应同一延迟，仅保证幅度不变不充分。

**第 2 步**　积化和差后两线为 990 与 1010。

**第 3 步**　理想低通同时通过且统一乘 \(e^{-j5\omega}\)。

**第 4 步**　窄带通两线都挡掉，普通低通幅值不同，全通虽等幅但相位不保证同一延迟。

## 作答

选 C，\(y=f(t-5)\)。先确定边带位置，再核查幅度和相位条件。

---

[← 上一问](/wiki/basics/signal-processing/paper-24-14/)　[全卷目录](/wiki/basics/signal-processing/paper-24/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-24-16/)
