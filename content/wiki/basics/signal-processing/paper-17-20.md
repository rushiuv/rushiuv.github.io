{
  "title": "画出半秒间隔的反回声冲激列",
  "description": "南京大学 2021 · 第五题第2小题 · 综合题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-17/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 综合题 · 第五题第2小题

原始信号 \(e(t)\) 在传输中变成 \(e_1(t)=e(t)+Ce(t-T)\)，其中 \(C\) 和 \(T\) 为常数，然后 \(e_1(t)\) 经过单位冲激响应为 \(h(t)\) 的因果接收系统，产生输出信号，接收系统输出需要恢复出原始信号。

（1）求合适的 \(h(t)\)。

（2）当 \(C=0.5\)，\(T=0.5\) 时，画出 \(h(t)\) 的波形。

**本题各问**　[如何逐次消除延迟回声](/wiki/basics/signal-processing/paper-17-19/)　·　**画出半秒间隔的反回声冲激列**

## 解题过程

**本问**　画出半秒间隔的反回声冲激列

回声幅度 0.5、延迟 0.5 秒。画出恢复原信号的因果系统冲激响应。

**第 1 步**　用 \(D_T\) 表示延迟 \(T\) 秒，原通道是 \(1+CD_T\)。先减掉第一份回声会留下二阶延迟的残差。

\[
(1+CD_T)(1-CD_T)=1-C^2D_T^2
\]

持续消除残差就得到正负交替的逆系统。

**第 2 步**　从原点放一根面积为 1 的冲激，每隔半秒再放一根，权重等于上一根乘 −0.5。

**第 3 步**　每一项恰好抵消前一项通过回声通道产生的延迟副本。

![画出半秒间隔的反回声冲激列](/images/signal819/papers/paper-17-20.svg)

## 作答

在 \(0,0.5,1,1.5,2\) 秒处，箭头依次标 \(1,-1/2,1/4,-1/8,1/16\)。箭头标面积，不能连成连续衰减曲线。

---

[← 上一问](/wiki/basics/signal-processing/paper-17-19/)　[全卷目录](/wiki/basics/signal-processing/paper-17/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-17-21/)
