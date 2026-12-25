{
  "title": "正负冲激反号的时域结果",
  "description": "东北大学 2020 · 第二题第2小题 · 选择题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-06/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 选择题 · 第二题第2小题

已知 \(f(t)\) 的傅里叶变换是

\[
F(j\omega)=\delta(\omega+\omega_0)-\delta(\omega-\omega_0)
\]

则 \(f(t)\) 为（　）。

**A.**

\[
\frac j\pi\sin\omega_0t
\]

**B.**

\[
\frac j\pi\cos\omega_0t
\]

**C.**

\[
-\frac j\pi\sin\omega_0t
\]

**D.**

\[
-\frac j\pi\cos\omega_0t
\]

## 解题过程

已知

\[
F(j\omega)=\delta(\omega+\omega_0)-\delta(\omega-\omega_0)
\]

求反变换。

**第 1 步**　分别对正负频率冲激作逆变换，两个复指数的差给出正弦。

\[
\frac{e^{j\omega_0t}-e^{-j\omega_0t}}{2\pi}=\frac{j}{\pi}\sin(\omega_0t)
\]

原题若负频率项为正，需把整个式子反号。余弦对应同号冲激，可直接排除。

**第 2 步**　负频率的冲激权重为正，正频率为负。

**第 3 步**　按逆变换各自抽取指数，再用欧拉公式合并。

**第 4 步**

\[
f(t)=\frac{e^{-j\omega_0t}-e^{j\omega_0t}}{2\pi}=-\frac j\pi\sin(\omega_0t).
\]

## 作答

选 C。频谱为实奇函数，时域应为纯虚奇函数，余弦项不可能保留。

---

[← 上一问](/wiki/basics/signal-processing/paper-06-06/)　[全卷目录](/wiki/basics/signal-processing/paper-06/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-06-08/)
