{
  "title": "左边指数为何从二次幂开始",
  "description": "重庆邮电大学 2021 · 信号与系统 · 题册第 136 页 · 原题 4 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-32/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

已知 \(x[k]=(-1/3)^ku[-k-2]\)，求 Z 变换与收敛域。

<div class="solve-flow" aria-label="推导顺序"><span>确定最晚样点</span><span>下标换号</span><span>几何级数</span><span>圆内收敛</span></div>

## 原理与推导

阶跃限制 \(k\le-2\)。用 \(m=-k\) 递增求和，最靠近原点的样值对应 \(m=2\)，公比是 \(-3z\)。

\[
X(z)=\sum_{m=2}^\infty(-3z)^m=\frac{9z^2}{1+3z}
\]

## 结论与核对

收敛条件 \(|z|<1/3\)。展开首项为 \(9z^2\)，正是负二拍的样值 9。若从一次幂求和就多算了一拍。

---

重庆邮电大学 2021 · 信号与系统 · 题册第 136 页 · 原题 4 · 条件重述。本卷参考解见答案册 PDF 第 183–188 页。

[← 上一问](/wiki/basics/signal-processing/paper-32-04/)　[全卷目录](/wiki/basics/signal-processing/paper-32/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-32-06/)
