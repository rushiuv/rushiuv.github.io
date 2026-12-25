{
  "title": "DTFT 是连续变量就一定连续吗",
  "description": "南京大学 2021 · 第二题第2小题 · 判断题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-17/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 判断题 · 第二题第2小题

离散序列的 DTFT 一定是连续的。

## 解题过程

判断任意序列的离散时间傅里叶变换一定连续。

**第 1 步**　检查常数序列。其部分和在零频率处随求和长度增长，并不趋于有限值。若按广义变换理解，则出现周期冲激列。

**第 2 步**　DTFT 的自变量连续且谱以 \(2\pi\) 为周期，这不保证函数值处处连续。

**第 3 步**　取

\[
x[n]=\sin(\pi n/2)/(\pi n)
\]

零处补 \(1/2\)，频谱在半个圆周率处发生跳变。

## 作答

无附加条件时错误。若序列绝对可和，级数一致收敛，此时能保证连续。汇编未区分连续频率和连续函数。

---

[← 上一问](/wiki/basics/signal-processing/paper-17-11/)　[全卷目录](/wiki/basics/signal-processing/paper-17/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-17-13/)
