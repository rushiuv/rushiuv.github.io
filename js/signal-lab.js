// All plots use the numerical examples in the eight lessons.
for (const lab of document.querySelectorAll('.signal-lab')) {
  const slider=lab.querySelector('input'), canvas=lab.querySelector('canvas'), ctx=canvas.getContext('2d');
  const {PI:p,cos,sin,abs,tan}=Math, blue='#1552ba', red='#bb461b';
  ctx.scale(2,2);
  function line(x,y,u,v,color,w=2) {
    ctx.strokeStyle=color;ctx.lineWidth=w;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(u,v);ctx.stroke();
  }
  function label(t,x,y,color=blue) {ctx.fillStyle=color;ctx.font='19px sans-serif';ctx.fillText(t,x,y)}
  function dot(x,y,c,r=5) {ctx.fillStyle=c;ctx.beginPath();ctx.arc(x,y,r,0,2*p);ctx.fill()}
  function draw() {
    const m=Number(slider.value), i=Number(lab.dataset.lab);
    lab.querySelector('output').value=m;
    ctx.clearRect(0,0,600,245);
    let msg,zero=[197,123,124,198,120,198,198,198][i];
    const X=t=>40+520*t;
    for(let j=0;j<=10;j++)line(X(j/10),45,X(j/10),201,'#dfe7f3',1);
    line(40,zero,560,zero,'#8195b3',1);
    function plot(f,c) {
      for(let k=1;k<=520;k++)line(39+k,zero-f((k-1)/520),40+k,zero-f(k/520),c,2.4)
    }
    function stem(t,y,c) {line(X(t),zero,X(t),zero-y,c,3);dot(X(t),zero-y,c)}
    function axis(a,b){label(a,26,231);label(b,540-7*b.length,231)}
    if(i===0) {
      const x=[1,2,1];let sum=0;
      x.forEach((v,k)=>{let h=+(m>=k&&m<=k+2);stem(.15+.32*k,v*65,blue);stem(.21+.32*k,h*65,red);sum+=v*h});
      label('x[k]',36,26);label('h[n−k]',140,26,red);
      [0,1,2].forEach(k=>label('k='+k,X(.15+.32*k)-5,231));
      msg='逐对相乘再相加，y['+m+'] = '+sum;
    } else if(i===1) {
      let r=70/Math.max(1,abs(m)**12);
      for(let k=0;k<=12;k++)stem(k/12,r*m**k,blue);
      label('h[n] = pⁿ',35,28);axis('0','12 拍');
      msg='第 12 拍为 '+(m**12).toFixed(4)+'，'+(abs(m)<1?'绝对可和。':abs(m)===1?'等幅持续。':'包络发散。');
    } else if(i===2) {
      let f=Math.min(500,m-500);
      const wave=(f,t)=>70*cos(2*p*f*t*.01);
      plot(t=>wave(500,t),blue);plot(t=>wave(f,t),red);
      for(let k=0;k<=m*.01;k++)dot(X(k*100/m),zero-wave(500,k*100/m),'#172c46');
      label('原信号 500 Hz',35,27);label('重建 '+f+' Hz',315,27,red);axis('0','10 ms');
      msg='重建频率 '+f+' Hz，采样率 '+m+' Hz。'+(m<=1000?'黑点是采样值。两条曲线在这些点取值相同。':'重建频率等于原频率，两条线重合。');
    } else if(i===3||i===5) {
      let L=i===3?16:m;
      function mag(f){return abs(f)<1e-9?1:abs(sin(p*L*f)/(L*sin(p*f)))}
      const F=t=>145*mag(t/2-(i===3?.23:0));
      plot(F,blue);axis('0','0.5 周/拍');
      if(i===3){
        for(let n=0;n<=m/2;n++)dot(X(2*n/m),zero-F(2*n/m),red,4);
        label('蓝线 DTFT',34,26);label('红点 DFT',310,26,red);
        msg='栅格间隔 '+(1/m).toFixed(4)+' 周/拍，主瓣零点间距仍是 0.125 周/拍。';
      }else{
        label('归一化幅度',36,27);label('首零点',342,27,red);dot(X(2/L),zero,red);
        msg='首零点 '+(1000/L).toFixed(1)+' Hz，群延迟 '+(L-1)/2+' ms。';
      }
    } else if(i===4) {
      const x=35*cos(p*m/4),y=70*sin(p*m/4);
      line(218,120,288,120,'#193551',4);
      for(let s of [1,-1]){let u=288+s*x*2,v=120+s*y;line(288,120,u,v,s===1?blue:red,3);dot(u,v,s===1?blue:red)}
      label('和 X['+m+']',34,27);label('差 X['+(m+4)+']',358,27,red);label('0',212,227);label('实部 2',338,227);
      msg='和的模为 '+Math.sqrt(2+2*cos(p*m/4)).toFixed(3)+'，差的模为 '+Math.sqrt(2-2*cos(p*m/4)).toFixed(3)+'。';
    } else if(i===6) {
      let a=tan(p*m/2);
      plot(t=>145/Math.hypot(1,tan(p*t/2)/a),blue);
      dot(X(m),zero-145/Math.sqrt(2),red);
      label('低通幅度',36,27);label('半功率点',330,27,red);axis('0','π');
      msg='模拟截止角频率 '+(2*a).toFixed(3)+' rad/s，数字极点 '+((1-a)/(1+a)).toFixed(3)+'。';
    } else {
      for(let k=0;k<=5;k++)label((5.6+k/5).toFixed(1),X(k/5)-15,230);
      stem(.4,85,blue);stem(m/5,135,red);label('目标 6T',36,26);label('实际延时',324,26,red);
      msg='总延时 '+(5.6+m/5).toFixed(1)+'T，'+(m===2?'恰好对齐。':'与目标相差 '+(abs(m-2)/5).toFixed(1)+'T。');
    }
    lab.querySelector('p').textContent=msg;
  }
  slider.addEventListener('input',draw);draw();
}
