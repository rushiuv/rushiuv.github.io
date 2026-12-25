{
  "title": "从频响分离直通冲激",
  "description": "陆军工程大学 2021 · 第二题第5小题 · 填空题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-15/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 填空题 · 第二题第5小题

已知某系统的系统函数为

\[
H(\omega)=\frac{2-j\omega}{1+j\omega}
\]

则该系统的单位冲激响应 \(h(t)\) 为＿＿。

## 解题过程

求

\[
H(j\omega)=(2-j\omega)/(1+j\omega)
\]

 的冲激响应。

**第 1 步**　分子与分母同次，不能直接把整个式子认成衰减指数。

\[
2-j\omega=-(1+j\omega)+3
\]

拆开后常数项负一对应原点的负单位冲激。

**第 2 步**　分子写成 \(3-(1+j\omega)\)，于是

\[
H=-1+\frac3{1+j\omega}.
\]

 第一项是全频率恒定增益。

**第 3 步**　时域为负单位冲激，第二项是右边指数。

## 作答

\[
h=3e^{-t}u(t)-\delta(t).
\]

 总面积二，符合直流值。高频极限为负一，必须保留瞬时项。

---

[← 上一问](/wiki/basics/signal-processing/paper-15-11/)　[全卷目录](/wiki/basics/signal-processing/paper-15/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-15-13/)
