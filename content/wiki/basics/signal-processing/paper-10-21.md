{
  "title": "无失真传输的频响条件",
  "description": "国防科技大学 2021 · 第二题第6小题 · 填空题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-10/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 填空题 · 第二题第6小题

某连续时间系统的频率响应 \(H(j\omega)\) 满足＿＿，或者系统的单位冲激响应 \(h(t)\) 满足＿＿时，该系统为无失真传输系统。

**本题各问**　**无失真传输的频响条件**　·　[无失真传输的时域条件](/wiki/basics/signal-processing/paper-10-21b/)

## 解题过程

**本问**　无失真传输的频响条件

连续 LTI 系统要使波形只改变整体幅度和到达时刻，频率响应需满足什么条件？

**第 1 步**　先把无失真输出写成原信号的比例缩放与整体平移。

\[
y(t)=Kx(t-t_d)\quad\Rightarrow\quad H(j\omega)=Ke^{-j\omega t_d}
\]

这个等式只需在输入占用的频带内成立。核对每个分量的增益和延迟是否一致。

**第 2 步**　把理想输出写为 \(Ax(t-t_0)\)。

**第 3 步**　由时移定理，频域的输出等于输入乘同一个常数和线性相位因子，故在输入占用的频带内应有

\[
H(j\omega)=Ae^{-j\omega t_0}
\]

## 作答

\(A\ne0\)，因果纯延迟取 \(t_0\ge0\)。仅有平坦幅度仍可能让不同谐波错开，须同时保证群延迟不随频率改变。

---

[← 上一问](/wiki/basics/signal-processing/paper-10-20/)　[全卷目录](/wiki/basics/signal-processing/paper-10/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-10-21b/)
