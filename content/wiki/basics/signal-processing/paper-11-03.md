{
  "title": "两个理想低通核卷积",
  "description": "海南大学 2021 · 第一题第3小题 · 填空题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-11/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 填空题 · 第一题第3小题

\[
\frac{\sin(\pi t)}{\pi t}*\frac{\sin(3\pi t)}{\pi t}=
\]

（　）。

## 解题过程

求 \(\sin(\pi t)/(\pi t)\) 与 \(\sin(3\pi t)/(\pi t)\) 的卷积。

**第 1 步**　两个冲激响应的矩形频谱高度均为 1，截止角频率分别为 \(\pi\) 和 \(3\pi\)。

\[
H_1H_2=\mathbf1_{|\omega|<\pi}
\]

交集与第一项的频带相同，因此逆变换后仍为第一个核。

**第 2 步**　第一项的频谱是截止角频率 \(\pi\) 的单位矩形，第二项截止在 \(3\pi\)。

**第 3 步**　时域卷积对应频谱逐点相乘。

**第 4 步**　窄矩形全部位于宽矩形内部，因此乘积只保留窄矩形。

## 作答

\[
y(t)=\frac{\sin(\pi t)}{\pi t}
\]

相当于把已经带限的信号再通过更宽的理想低通，频谱不变。

---

[← 上一问](/wiki/basics/signal-processing/paper-11-02/)　[全卷目录](/wiki/basics/signal-processing/paper-11/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-11-04/)
