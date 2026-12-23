{
  "title": "冲激压缩后为何多出一个系数",
  "description": "北京航空航天大学 2021 · 通信类专业综合 · 题册第 16 页 · 原题 五1 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-02/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

求积分 

\[
\int_{-\infty}^{3}(3t^2+2t+1)\delta(t/2-1)\,dt
\]

<div class="solve-flow" aria-label="推导顺序"><span>找零点</span><span>核对积分区间</span><span>补尺度因子</span><span>取样</span></div>

## 原理与推导

冲激的自变量在 \(t=2\) 处过零，零点位于积分区间内部。令 \(v=t/2-1\)，则 \(dt=2\,dv\)。冲激按面积抽取函数值，横轴放宽一倍后，作用在积分上的权重也随之加倍。由此有 

\[
\delta(t/2-1)=2\delta(t-2)
\]

## 结论与核对

代入得到 \(2(12+4+1)=34\)。若只得到 17，漏掉了换元时的微分因子。上限改成小于 2 的数，结果就会变成零。

---

北京航空航天大学 2021 · 通信类专业综合 · 题册第 16 页 · 原题 五1 · 条件重述。本卷参考解见答案册 PDF 第 8–10 页。

[← 上一问](/wiki/basics/signal-processing/paper-02-18/)　[全卷目录](/wiki/basics/signal-processing/paper-02/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-02-20/)
