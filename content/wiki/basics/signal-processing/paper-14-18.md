{
  "title": "冲激二阶导数驱动下的右导数",
  "description": "昆明理工大学 2021 · 信号与系统 · 题册第 66 页 · 原题 二8 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-14/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

\(y''+6y'+8y=f''\)，\(y(0^-)=y'(0^-)=1\)，\(f=\delta\)。求普通部分的右导数。

<div class="solve-flow" aria-label="推导顺序"><span>识别奇异项</span><span>保留初值</span><span>分离直接冲激</span><span>正时间求导</span></div>

## 原理与推导

右端有冲激二阶导数，输出必须含单位冲激。单边变换给 \((s^2+6s+8)Y=s^2+s+7\)。长除再分解得

\[
Y=1+\frac{9/2}{s+2}-\frac{19/2}{s+4}
\]

常数 1 对应冲激，正时间只剩指数。

## 结论与核对

\[
y'(0^+)=-9+38=29
\]

汇编给 3，未能满足题面。复核时普通部分跳变 −6，导数跳变 28，使冲激一阶项与零阶项均抵消。

---

昆明理工大学 2021 · 信号与系统 · 题册第 66 页 · 原题 二8 · 条件重述。本卷参考解见答案册 PDF 第 75–79 页。

[← 上一问](/wiki/basics/signal-processing/paper-14-17/)　[全卷目录](/wiki/basics/signal-processing/paper-14/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-14-19/)
