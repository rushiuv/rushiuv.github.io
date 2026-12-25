{
  "title": "二次式送入阶跃",
  "description": "天津大学 2021 · 第一题第1小题(1) · 简答题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-21/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 简答题 · 第一题第1小题(1)

（1）画出函数

\[
f_1(t)=\varepsilon(t^2-1)
\]

 的波形图。

（2）信号 \(f(t)\) 波形如图 1 所示，画出 \(2f(1-2t)\) 的波形图。

![题图](/images/signal819/diagrams/21-01.svg)

**本题各问**　**二次式送入阶跃**　·　[梯形波反向压缩](/wiki/basics/signal-processing/paper-21-02/)

## 解题过程

**本问**　二次式送入阶跃

画 \(u(t^2-1)\) 的波形。

**第 1 步**　解边界方程 \(t^2-1=0\)，得到两个分界点负一和正一。依次在三个区间取负二、零、二试算，阶跃的自变量分别为 3、负一、3。

**第 2 步**　阶跃开启条件为自变量正，分解 \((t-1)(t+1)\)，两因子同号时乘积为正。

**第 3 步**　因此两侧开启，中间关闭。

![二次式送入阶跃](/images/signal819/papers/paper-21-01.svg)

## 作答

\(t<-1\) 和 \(t>1\) 为一，\(-1<t<1\) 为零。两端点按 \(u(0)\) 的约定。

---

[全卷目录](/wiki/basics/signal-processing/paper-21/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-21-02/)
