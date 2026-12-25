{
  "title": "无失真传输与实时实现分别要求什么",
  "description": "昆明理工大学 2021 · 第三题(a) · 简答题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-14/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 简答题 · 第三题(a)

什么是无失真传输系统？什么是物理可实现系统？已知某系统的输入为 \(f(t)=\varepsilon(t)\) 时，输出为

\[
y(t)=2\varepsilon(t+2)
\]

判断该系统是否为无失真传输系统？是否是物理可实现系统？

**本题各问**　**无失真传输与实时实现分别要求什么**　·　[提前两秒的阶跃可以实时实现吗](/wiki/basics/signal-processing/paper-14-22/)

## 解题过程

**本问**　无失真传输与实时实现分别要求什么

给出无失真传输和物理可实现系统的定义，并说明频域条件。

**第 1 步**　先把无失真输出写成原信号的比例缩放与整体平移。

\[
y(t)=Kx(t-t_d)\quad\Rightarrow\quad H(j\omega)=Ke^{-j\omega t_d}
\]

这个等式只需在输入占用的频带内成立。核对每个分量的增益和延迟是否一致。

**第 2 步**　若在相关信号范围内 \(y(t)=Kx(t-t_d)\)，常数增益与统一时移不会改变波形。

**第 3 步**　频域对应

\[
H(j\omega)=Ke^{-j\omega t_d}
\]

各频率成分相对幅度及到达次序不变。

## 作答

实时物理实现至少要求因果，当前输出不能依赖未来输入。对线性时不变系统就是负时间冲激响应为零。

---

[← 上一问](/wiki/basics/signal-processing/paper-14-20/)　[全卷目录](/wiki/basics/signal-processing/paper-14/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-14-22/)
