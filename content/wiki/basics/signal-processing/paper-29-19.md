{
  "title": "用冲激响应判因果的适用前提",
  "description": "中国科学院大学 2021 · 第三题第1小题 · 判断题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-29/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 判断题 · 第三题第1小题

对于因果系统的定义，\(\forall t<0\)，有 \(h(t)=0\)。

## 解题过程

判断因果系统是否等价于 \(t<0\) 时 \(h(t)=0\)。

**第 1 步**　在 LTI 卷积中，若 \(h(\tau)\) 在负半轴为零，所有留下来的输入时刻都满足 \(t-\tau\le t\)。反过来，若负时间存在响应，零时刻施加冲激就会在此前影响输出。

**第 2 步**　在线性时不变系统中，负延迟的冲激响应会在卷积时读取未来输入，故必须为零。

**第 3 步**　反过来只要负延迟无贡献，当前输出就不需要未来值。

## 作答

在本卷 LTI 语境下正确。对一般时变或非线性系统，应直接比较具有相同过去的输入，单个冲激响应未必足够。

---

[← 上一问](/wiki/basics/signal-processing/paper-29-18/)　[全卷目录](/wiki/basics/signal-processing/paper-29/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-29-20/)
