{
  "title": "因果性如何由虚部恢复实部",
  "description": "清华大学 2022 · 第六题(1) · 证明题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-18/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 证明题 · 第六题(1)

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

**本题各问**　**因果性如何由虚部恢复实部**　·　[由实部恢复虚部时为何带负号](/wiki/basics/signal-processing/paper-18-48/)

## 解题过程

**本问**　因果性如何由虚部恢复实部

设因果冲激响应无直接冲激且满足傅里叶及主值积分条件，\(H=R+jX\)，证明实部与虚部的希尔伯特关系。

**第 1 步**　将阶跃谱分成原点冲激和主值两项。

\[
U=\pi\delta(\omega)+\mathrm{pv}\frac1{j\omega}
\]

时域乘积对应频域卷积，第一项与 \(H\) 卷积再除以 \(2\pi\) 后恰好给出 \(H/2\)。

**第 2 步**　因 \(h=hu\)，利用阶跃谱

\[
\pi\delta(\omega)+1/(j\omega)
\]

 和时乘频卷，将右侧半个 \(H\) 移到左边。

**第 3 步**　记

\[
\mathcal H g=\frac1\pi\mathrm{pv}\int_{-\infty}^{\infty}\frac{g(\lambda)}{\omega-\lambda}d\lambda
\]

则 \(H=-j\mathcal H H\)。

## 作答

比较实部得

\[
R(\omega)=\frac1\pi\mathrm{pv}\int_{-\infty}^{\infty}\frac{X(\lambda)}{\omega-\lambda}d\lambda.
\]

 若存在直接常数增益，需要先扣除再恢复。

---

[← 上一问](/wiki/basics/signal-processing/paper-18-46/)　[全卷目录](/wiki/basics/signal-processing/paper-18/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-18-48/)
