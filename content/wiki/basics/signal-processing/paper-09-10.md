{
  "title": "原点单极点能决定整个响应吗",
  "description": "广州大学 2021 · 第一题第10小题 · 判断题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-09/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 判断题 · 第一题第10小题

系统函数 \(H(s)\) 若有一单极点在原点，则冲激响应为常数。

## 解题过程

系统函数在原点有单极点，冲激响应是否一定为常数？

**第 1 步**　只需再添一个不在原点的稳定极点。

\[
H(s)=1/s+1/(s+1)
\]

原点仍是单极点，其余项在时域产生随时间变化的指数。

**第 2 步**　原点单极点只说明部分分式含 \(A/s\)。

**第 3 步**　取因果 \(H=1/s+1/(s+1)\)，则

\[
h=(1+e^{-t})u(t).
\]

 除了常数模态还有衰减模态。

## 作答

汇编按仅有原点单极点且无直接项判对。按题面仅说存在该极点，应判错。

---

[← 上一问](/wiki/basics/signal-processing/paper-09-09/)　[全卷目录](/wiki/basics/signal-processing/paper-09/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-09-11/)
