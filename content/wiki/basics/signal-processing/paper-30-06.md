{
  "title": "延时多项式的拉普拉斯反变换",
  "description": "中国石油大学 2021 · 第一题第5小题 · 简答题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-30/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 简答题 · 第一题第5小题

计算

\[
F(s)=\frac{(1-e^{-s})^2}{s}
\]

 的单边拉普拉斯逆变换 \(f(t)\)。

## 解题过程

求 \(F(s)=(1-e^{-s})^2/s\) 的单边拉普拉斯反变换。

**第 1 步**　将平方展开后逐项除以 \(s\)。

\[
F(s)=\frac1s-\frac{2e^{-s}}s+\frac{e^{-2s}}s
\]

每项都符合延迟阶跃的变换对，延迟量由指数中 \(-s\) 的系数给出。

**第 2 步**　先展开平方，三项的系数是 \(1,-2,1\)。

**第 3 步**　基本对 \(1/s\) 对应单位阶跃。

**第 4 步**　乘 \(e^{-as}\) 使这个阶跃延迟到 \(a\)，故三个跳变分别在 0、1、2 秒发生。

## 作答

\[
f=u(t)-2u(t-1)+u(t-2)
\]

头一秒为 1，第二秒为负一，此后抵消为零。

---

[← 上一问](/wiki/basics/signal-processing/paper-30-05/)　[全卷目录](/wiki/basics/signal-processing/paper-30/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-30-07/)
