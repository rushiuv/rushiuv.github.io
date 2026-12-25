{
  "title": "全通系统的瞬时冲激",
  "description": "天津大学 2021 · 第一题第10小题(1c) · 简答题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-21/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 简答题 · 第一题第10小题(1c)

（1）在 LTI 系统中

\[
H(j\omega)=\frac{a-j\omega}{a+j\omega}
\]

\(a>0\)，求 \(H(j\omega)\) 的模、相位，并计算该系统的单位冲激响应。

（2）当 \(a=1\) 时，输入

\[
x(t)=\cos(t/\sqrt3)+\cos t+\cos(\sqrt3t)
\]

求输出。

**本题各问**　[一阶全通的模](/wiki/basics/signal-processing/paper-21-34/)　·　[共轭相除的相位](/wiki/basics/signal-processing/paper-21-35/)　·　**全通系统的瞬时冲激**　·　[三个频率分别产生不同相移](/wiki/basics/signal-processing/paper-21-37/)

## 解题过程

**本问**　全通系统的瞬时冲激

已知

\[
H=(a-j\omega)/(a+j\omega),a>0
\]

求 \(h\)。

**第 1 步**　分子和分母互为共轭，模相等，辐角相反，故

\[
|H|=1,\quad\arg H=-2\arctan(\omega/a)
\]

求时域核时可把分子改写成 \(2a-(a+j\omega)\)，其中常数通道需要单独反演。

**第 2 步**　按分母拆开 \(H=-1+2a/(a+j\omega)\)，常数对应原点脉冲。

**第 3 步**　剩余是衰减率为 \(a\) 的右边指数。

## 作答

\[
h=2ae^{-at}u(t)-\delta(t).
\]

 总面积为一，符合零频增益。

---

[← 上一问](/wiki/basics/signal-processing/paper-21-35/)　[全卷目录](/wiki/basics/signal-processing/paper-21/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-21-37/)
