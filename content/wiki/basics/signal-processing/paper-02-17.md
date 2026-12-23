{
  "title": "三极点反馈环路的起振边界",
  "description": "北京航空航天大学 2021 · 通信类专业综合 · 题册第 16 页 · 原题 四3 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-02/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

低频增益 −103，三极点拐频 0.1、1、10 GHz，实常数反馈系数 \(F_n<0\)，闭环分母取 \(1+A_nF_n\)，求失稳范围。

<div class="solve-flow" aria-label="推导顺序"><span>归一化频率</span><span>闭环多项式</span><span>劳斯临界条件</span><span>起振界限</span></div>

## 原理与推导

令 \(p=s/(2\pi\,10^8)\)。清除分母后闭环特征式为 

\[
p^3+111p^2+1110p+1000(1-103F_n)=0
\]

三阶劳斯条件要求二次项系数与一次项系数的乘积大于常数项。取等号相当于出现纯虚共轭根。

## 结论与核对

临界值 \(F_n=-122.21/103\approx-1.187\)，对应频率 \(10^8\sqrt{1110}\) Hz。更负时振荡增长，能否维持有限振幅还取决于非线性。若反馈网络限制幅值不超过 1，则达不到此界。

---

北京航空航天大学 2021 · 通信类专业综合 · 题册第 16 页 · 原题 四3 · 条件重述。答案册未收此部分，按题意独立推导。

[← 上一问](/wiki/basics/signal-processing/paper-02-16/)　[全卷目录](/wiki/basics/signal-processing/paper-02/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-02-18/)
