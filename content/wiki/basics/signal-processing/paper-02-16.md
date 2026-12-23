{
  "title": "三次转折的幅相波特图",
  "description": "北京航空航天大学 2021 · 通信类专业综合 · 题册第 16 页 · 原题 四2 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-02/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

放大器低频增益为 −103，三个一阶低通极点对应 100 MHz、1 GHz、10 GHz，写出绘制幅相图需要的折线和准确相位。

<div class="solve-flow" aria-label="推导顺序"><span>水平段</span><span>每十倍频降二十</span><span>每十倍频降四十</span><span>每十倍频降六十</span></div>

## 原理与推导

横轴取频率对数。起始幅值为 \(20\log_{10}103=40.26\) dB。每越过一个极点，斜率再减 20 dB/十倍频。依次连结三个拐点，纵坐标为 40.26、20.26、−19.74 dB，再以每十倍频 −60 dB 延伸。

## 结论与核对

相位取连续分支 

\[
\phi=180^\circ-\sum_{k=1}^3\arctan(f/f_k)
\]

起点 180°，终点 −90°。每个极点在自身拐频贡献 −45°，不能忽略负增益的起始相位。

---

北京航空航天大学 2021 · 通信类专业综合 · 题册第 16 页 · 原题 四2 · 条件重述。答案册未收此部分，按题意独立推导。

[← 上一问](/wiki/basics/signal-processing/paper-02-15/)　[全卷目录](/wiki/basics/signal-processing/paper-02/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-02-17/)
