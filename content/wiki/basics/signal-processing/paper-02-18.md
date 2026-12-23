{
  "title": "相位裕度与扫描式增益的歧义",
  "description": "北京航空航天大学 2021 · 通信类专业综合 · 题册第 16 页 · 原题 四4 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-02/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

三极点为 0.1、1、10 GHz，反馈系数 −0.1。要求相位裕度接近 45°，判断主极点补偿并给出幅频图。

<div class="solve-flow" aria-label="推导顺序"><span>确认分子</span><span>计算环路增益</span><span>选交越点</span><span>复核相位</span></div>

## 原理与推导

若分子依扫描字面为 −103，环路低频增益为 10.3。令三个幅度分母乘积等于 10.3，解得交越约 0.795 GHz，三个反正切之和约 126°，裕度已约 54°。下移主极点通常还会增大裕度。若原意是 \(-10^3\)，环路增益为 100，按折线法让单位增益交越落到第二拐点，需要将主极点移到 \(10^9/100=10^7\) Hz。

## 结论与核对

按后一读法，补偿后环路从 40 dB 水平起，10 MHz 后每十倍频降 20 dB，1 GHz 到 0 dB，随后斜率依次 −40、−60。折线法的 45° 仅为估算，精确设计要联立相位与模值。

---

北京航空航天大学 2021 · 通信类专业综合 · 题册第 16 页 · 原题 四4 · 条件重述。答案册未收此部分，按题意独立推导。

[← 上一问](/wiki/basics/signal-processing/paper-02-17/)　[全卷目录](/wiki/basics/signal-processing/paper-02/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-02-19/)
