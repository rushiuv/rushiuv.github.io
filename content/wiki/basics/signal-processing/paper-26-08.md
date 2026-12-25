{
  "title": "四次幂使低通带宽扩大多少",
  "description": "西南交通大学 2021 · 第一题第8小题 · 选择题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-26/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 选择题 · 第一题第8小题

对

\[
\left(\frac{\sin200t}{\pi t}\right)^4
\]

 进行理想冲激抽样的奈奎斯特抽样角频率为（　）rad/s。

**A.** 200

**B.** 400

**C.** 800

**D.** 1600

## 解题过程

求

\[
[\sin(200t)/(\pi t)]^4
\]

 的奈奎斯特角采样频率。

**第 1 步**　单个因子的频谱支撑为 \([-200,200]\)。平方得到半宽 400，再平方得到半宽 800。

\[
\omega_s\ge2\times800=1600\ {\rm rad/s}
\]

四次幂不是把截止角频率本身取四次方。

**第 2 步**　一次幂频谱占据 −200 至 200 rad/s。

**第 3 步**　时域四项相乘意味着四个矩形在频域卷积，边界相加到正负 800，最高频率是 800。

## 作答

选 D，奈奎斯特角频率为 1600 rad/s。前面的四倍源自乘方，最后的二倍源自无混叠条件。

---

[← 上一问](/wiki/basics/signal-processing/paper-26-07/)　[全卷目录](/wiki/basics/signal-processing/paper-26/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-26-09/)
