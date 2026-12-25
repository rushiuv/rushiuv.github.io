{
  "title": "反对称谱线对应的虚正弦",
  "description": "广州大学 2021 · 第二题第5小题 · 填空题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-09/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 填空题 · 第二题第5小题

已知信号的频谱函数

\[
F(j\omega)=\delta(\omega+\pi)-\delta(\omega-\pi)
\]

该信号为＿＿。

## 解题过程

求

\[
\delta(\omega+\pi)-\delta(\omega-\pi)
\]

 对应的时域信号。

**第 1 步**　逆变换核在两个落点分别等于 \(e^{-j\pi t}\) 和 \(e^{j\pi t}\)。

\[
x(t)=\frac{e^{-j\pi t}-e^{j\pi t}}{2\pi}
\]

按正弦定义合并，注意负频冲激的系数是正一。

**第 2 步**　逆变换时负频率抽得 \(e^{-j\pi t}\)，正频率抽得 \(e^{j\pi t}\)，后者前有负号。

**第 3 步**

\[
f(t)=\frac{e^{-j\pi t}-e^{j\pi t}}{2\pi}=-\frac j\pi\sin(\pi t).
\]

## 作答

频域为实奇，时域为纯虚奇。两冲激位置调换将导致整体反号。

---

[← 上一问](/wiki/basics/signal-processing/paper-09-15/)　[全卷目录](/wiki/basics/signal-processing/paper-09/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-09-17/)
