{
  "title": "时间索引作增益的系统",
  "description": "海南大学 2021 · 第二题第2小题 · 判断题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-11/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 判断题 · 第二题第2小题

某系统为 \(y(k)=(k-2)f(k)\)，该系统是时变系统。

## 解题过程

判断 \(y[k]=(k-2)f[k]\) 是否时变。

**第 1 步**　取延迟一拍，实际输出与期望的平移输出分别是

\[
(k-2)f[k-1],\qquad(k-3)f[k-1]
\]

取常数输入时两者相差 1。

**第 2 步**　输入整体延迟一拍，系统在当前时刻仍乘 \(k-2\)。

**第 3 步**　若输出整体延迟一拍，增益却是 \(k-3\)。

**第 4 步**　两个结果相差 \(f[k-1]\)，选择非零输入即可看出不同。

## 作答

确实时变。特别是同一脉冲在第 2 拍被完全抑制，在第 3 拍却能通过。

---

[← 上一问](/wiki/basics/signal-processing/paper-11-06/)　[全卷目录](/wiki/basics/signal-processing/paper-11/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-11-08/)
