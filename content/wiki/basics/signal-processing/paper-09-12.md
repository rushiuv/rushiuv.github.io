{
  "title": "从冲激累积出阶跃",
  "description": "广州大学 2021 · 第二题第1小题(2) · 填空题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-09/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 填空题 · 第二题第1小题(2)

任一信号 \(f(t)\) 与单位冲激信号 \(\delta(t)\) 的关系为＿＿，单位阶跃信号 \(u(t)\) 与单位冲激信号 \(\delta(t)\) 的关系为 \(u(t)=\)＿＿。

**本题各问**　[冲激相乘的抽取关系](/wiki/basics/signal-processing/paper-09-11/)　·　**从冲激累积出阶跃**

## 解题过程

**本问**　从冲激累积出阶跃

用单位冲激表示单位阶跃。

**第 1 步**　把冲激作用在任意光滑测试函数 \(\varphi\) 上。

\[
\int f(t)\delta(t)\varphi(t)dt=f(0)\varphi(0)
\]

这说明相乘时只保留零点值。若改为累积积分，则须看积分上限是否已跨过零点。

**第 2 步**　把冲激从负无穷累积到当前时刻，尚未越过原点时累计为零，越过后为一。

**第 3 步**

\[
u(t)=\int_{-\infty}^t\delta(v)dv.
\]

## 作答

反向验证有 \(u'=\delta\)。端点取值约定不影响广义导数。

---

[← 上一问](/wiki/basics/signal-processing/paper-09-11/)　[全卷目录](/wiki/basics/signal-processing/paper-09/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-09-13/)
