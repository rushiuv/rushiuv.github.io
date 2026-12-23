{
  "title": "输入极点与系统零点相消",
  "description": "陆军工程大学 2021 年 · 第四题第7小题(3)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-15/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

因果 \(H=(z+1/2)/[(z-1)(z-1/2)]\)，输入 \(2(-1/2)^nu[n]\)，求零状态输出。

<div class="solve-flow" aria-label="推导顺序"><span>输入变换</span><span>消掉负半因子</span><span>两项逆变换</span></div>

## 原理与推导

输入谱为 \(2z/(z+1/2)\)，相乘后负半处因子消失。余下 \(2z/[(z-1)(z-1/2)]\)，可拆为 \(4z/(z-1)-4z/(z-1/2)\)。

## 结论与核对

\[
y_{zs}=4(1-2^{-n})u[n].
\]

 零拍为零，下一拍为二，符合输入延迟一拍才抵达的结构。

---

[← 上一问](/wiki/basics/signal-processing/paper-15-41/)　[全卷目录](/wiki/basics/signal-processing/paper-15/)　[多校试题](/wiki/basics/signal-processing/papers/)
