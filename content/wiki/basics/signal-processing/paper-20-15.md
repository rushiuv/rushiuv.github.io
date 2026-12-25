{
  "title": "实信号的频谱一定实偶吗",
  "description": "四川大学 2020 · 第二题第5小题 · 判断题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-20/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 判断题 · 第二题第5小题

若 \(f(t)\) 为实信号，则其频谱为实偶函数。

## 解题过程

判断实值信号的傅里叶变换是否必为实偶函数。

**第 1 步**　取实信号 \(\delta(t-1)\)，其谱为 \(e^{-j\omega}\)。在 \(\omega=\pi/2\) 处值为负虚数，故不能保证谱为实偶函数。

**第 2 步**　对变换积分取共轭，实信号本身不变，复指数符号反转，故

\[
F(-\omega)=F^*(\omega)
\]

**第 3 步**　例如正时间延迟一秒的冲激具有复谱 \(e^{-j\omega}\)。

## 作答

错误。实部为偶函数，虚部为奇函数。实信号还需满足偶对称，才能保证频谱实偶。

---

[← 上一问](/wiki/basics/signal-processing/paper-20-14/)　[全卷目录](/wiki/basics/signal-processing/paper-20/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-20-16/)
