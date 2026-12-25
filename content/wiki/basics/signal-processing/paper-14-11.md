{
  "title": "冲激导数乘零点函数",
  "description": "昆明理工大学 2021 · 第二题第1小题 · 填空题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-14/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 填空题 · 第二题第1小题

信号

\[
f(t)=(1-t)\frac d{dt}[e^{-(t-1)}\delta(t-1)]
\]

 的傅里叶变换为＿＿。

## 解题过程

求

\[
(1-t)\frac d{dt}[e^{-(t-1)}\delta(t-1)]
\]

 的频谱。

**第 1 步**　先利用冲激抽取将括号中的指数替换为 1。再使用分布乘积公式。

\[
g(t)\delta'(t-a)=g(a)\delta'(t-a)-g'(a)\delta(t-a)
\]

这里 \(g(1)=0\)，\(g'(1)=-1\)，因此只剩单位移位冲激。

**第 2 步**　先利用冲激抽样，把中括号化成 \(\delta(t-1)\)。

**第 3 步**　求导后是冲激导数。

**第 4 步**　应用

\[
(t-a)\delta'(t-a)=-\delta(t-a)
\]

外部系数恰好多一个负号。

## 作答

得到 \(\delta(t-1)\)，频谱为 \(e^{-j\omega}\)。冲激导数不满足直接代入零点的简化法。

---

[← 上一问](/wiki/basics/signal-processing/paper-14-10/)　[全卷目录](/wiki/basics/signal-processing/paper-14/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-14-12/)
