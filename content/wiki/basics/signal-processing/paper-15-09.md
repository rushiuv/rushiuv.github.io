{
  "title": "本地振荡器带来的时变性",
  "description": "陆军工程大学 2021 年 · 第二题第2小题(2)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-15/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

判定 \(y=f^2(t)\cos(100\pi t)\) 的时不变性。

<div class="solve-flow" aria-label="推导顺序"><span>恒定输入</span><span>延迟半周期</span><span>余弦反号</span></div>

## 原理与推导

取恒定输入一，移位后仍为一，输出仍为原余弦。但输出自己延迟 \(0.01\) 秒时会多出 \(\pi\) 相移，符号相反。

## 结论与核对

系统时变。只测试整周期延迟会误判，系统需要对所有延迟都可交换。

---

[← 上一问](/wiki/basics/signal-processing/paper-15-08/)　[全卷目录](/wiki/basics/signal-processing/paper-15/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-15-10/)
