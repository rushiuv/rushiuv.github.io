{
  "title": "单位圆内部的极点能否决定因果性",
  "description": "南京大学 2021 年 · 第二题第5小题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-17/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

离散系统所有极点都在单位圆内，能否判断它一定因果？

<div class="solve-flow" aria-label="推导顺序"><span>选取单位圆内极点</span><span>指定内侧收敛域</span><span>得到反因果序列</span></div>

## 原理与推导

同一个 \(H(z)=z/(z-1/2)\) 可以在极点外侧或内侧展开。内侧 \(|z|<1/2\) 对应 \(-(1/2)^nu[-n-1]\)，显然有负时间响应。

## 结论与核对

错误。因果性还要求有理系统选择包含无穷远的外侧收敛域，并且无超前项。

---

[← 上一问](/wiki/basics/signal-processing/paper-17-14/)　[全卷目录](/wiki/basics/signal-processing/paper-17/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-17-16/)
