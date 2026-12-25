{
  "title": "由最高次项直接读初值",
  "description": "长安大学 2021 · 第二题第7小题 · 填空题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-27/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 填空题 · 第二题第7小题

已知 \(f(t)\) 的拉普拉斯变换为 \(F(s)\)，且

\[
F(s)=\frac{s^2+2s+1}{s(s+2)(s+3)}
\]

则原函数的初值 \(f(0)=\)＿＿。

## 解题过程

求

\[
F=(s^2+2s+1)/[s(s+2)(s+3)]
\]

 对应因果函数的右初值。

**第 1 步**　先乘 \(s\)，消去分母原点因子。

\[
sF(s)=\frac{1+2/s+1/s^2}{(1+2/s)(1+3/s)}
\]

当正实变量无限增大，分子分母均趋于 1。

**第 2 步**　函数无直接冲激，初值定理取 \(sF\) 在正无穷的极限。

**第 3 步**　消掉分母的 \(s\) 后分子与分母同阶，首项均为一。

## 作答

\[
f(0^+)=1.
\]

 分母中的原点极点会影响长期值，不妨碍此处初值计算。

---

[← 上一问](/wiki/basics/signal-processing/paper-27-16/)　[全卷目录](/wiki/basics/signal-processing/paper-27/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-27-18/)
