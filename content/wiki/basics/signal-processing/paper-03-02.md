{
  "title": "有限项展开一定有吉布斯现象吗",
  "description": "北京交通大学 2017 · 第一题第2小题 · 判断题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-03/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 判断题 · 第一题第2小题

用有限项傅里叶级数表示连续周期信号，吉伯斯（Gibbs）现象是不可避免的。（　）

## 解题过程

判断所有连续时间周期信号用有限项傅里叶级数近似时是否必有吉布斯现象。

**第 1 步**　“所有”包括只含有限条谐波的函数。检验时应先看能否找到有限展开误差处处为零的周期信号，不需要假设波形一定存在跳变。

**第 2 步**　吉布斯现象指在跳变旁增加项数仍不消失的相对过冲。

**第 3 步**　取 \(x(t)=\cos t\)，只有两条谱线，保留一对谐波就有

\[
S_1(t)=(e^{jt}+e^{-jt})/2=x(t).
\]

 误差处处为零，已经构成反例。

## 作答

按题面应判错。汇编判对依赖隐含的跳变条件，连续时间并不蕴含跳变。

---

[← 上一问](/wiki/basics/signal-processing/paper-03-01/)　[全卷目录](/wiki/basics/signal-processing/paper-03/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-03-03/)
