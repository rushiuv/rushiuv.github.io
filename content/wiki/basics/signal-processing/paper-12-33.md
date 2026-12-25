{
  "title": "阶跃驱动二阶系统的零状态项",
  "description": "华北电力大学 2021 · 第四题第2小题(2) · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-12/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第四题第2小题(2)

描述某 LTI 系统的微分方程为

\[
y''(t)+3y'(t)+2y(t)=f'(t)+4f(t)
\]

求当 \(f(t)=\varepsilon(t)\)，\(y(0_+)=1\)，\(y'(0_+)=3\) 时系统的零输入响应与零状态响应。

**本题各问**　[已知右初值怎样求零输入响应](/wiki/basics/signal-processing/paper-12-32/)　·　**阶跃驱动二阶系统的零状态项**

## 解题过程

**本问**　阶跃驱动二阶系统的零状态项

设 \(y''+3y'+2y=f'+4f\)，输入 \(f=u\)，求零状态部分。

**第 1 步**　零状态下对阶跃输入取单边变换。

\[
Y(s)=\frac{s+4}{s(s+1)(s+2)}
\]

将分母分别乘回 \(s\)、\(s+1\)、\(s+2\)，在对应极点取值得三个系数 2、负三、1。

**第 2 步**　仅保留输入，零初态系统函数为 \((s+4)/[(s+1)(s+2)]\)。

**第 3 步**　再乘阶跃谱 \(1/s\)，分别在零、负一、负二处取留数。

**第 4 步**

\[
Y_{zs}=\frac2s-\frac3{s+1}+\frac1{s+2}.
\]

## 作答

\[
y_{zs}=(2-3e^{-t}+e^{-2t})u(t).
\]

 初值为零，右导数一，稳态值二，恰好与直流增益吻合。

---

[← 上一问](/wiki/basics/signal-processing/paper-12-32/)　[全卷目录](/wiki/basics/signal-processing/paper-12/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-12-34/)
