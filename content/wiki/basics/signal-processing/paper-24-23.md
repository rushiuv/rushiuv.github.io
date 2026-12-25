{
  "title": "基频位置可以没有谱线",
  "description": "西安邮电大学 2021 · 第三题(1b) · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-24/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第三题(1b)

已知周期信号

\[
f(t)=1-\frac12\cos(\frac\pi4t-\frac23\pi)+\frac14\sin(\frac\pi3t-\frac16\pi)
\]

（1）求该周期信号的基波周期 \(T\) 和基波角频率 \(\Omega\)。

（2）画出该周期信号的双边振幅频谱图和相位频谱图。

**本题各问**　[两个角频率决定共同周期](/wiki/basics/signal-processing/paper-24-22/)　·　**基频位置可以没有谱线**　·　[指数级数双边幅谱](/wiki/basics/signal-processing/paper-24-24/)　·　[双边相位怎样处理负幅值](/wiki/basics/signal-processing/paper-24-25/)

## 解题过程

**本问**　基频位置可以没有谱线

给定非零角频率 \(\pi/4,\pi/3\) 和直流项，求基波角频率。

**第 1 步**　统一分母后，两项角频率分别为 \(3\pi/12\)、\(4\pi/12\)。3 和 4 的最大公因数为 1，所以这两条谱线分别落在第 3、4 次谐波。常数项只占第零次。

**第 2 步**　将两个角频率写成 \(3\pi/12,4\pi/12\)，三和四互质。

**第 3 步**　因此它们的最大公共频率间隔为 \(\pi/12\)。

## 作答

\[
\Omega=\pi/12\ \mathrm{rad/s}.
\]

 虽然只有第三、第四次谐波，基波位置仍可从共同周期得到。

---

[← 上一问](/wiki/basics/signal-processing/paper-24-22/)　[全卷目录](/wiki/basics/signal-processing/paper-24/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-24-24/)
