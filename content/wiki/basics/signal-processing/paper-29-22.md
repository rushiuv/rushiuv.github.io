{
  "title": "宽两秒脉冲列与因果正弦卷积",
  "description": "中国科学院大学 2021 年 · 第四题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-29/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

\(f_1\) 从零开始每 3 秒出现一个宽 2 秒、高 1 的矩形，\(f_2=\sin(\pi t)u(t)\)。求卷积并画图。

![宽两秒脉冲列与因果正弦卷积](/images/signal819/papers/paper-29-22.svg)

<div class="solve-flow" aria-label="推导顺序"><span>单个矩形</span><span>积分一周期</span><span>超时归零</span><span>三秒重复</span></div>

## 原理与推导

先算单个矩形。前两秒卷积积到当前时刻，得 \((1-\cos\pi t)/\pi\)。超过两秒后积分区间包含完整正弦周期，故归零。各迟到矩形只需复制这一结果，间隔为 3 秒。

## 结论与核对

令 \(v=t-3k\)，\(k=0,1,\ldots\)。每段 \(0\le v\le2\) 内输出 \((1-\cos\pi v)/\pi\)，其他为零。画出在 1、4、7 秒达 \(2/\pi\) 的圆滑峰，相邻间隔一秒零线。

---

[← 上一问](/wiki/basics/signal-processing/paper-29-21/)　[全卷目录](/wiki/basics/signal-processing/paper-29/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-29-23/)
