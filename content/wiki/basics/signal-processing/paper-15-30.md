{
  "title": "阶梯滤波器截短外侧谱块",
  "description": "陆军工程大学 2021 年 · 第四题第3小题(C)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-15/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

B 点在 \(|\omega|<10\) 及 \(20<|\omega|<30\) 高半，其余零。第二滤波器在十五以内增益二，十五至二十五增益一，外侧为零。求 C 点谱。

<div class="solve-flow" aria-label="推导顺序"><span>中心加倍</span><span>侧块截半</span><span>保留三块</span></div>

## 原理与推导

中心频带整段乘二。外侧频带只有二十到二十五处于单位增益范围，超过二十五的部分被滤掉。十到二十本来就没有输入。

## 结论与核对

中心 \(|\omega|<10\) 高一，外侧 \(20<|\omega|<25\) 高半，其他为零。中心宽二十，每个侧块宽五。

---

[← 上一问](/wiki/basics/signal-processing/paper-15-29/)　[全卷目录](/wiki/basics/signal-processing/paper-15/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-15-31/)
