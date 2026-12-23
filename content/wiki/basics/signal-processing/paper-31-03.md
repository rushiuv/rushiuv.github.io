{
  "title": "把反折后的波形写成阶跃组合",
  "description": "中南大学 2021 年 · 第一题(3)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-31/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

原信号在负一秒有二倍冲激，零至二秒高二，二至四秒降至零。写 \(f(-1-2t)\) 的表达式。

<div class="solve-flow" aria-label="推导顺序"><span>计算变换斜率</span><span>两个时间窗</span><span>加原点冲激</span></div>

## 原理与推导

原斜线 \(4-a\) 代入 \(a=-1-2t\) 得 \(5+2t\)。令 \(W_{a,b}=u(t-a)-u(t-b)\) 截取相应时间窗。原冲激 \(2\delta(-2t)\) 化为 \(\delta(t)\)。

\[
f(-1-2t)=(5+2t)W_{-2.5,-1.5}+2W_{-1.5,-0.5}+\delta(t)
\]

## 结论与核对

总面积三加一等于原面积八的一半，验证规则部分和冲激都按同一横轴比例变化。

---

[← 上一问](/wiki/basics/signal-processing/paper-31-02/)　[全卷目录](/wiki/basics/signal-processing/paper-31/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-31-04/)
