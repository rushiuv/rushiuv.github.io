{
  "title": "整体超前与频域求导的先后",
  "description": "中国石油大学 2021 · 第四题(4) · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-30/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第四题(4)

计算下列题目。

（1）

\[
\mathcal F[te^{-j2t}\sin(4t)]
\]

（2）

\[
\mathcal F[e^{-3|t|}\cos(2t)]
\]

（3）

\[
\mathcal F[\frac{\sin[3\pi(t-2)]}{\pi(t-2)}]
\]

（4）已知

\[
f(t)\leftrightarrow F(j\omega)
\]

计算

\[
\mathcal F[(t+2)\cdot f(t+2)]
\]

**本题各问**　[复指数调制与冲激导数](/wiki/basics/signal-processing/paper-30-15/)　·　[双边衰减包络的余弦调制](/wiki/basics/signal-processing/paper-30-16/)　·　[延迟抽样函数的矩形谱](/wiki/basics/signal-processing/paper-30-17/)　·　**整体超前与频域求导的先后**

## 解题过程

**本问**　整体超前与频域求导的先后

已知 \(f(t)\) 的傅里叶变换为 \(F(j\omega)\)，求 \((t+2)f(t+2)\) 的谱。

**第 1 步**　先明确变换中的指数符号和频率单位。对普通连续时间信号，正变换写为

\[
X(j\omega)=\int_{-\infty}^{\infty}x(t)e^{-j\omega t}dt
\]

可先处理各个简单分量，再按线性关系合成。若存在周期项，需另用冲激谱表示。

**第 2 步**　先定义 \(g(t)=tf(t)\)，其谱为

\[
j\,dF(j\omega)/d\omega
\]

**第 3 步**　题中时间因子和信号同时超前两秒，整体就是 \(g(t+2)\)，故在求导完成后再乘超前相位。

## 作答

\[
X=je^{j2\omega}\frac{dF(j\omega)}{d\omega}
\]

若把相位也放进导数，得到的是 \(tf(t+2)\) 的谱。

---

[← 上一问](/wiki/basics/signal-processing/paper-30-17/)　[全卷目录](/wiki/basics/signal-processing/paper-30/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-30-19/)
