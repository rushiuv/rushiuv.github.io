{
  "title": "识别指数正弦与指数余弦的卷积",
  "description": "电子科技大学 2021 · 第七题 · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-05/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第七题

已知信号

\[
\small x(n)=\left\{b^n\sum_{k=0}^n(\tfrac ab)^k\cos\omega_0k\cdot\sin\omega_0(n-k)\right\}u(n)
\]

计算双边 \(z\) 变换 \(X(z)\)，并给出收敛域。

## 解题过程

求

\[
\small x[n]=u[n]\sum_{k=0}^na^kb^{n-k}\cos(\omega_0k)\sin(\omega_0(n-k))
\]

 的双边 Z 变换与收敛域。

**第 1 步**　令两个因子分别为 \(p[n]\) 和 \(q[n]\)。

\[
p[n]=a^n\cos(\omega_0 n)u[n]
\]

\[
q[n]=b^n\sin(\omega_0 n)u[n]
\]

两个阶跃使卷积只需从零累加到 \(n\)，恰好产生题中求和式，故两份变换直接相乘。

**第 2 步**　求和中一项依赖 \(k\)，另一项依赖 \(n-k\)，且两者都从零开始，这是两个右边序列的卷积。

**第 3 步**　用欧拉公式展开，几何级数求和后记

\[
D_c=z^2-2cz\cos\omega_0+c^2
\]

## 作答

\[
X(z)=\frac{z(z-a\cos\omega_0)}{D_a}\frac{bz\sin\omega_0}{D_b}
\]

通常收敛域为 \(|z|>\max(|a|,|b|)\)。若出现消极点按化简后最外极点重判，正弦序列恒零时整体为零。

---

[← 上一问](/wiki/basics/signal-processing/paper-05-21/)　[全卷目录](/wiki/basics/signal-processing/paper-05/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-05-23/)
