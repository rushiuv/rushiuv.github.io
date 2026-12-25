{
  "title": "每个样值有界是否足够稳定",
  "description": "四川大学 2020 · 第二题第4小题 · 判断题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-20/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 判断题 · 第二题第4小题

如果值 \(h(n)<k\)（对每一个 \(n\)），\(k\) 为某一已知常数，则以 \(h(n)\) 作为单位冲激响应的线性时不变系统是稳定的。

## 解题过程

若所有 \(h[n]<k\)，能否判断离散系统稳定？

**第 1 步**　取 \(h[n]=u[n]\)，每项都小于 2。再施加有界阶跃输入。

\[
y[n]=\sum_{k=0}^n1=n+1,\quad n\ge0
\]

输出无界，说明逐点有界不够。

**第 2 步**　令冲激响应为 \(u[n]\)，每项都小于 2。

**第 3 步**　输入同样的阶跃，则从 0 到 \(n\) 一共累加 \(n+1\) 个 1，产生无界斜坡。

## 作答

错误。需满足 \(\sum_n|h[n]|<\infty\)。即便把原条件加强成逐项绝对值有界，也无法代替总和收敛。

---

[← 上一问](/wiki/basics/signal-processing/paper-20-13/)　[全卷目录](/wiki/basics/signal-processing/paper-20/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-20-15/)
