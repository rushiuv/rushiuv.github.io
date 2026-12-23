{
  "title": "先模拟滤波再采样，数字滤波会翻转哪条谱线",
  "description": "北京航空航天大学 2021 · 通信类专业综合 · 题册第 16 页 · 原题 五3 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-02/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

输入含直流 1 与角频率 5、15、25、35 rad/s 的余弦各一项，振幅均为 2。模拟响应为 \(\sum_{a=10,20,30}\sin(at)/(\pi t)\)，采样角频率 50 rad/s。数字响应为 

\[
h[n]=\frac{2\sin(\pi n/3)-2\sin(2\pi n/3)}{\pi n}
\]

求输出，零点取极限。

<div class="solve-flow" aria-label="推导顺序"><span>模拟低通叠加</span><span>角频率换算</span><span>分带乘增益</span><span>时域合成</span></div>

## 原理与推导

每个模拟 sinc 对应单位高度低通。直流及四个正频率按顺序落在 3、3、2、1、0 个通带中。采样周期 \(\pi/25\)，代入 \(t=n\pi/25\) 得 

\[
x[n]=3+6\cos(\pi n/5)+4\cos(3\pi n/5)+2\cos(\pi n)
\]

数字滤波器由两个低通相减。绝对频率在 \(\pi/3\) 内增益为 1，介于 \(\pi/3\) 与 \(2\pi/3\) 时为 −1，再往外为 0。

## 结论与核对

因此 

\[
y[n]=3+6\cos(\pi n/5)-4\cos(3\pi n/5)
\]

中间频带的负号表示相位翻转。25 rad/s 那项正好落在数字频率 \(\pi\)，最后被滤除。

---

北京航空航天大学 2021 · 通信类专业综合 · 题册第 16 页 · 原题 五3 · 条件重述。本卷参考解见答案册 PDF 第 8–10 页。

[← 上一问](/wiki/basics/signal-processing/paper-02-20/)　[全卷目录](/wiki/basics/signal-processing/paper-02/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-02-22/)
