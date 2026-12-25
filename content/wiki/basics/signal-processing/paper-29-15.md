{
  "title": "两个反号冲激形成中心差分",
  "description": "中国科学院大学 2021 · 第二题第5小题 · 填空题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-29/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 填空题 · 第二题第5小题

\(f_1(t)=\cos\omega t\)，

\[
f_2(t)=\delta(t+1)-\delta(t-1)
\]

则 \(f_1(t)*f_2(t)=\)（　）。

## 解题过程

求

\[
\cos(\omega t)*[\delta(t+1)-\delta(t-1)]
\]

**第 1 步**　移位冲激与余弦卷积产生一前一后两个副本。

\[
y(t)=\cos(\omega t+\omega)-\cos(\omega t-\omega)
\]

展开后两个余弦乘积抵消，两个负的正弦乘积相加。

**第 2 步**　提前一秒的冲激产生

\[
\cos(\omega t+\omega)
\]

延迟一秒的产生

\[
\cos(\omega t-\omega)
\]

**第 3 步**　按给定次序相减，再应用余弦和差公式。

## 作答

\[
-2\sin(\omega t)\sin\omega
\]

若角频率为 \(\pi\) 的整数倍，两份波形相同，结果为零。

---

[← 上一问](/wiki/basics/signal-processing/paper-29-14/)　[全卷目录](/wiki/basics/signal-processing/paper-29/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-29-16/)
