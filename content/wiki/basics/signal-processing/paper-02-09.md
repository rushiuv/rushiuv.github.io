{
  "title": "运放平衡电阻怎样选取",
  "description": "北京航空航天大学 2021 · 通信类专业综合 · 题册第 15 页 · 原题 三1 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-02/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

反相加法器三只电阻为 4、6、24 kΩ，同相级反相网络为 6、24 kΩ，积分级输入 100 kΩ 且反馈为电容。求各级另一输入端的平衡电阻。

<div class="solve-flow" aria-label="推导顺序"><span>电压源置零</span><span>直流电容开路</span><span>并联等效</span><span>两端匹配</span></div>

## 原理与推导

按输入偏置电流补偿原则，把独立电压源置零，使两输入端看到的直流等效电阻相等。加法级三支路并联，同相级两支路并联，积分器的电容在直流下开路。

\[
R_1=(1/4+1/6+1/24)^{-1}\,\mathrm{k\Omega}
\]

## 结论与核对

依次为 \(24/11\)、\(4.8\)、\(100\) kΩ。严格理想运放没有偏置电流，阻值并非唯一，这里给的是实际设计中的常规匹配值。

---

北京航空航天大学 2021 · 通信类专业综合 · 题册第 15 页 · 原题 三1 · 条件重述。答案册未收此部分，按题意独立推导。

[← 上一问](/wiki/basics/signal-processing/paper-02-08/)　[全卷目录](/wiki/basics/signal-processing/paper-02/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-02-10/)
