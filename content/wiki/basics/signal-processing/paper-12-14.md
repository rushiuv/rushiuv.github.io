{
  "title": "加权后翻转再延迟",
  "description": "华北电力大学 2021 · 第二题第4小题 · 填空题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-12/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 填空题 · 第二题第4小题

已知

\[
x(t)\longleftrightarrow X(j\omega)
\]

求信号 \((1-t)x(1-t)\) 的傅里叶变换＿＿。

## 解题过程

若 \(x(t)\) 的傅里叶谱记为 \(X(\omega)\)，求 \((1-t)x(1-t)\) 的谱。

**第 1 步**　若新波形写成 \(x(at+b)\)，原波形在 \(t_i\) 的拐点应移到

\[
t_i'=\frac{t_i-b}{a}
\]

当 \(a<0\) 时左右次序颠倒。普通函数高度不因横轴伸缩而改变，冲激面积则需按绝对尺度换算。

**第 2 步**　先令 \(g(t)=tx(t)\)，由变换核求导知

\[
G(\omega)=jX'(\omega)
\]

**第 3 步**　再把 \(g\) 翻转，并将翻转结果右移一秒，得到 \(g(1-t)\)。

## 作答

\[
Y=jX'(-\omega)e^{-j\omega}.
\]

 这里是先求导再代负频率，若直接对 \(X(-\omega)\) 求导要额外处理链式负号。

---

[← 上一问](/wiki/basics/signal-processing/paper-12-13/)　[全卷目录](/wiki/basics/signal-processing/paper-12/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-12-15/)
