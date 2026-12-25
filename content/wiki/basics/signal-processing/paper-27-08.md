{
  "title": "带延迟相位的矩形频谱",
  "description": "长安大学 2021 · 第一题第8小题 · 选择题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-27/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 选择题 · 第一题第8小题

信号 \(f(t)\) 的频谱函数

\[
F(j\omega)=[\varepsilon(\omega+2\pi)-\varepsilon(\omega-2\pi)]e^{-j3\omega}
\]

则 \(f(t)\) 等于（　）。

**A.**

\[
2\mathrm{Sa}[2\pi(t-3)]
\]

**B.**

\[
\mathrm{Sa}[2\pi(t-3)]
\]

**C.** \(\mathrm{Sa}(2\pi t)\)

**D.** \(2\mathrm{Sa}(2\pi t)\)

## 解题过程

频谱在 \(|\omega|<2\pi\) 为 \(e^{-j3\omega}\)，其他处零。求时域信号。

**第 1 步**　先把相位因子与逆变换中的指数合并。

\[
f(t)=\frac1{2\pi}\int_{-2\pi}^{2\pi}e^{j\omega(t-3)}d\omega
\]

波形中心在 3 秒，中心高度是频谱宽度除以 \(2\pi\)，即 2。

**第 2 步**　去掉相位后，矩形谱反变换为 \(\sin(2\pi t)/(\pi t)\)，峰高二。

**第 3 步**　负线性相位使整个波形向右移三秒。

## 作答

选 A，

\[
f=2\mathrm{Sa}(2\pi(t-3)).
\]

 峰位在三，不能只改正弦内部而不改分母。

---

[← 上一问](/wiki/basics/signal-processing/paper-27-07/)　[全卷目录](/wiki/basics/signal-processing/paper-27/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-27-09/)
