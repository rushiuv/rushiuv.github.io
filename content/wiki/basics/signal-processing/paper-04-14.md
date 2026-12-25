{
  "title": "时移是否改变带宽",
  "description": "北京邮电大学 2021 · 第二题第4小题 · 判断题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-04/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 判断题 · 第二题第4小题

已知信号 \(x(t)\) 的带宽为 \(\omega_m\)，则信号 \(x(2t-1)\) 的带宽为 \(2\omega_m\)。

## 解题过程

已知 \(x(t)\) 频带宽度为 \(\omega_m\)，判断 \(x(2t-1)\) 的带宽是否加倍。

**第 1 步**　写成先压缩再平移的形式。

\[
x(2t-1)=x(2(t-1/2))
\]

频谱幅度乘二分之一，自变量却变为原来的一半，所以频带边界向外移动到两倍处。

**第 2 步**　改写自变量为 \(2(t-1/2)\)。

**第 3 步**　先压缩时间，使同样的波动在一半时间内完成，再整体右移半个时间单位。

**第 4 步**

\[
Y(\omega)=\tfrac12e^{-j\omega/2}X(\omega/2)
\]

## 作答

判断为真，带宽变成 \(2\omega_m\)。前面的相位因子模为一，不移动频谱边界。

---

[← 上一问](/wiki/basics/signal-processing/paper-04-13/)　[全卷目录](/wiki/basics/signal-processing/paper-04/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-04-15/)
