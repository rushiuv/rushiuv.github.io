{
  "title": "单边复指数的广义频谱",
  "description": "陆军工程大学 2021 · 第一题第2小题 · 选择题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-15/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 选择题 · 第一题第2小题

信号 \(2e^{-j3t}u(t)\) 的傅里叶变换为（　）。

**A.** \(\frac2{j\omega+3}\)

**B.** \(\frac2{j(\omega+3)}\)

**C.**

\[
2\pi\delta(\omega+3)+\frac2{j(\omega+3)}
\]

**D.**

\[
2\pi\delta(\omega-3)+\frac2{j(\omega-3)}
\]

## 解题过程

求 \(2e^{-j3t}u(t)\) 的傅里叶变换。

**第 1 步**　先用收敛因子把阶跃正则化。

\[
\int_0^\infty e^{-(\epsilon+j\omega)t}dt=\frac1{\epsilon+j\omega},\quad\epsilon>0
\]

令其趋于零的广义极限既含主值项，又含直流冲激。乘载波后两项都向负频率平移。

**第 2 步**　阶跃的广义谱由直流冲激和主值项组成。

**第 3 步**　乘负频率复指数向左搬移三，外部二同时乘到两部分。

**第 4 步**

\[
F=2\pi\delta(\omega+3)+2\,\mathrm{pv}\frac1{j(\omega+3)}.
\]

## 作答

选 C。时间单边截断增加主值项，不能只保留无限长复指数的谱线。

---

[← 上一问](/wiki/basics/signal-processing/paper-15-01/)　[全卷目录](/wiki/basics/signal-processing/paper-15/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-15-03/)
