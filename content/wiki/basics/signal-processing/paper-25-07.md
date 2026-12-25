{
  "title": "负频率的复特征函数",
  "description": "西北工业大学 2020 · 第一题第7小题 · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-25/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第一题第7小题

已知

\[
H(j\omega)=\frac1{j\omega+2}
\]

\(f(t)=e^{-2jt}\)，求 \(y(t)\)。

## 解题过程

\[
H(j\omega)=1/(2+j\omega)
\]

输入为双边 \(e^{-2jt}\)，求输出。

**第 1 步**　输入的角频率为负二。代入后用分母共轭有理化。

\[
H(-2j)=\frac1{2-2j}=\frac{1+j}{4}
\]

正虚部表示相位增加四分之一圆周率。

**第 2 步**　复指数的角频率由 \(jt\) 前带符号的系数确定。

**第 3 步**　把负二代入频响，得到 \(1/(2-2j)=(1+j)/4\)。

**第 4 步**

\[
y(t)=\tfrac{1+j}{4}e^{-2jt}
\]

## 作答

幅度缩为 \(\sqrt2/4\)，相位增加四十五度。正频率代入会把相位符号反过来。

---

[← 上一问](/wiki/basics/signal-processing/paper-25-06/)　[全卷目录](/wiki/basics/signal-processing/paper-25/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-25-08/)
