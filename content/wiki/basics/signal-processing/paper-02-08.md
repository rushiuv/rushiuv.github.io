{
  "title": "深负反馈下如何换算源电压增益",
  "description": "北京航空航天大学 2021 · 通信类专业综合 · 题册第 15 页 · 原题 二3 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-02/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

两级共射电流并联反馈，源电阻和反馈电阻均 1 kΩ，末级发射极电阻 7.3 kΩ，集电极电阻与负载各 2 kΩ，\(\beta=80\)。求交流源电压增益。

<div class="solve-flow" aria-label="推导顺序"><span>源电流</span><span>反向发射极电压</span><span>集电极电流</span><span>同相输出</span></div>

## 原理与推导

深负反馈使输入节点近似交流虚地，源电流 \(u_s/R_s\) 经反馈电阻流向末级发射极，所以 \(u_e\simeq-u_sR_f/R_s\)。末级发射极电流增量为 \(u_e/(R_{e2}\parallel R_f)\)，再乘 \(80/81\) 转为集电极电流，最后通过集电极并联负载反相。

## 结论与核对

\[
A_{vfs}\simeq\frac{80}{81}\frac{1}{7.3/8.3}\approx1.123
\]

忽略基极电流则约为 1.137。两次反相使结果同相，不能遗漏与集电极电阻并联的负载。

---

北京航空航天大学 2021 · 通信类专业综合 · 题册第 15 页 · 原题 二3 · 条件重述。答案册未收此部分，按题意独立推导。

[← 上一问](/wiki/basics/signal-processing/paper-02-07/)　[全卷目录](/wiki/basics/signal-processing/paper-02/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-02-09/)
