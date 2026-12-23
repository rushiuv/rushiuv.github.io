{
  "title": "正弦乘法器的四种系统性质",
  "description": "四川大学 2020 年 · 第三题第4小题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-20/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

对 \(y(t)=x(t)\sin\omega_0t\)，\(\omega_0\ne0\)，判断线性、时不变、因果及稳定。

<div class="solve-flow" aria-label="推导顺序"><span>检查叠加</span><span>检查本振相位</span><span>当前取样</span><span>幅值有界</span></div>

## 原理与推导

乘已知函数服从叠加，所以线性。延迟输入不改变本振相位，延迟输出却会把本振一起延迟，因此时变。计算当前值只用当前输入，所以因果。

## 结论与核对

若 \(|x|\le M\)，则 \(|y|\le M\)，系统稳定。结论为线性、时变、因果、稳定。

---

[← 上一问](/wiki/basics/signal-processing/paper-20-18/)　[全卷目录](/wiki/basics/signal-processing/paper-20/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-20-20/)
