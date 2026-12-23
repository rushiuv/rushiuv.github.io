{
  "title": "两个提前冲激如何叠加分段折线",
  "description": "广东工业大学 2021 · 信号与系统 · 题册第 40 页 · 原题 二 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-08/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

\(f_1(t)\) 在 \([0,1]\) 为 \(t+1\)，在 \((1,2]\) 为 \(2-t\)，其余为零。与 \(\delta(t+2)+2\delta(t+1)\) 卷积并画波形。

![两个提前冲激如何叠加分段折线](/images/signal819/papers/paper-08-11.svg)

<div class="solve-flow" aria-label="推导顺序"><span>左移两拍</span><span>左移一拍并加倍</span><span>分段重叠</span><span>核对跳点</span></div>

## 原理与推导

冲激的正号代表向左移动。先写 \(f_1(t+2)+2f_1(t+1)\)，第一份支集为 \([-2,0]\)，第二份为 \([-1,1]\)。重叠段把第一份的下降直线与第二份两倍的上升直线相加。

## 结论与核对

在 \([-2,-1)\) 为 \(t+3\)，在 \((-1,0]\) 为 \(t+4\)，在 \((0,1]\) 为 \(2-2t\)，其余为零。按原式单点约定 \(y(-1)=4\)，左右极限分别为 2 与 3，画图应单独标点。

---

广东工业大学 2021 · 信号与系统 · 题册第 40 页 · 原题 二 · 条件重述。本卷参考解见答案册 PDF 第 41–44 页。

[← 上一问](/wiki/basics/signal-processing/paper-08-10/)　[全卷目录](/wiki/basics/signal-processing/paper-08/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-08-12/)
