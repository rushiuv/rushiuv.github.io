{
  "title": "正实极点为何对应左边信号",
  "description": "西安邮电大学 2021 · 第一题第6小题 · 填空题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-24/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 填空题 · 第一题第6小题

频谱函数

\[
F(j\omega)=\frac1{j\omega-1}
\]

 的傅里叶逆变换 \(f(t)=\)＿＿。

## 解题过程

求 \(1/(j\omega-1)\) 的傅里叶逆变换。

**第 1 步**　采用角频率表示时，连续傅里叶逆变换为

\[
x(t)=\frac1{2\pi}\int_{-\infty}^{\infty}X(j\omega)e^{j\omega t}d\omega
\]

分段谱按非零区间分别积分，冲激谱线则按面积直接抽取对应复指数。

**第 2 步**　将频谱视为 \(1/(s-1)\) 在虚轴的值。

**第 3 步**　收敛域必须含虚轴，因此只能选 \(\Re s<1\)。

**第 4 步**　左边指数积分带一个负号。

## 作答

\[
f=-e^tu(-t).
\]

 右侧增长的 \(e^tu(t)\) 没有普通傅里叶变换，不能选右边解。

---

[← 上一问](/wiki/basics/signal-processing/paper-24-05/)　[全卷目录](/wiki/basics/signal-processing/paper-24/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-24-07/)
