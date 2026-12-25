{
  "title": "由实部恢复虚部时为何带负号",
  "description": "清华大学 2022 · 第六题(2) · 证明题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-18/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 证明题 · 第六题(2)

已知 \(h(t)\) 为因果系统，\(H(j\omega)\) 为 \(h(t)\) 的傅里叶变换，且有

\[
H(j\omega)=R(\omega)+jX(\omega)
\]

证明希尔伯特变换。

\[
R(\omega)=\frac1\pi\int_{-\infty}^\infty\frac{X(\lambda)}{\omega-\lambda}d\lambda
\]

\[
X(\omega)=-\frac1\pi\int_{-\infty}^\infty\frac{R(\lambda)}{\omega-\lambda}d\lambda
\]

**本题各问**　[因果性如何由虚部恢复实部](/wiki/basics/signal-processing/paper-18-47/)　·　**由实部恢复虚部时为何带负号**

## 解题过程

**本问**　由实部恢复虚部时为何带负号

假定因果 \(h\) 无直接冲激且主值积分存在，频响 \(H=R+jX\)，证明虚部对实部的关系。

**第 1 步**　因果条件给出 \(h=hu\)。把阶跃频谱中的冲激项单独提出，卷积中这一项的系数是 \(\pi/(2\pi)\)，于是

\[
H=\frac H2+\frac1{2j}\mathcal H H
\]

这里希尔伯特变换核取主值。提取虚部时注意 \(1/j=-j\)。

**第 2 步**　由 \(h=hu\) 变换得

\[
H=H/2+H*[1/(j\omega)]/(2\pi)
\]

**第 3 步**　移项后卷积核外提出 \(1/j=-j\)，乘 \(R+jX\) 变为 \(X-jR\)，因此虚部来自负实部的主值积分。

## 作答

\[
X(\omega)=-\frac1\pi\mathrm{pv}\int_{-\infty}^{\infty}\frac{R(\lambda)}{\omega-\lambda}d\lambda.
\]

 采用正变换核 \(e^{-j\omega t}\)，改变约定时须同时调整符号。

---

[← 上一问](/wiki/basics/signal-processing/paper-18-47/)　[全卷目录](/wiki/basics/signal-processing/paper-18/)　[多校试题](/wiki/basics/signal-processing/papers/)
