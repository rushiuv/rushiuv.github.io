{
  "title": "三极点放大器的拐点误差",
  "description": "北京航空航天大学 2021 · 通信类专业综合 · 题册第 16 页 · 原题 四1 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-02/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

按扫描式分子 \(-103\)，分母为三个 \(1+jf/f_k\) 的乘积，\(f_k\) 依次为 \(10^8,10^9,10^{10}\) Hz。求零极点及波特近似误差。

<div class="solve-flow" aria-label="推导顺序"><span>分母因式</span><span>转换为复频率</span><span>标出三个拐角</span><span>比较精确值</span></div>

## 原理与推导

分子为非零常数，没有有限零点。令 \(s=j2\pi f\) 后每个因子的根为 \(-2\pi f_k\)。单极点在拐角处的精确模为 \(1/\sqrt2\)，折线近似却仍为 1，因此相差 \(10\log_{10}2\) dB。

## 结论与核对

三个负实极点，各拐角主误差约 3.01 dB。叠加附近极点后首尾约 3.054 dB，中间约 3.097 dB。单极点分段相位近似在十分之一与十倍拐频处约差 5.71°。

---

北京航空航天大学 2021 · 通信类专业综合 · 题册第 16 页 · 原题 四1 · 条件重述。答案册未收此部分，按题意独立推导。

[← 上一问](/wiki/basics/signal-processing/paper-02-14/)　[全卷目录](/wiki/basics/signal-processing/paper-02/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-02-16/)
