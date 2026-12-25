{
  "title": "单位矩形谱的反变换",
  "description": "西安邮电大学 2021 · 第二题第7小题 · 选择题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-24/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 选择题 · 第二题第7小题

已知信号 \(f(t)\) 的傅里叶变换为

\[
F(j\omega)=\varepsilon(\omega+\omega_0)-\varepsilon(\omega-\omega_0)
\]

则 \(f(t)\) 等于（　）。

**A.**

\[
\frac{\omega_0}\pi\mathrm{Sa}(\frac{\omega_0t}2)
\]

**B.**

\[
\frac{\omega_0}\pi\mathrm{Sa}(\omega_0t)
\]

**C.**

\[
2\omega_0\mathrm{Sa}(\omega_0t)
\]

**D.**

\[
2\omega_0\mathrm{Sa}(\frac{\omega_0t}2)
\]

## 解题过程

求

\[
u(\omega+\omega_0)-u(\omega-\omega_0)
\]

 的时域波形，\(\omega_0>0\)。

**第 1 步**　从两个阶跃的差读出积分限。

\[
f(t)=\frac1{2\pi}\int_{-\omega_0}^{\omega_0}e^{j\omega t}d\omega=\frac{e^{j\omega_0t}-e^{-j\omega_0t}}{2\pi jt}
\]

在原点取极限应为 \(\omega_0/\pi\)，可核对系数。

**第 2 步**　只需在负截止到正截止积分复指数，虚部因奇对称抵消，得到

\[
\sin(\omega_0t)/(\pi t)
\]

**第 3 步**　按抽样函数归一化提取幅度。

## 作答

选 B，

\[
f=\frac{\omega_0}{\pi}\mathrm{Sa}(\omega_0t).
\]

 原点高度为带宽除以 \(2\pi\)。

---

[← 上一问](/wiki/basics/signal-processing/paper-24-17/)　[全卷目录](/wiki/basics/signal-processing/paper-24/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-24-19/)
