{
  "title": "反馈电流应除以哪一路电流",
  "description": "北京航空航天大学 2021 · 通信类专业综合 · 题册第 15 页 · 原题 二2 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-02/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

第二级发射极经 \(7.3\,\mathrm{k\Omega}\) 接地，又经 \(1\,\mathrm{k\Omega}\) 反馈至第一级输入。交流短接输入端，求反馈电流与第二级发射极电流之比。

<div class="solve-flow" aria-label="推导顺序"><span>短接输入</span><span>发射极分流</span><span>选择电流基准</span><span>计算比值</span></div>

## 原理与推导

输入端短接后，发射极电流在两只并联电阻间分配。并联支路电压相同，反馈支路电流占比等于其电导占总电导的比例。

\[
|F_i|=\frac{7.3}{7.3+1}=0.8795
\]

## 结论与核对

以发射极电流作基准，幅值约 0.880。以集电极电流为基准，\(\beta=80\) 时还要乘 \(81/80\)，约 0.891。正负号随反馈电流参考箭头确定。

---

北京航空航天大学 2021 · 通信类专业综合 · 题册第 15 页 · 原题 二2 · 条件重述。答案册未收此部分，按题意独立推导。

[← 上一问](/wiki/basics/signal-processing/paper-02-06/)　[全卷目录](/wiki/basics/signal-processing/paper-02/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-02-08/)
