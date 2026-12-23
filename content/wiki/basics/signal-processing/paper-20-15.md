{
  "title": "实信号的频谱一定实偶吗",
  "description": "四川大学 2020 年 · 第二题第5小题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-20/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

判断实值信号的傅里叶变换是否必为实偶函数。

<div class="solve-flow" aria-label="推导顺序"><span>取复共轭</span><span>比较正负频率</span><span>区分实部虚部</span></div>

## 原理与推导

对变换积分取共轭，实信号本身不变，复指数符号反转，故 \(F(-\omega)=F^*(\omega)\)。例如正时间延迟一秒的冲激具有复谱 \(e^{-j\omega}\)。

## 结论与核对

错误。实部为偶函数，虚部为奇函数。实信号还需满足偶对称，才能保证频谱实偶。

---

[← 上一问](/wiki/basics/signal-processing/paper-20-14/)　[全卷目录](/wiki/basics/signal-processing/paper-20/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-20-16/)
