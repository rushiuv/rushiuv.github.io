{
  "title": "时间拉伸后再平方",
  "description": "长安大学 2021 · 第二题第2小题 · 填空题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-27/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 填空题 · 第二题第2小题

假设 \(f(t)\) 为有限频带信号，带宽为 \(10\pi\)，则

\[
f^2(\frac t3-2)
\]

 的带宽是＿＿。

## 解题过程

已知 \(f(t)\) 带宽 \(10\pi\)，求 \(f^2(t/3-2)\) 带宽。

**第 1 步**　先改写为 \(f((t-6)/3)\)，拉伸三倍后带宽为 \(10\pi/3\)。平方使两个相同的频带卷积，最高正频率为两个上边界之和。

**第 2 步**　写成 \(f((t-6)/3)\)。

**第 3 步**　时间拉长三倍，频带先缩到 \(10\pi/3\)，延迟六不影响带宽。

**第 4 步**　平方使频谱与自身卷积，边界再加倍。

## 作答

答案 \(20\pi/3\)。时间尺度和频率尺度互为倒数。

---

[← 上一问](/wiki/basics/signal-processing/paper-27-11/)　[全卷目录](/wiki/basics/signal-processing/paper-27/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-27-13/)
