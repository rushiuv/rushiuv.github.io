{
  "title": "两抽样函数相乘的临界间隔",
  "description": "陆军工程大学 2021 · 第二题第4小题 · 填空题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-15/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 填空题 · 第二题第4小题

对信号

\[
f(t)=\mathrm{Sa}(40\pi t)\times\mathrm{Sa}(60\pi t)
\]

 进行等间隔采样，则能够无失真恢复的最大采样间隔等于＿＿ s。

## 解题过程

对

\[
\mathrm{Sa}(40\pi t)\mathrm{Sa}(60\pi t)
\]

 等距抽样，

\[
\mathrm{Sa}(x)=\sin x/x
\]

求最大无混叠间隔。

**第 1 步**　先把两项角频率换成普通频率。

\[
\begin{aligned}&f_1=40\pi/(2\pi)=20,\\&\quad f_2=60\pi/(2\pi)=30\end{aligned}
\]

时域相乘后谱端点扩展到 50 Hz，最低采样率为 100 Hz，最后取倒数。

**第 2 步**　时域乘积变为矩形频谱卷积，两个支撑端点相加，得到最高角频率 \(100\pi\) rad/s，即 50 Hz。

**第 3 步**　临界频率为每秒一百点。

## 作答

\[
T_{\max}=0.01\ \mathrm s.
\]

 若改成相加才取较宽频带，本题必须加两者带宽。

---

[← 上一问](/wiki/basics/signal-processing/paper-15-10/)　[全卷目录](/wiki/basics/signal-processing/paper-15/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-15-12/)
