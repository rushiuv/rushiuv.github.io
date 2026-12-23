{
  "title": "二阶开关电路的电阻电压",
  "description": "陆军工程大学 2021 年 · 第四题第4小题(3)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-15/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

二伏源串联二欧电阻、一亨电感、半法电容。开关动作后初始电流半安、电容电压一伏，求正时间的电阻电压。

<div class="solve-flow" aria-label="推导顺序"><span>列回路</span><span>配方拆项</span><span>衰减振荡</span></div>

## 原理与推导

回路变换给 \((s^2+2s+2)I=0.5s+1\)。电阻电压为 \(2I=(s+2)/[(s+1)^2+1]\)，分子按 \((s+1)+1\) 拆开。

## 结论与核对

\[
v_R=e^{-t}(\cos t+\sin t),\quad t>0.
\]

 初值一伏，最终电容充完电后电流归零，电阻电压也归零。

---

[← 上一问](/wiki/basics/signal-processing/paper-15-33/)　[全卷目录](/wiki/basics/signal-processing/paper-15/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-15-35/)
