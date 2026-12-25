{
  "title": "全通网络把余弦变成正弦",
  "description": "长安大学 2021 · 第一题第7小题 · 选择题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-27/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 选择题 · 第一题第7小题

已知一连续时间 LTI 系统的频率响应特性为

\[
H(j\omega)=\frac{2-j\omega}{2+j\omega}
\]

则该系统的输入 \(f(t)\) 为 \(\cos(2t)\) 时的输出为（　）。

**A.** \(\cos4t\)

**B.** \(\sin4t\)

**C.** \(\cos2t\)

**D.** \(\sin2t\)

## 解题过程

\[
H=(2-j\omega)/(2+j\omega)
\]

输入 \(\cos2t\)，求输出。

**第 1 步**　代入 \(\omega=2\)，上下同乘分母的共轭。

\[
H(2j)=\frac{2-2j}{2+2j}=-j
\]

模为 1，只将输入相位减去 \(\pi/2\)。

**第 2 步**　只需求正频点的复增益。

**第 3 步**　代二得到 \((1-j)/(1+j)=-j\)，模为一，相位为负九十度。

**第 4 步**　负频点共轭，输出保持实值。

## 作答

选 D，

\[
\cos(2t-\pi/2)=\sin2t
\]

LTI 只改幅相，没有把频率翻倍。

---

[← 上一问](/wiki/basics/signal-processing/paper-27-06/)　[全卷目录](/wiki/basics/signal-processing/paper-27/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-27-08/)
