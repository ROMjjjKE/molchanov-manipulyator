
(function(){
  var d=document.querySelector('[data-drawer]'),b=document.querySelector('[data-burger]');
  function lock(on){document.documentElement.style.overflow=on?'hidden':'';}
  function close(){if(!d)return;d.classList.remove('is-open');if(b)b.setAttribute('aria-expanded','false');lock(false);}
  if(b&&d){b.addEventListener('click',function(){var open=d.classList.toggle('is-open');b.setAttribute('aria-expanded',open?'true':'false');lock(open);});
    d.addEventListener('click',function(e){if(e.target===d||e.target.closest('a'))close();});
    document.addEventListener('keydown',function(e){if(e.key==='Escape')close();});}

  var box=document.getElementById('picker');
  if(box){
    var C={
      'kolco':{t:'manipulyator',n:'Кольца ЖБИ',note:'Манипулятор берёт кольцо с земли и ставит точно в котлован, без крана и стропальщиков.',ask:['диаметр и высоту кольца','вес по паспорту изделия','подъезд к месту установки']},
      'plity':{t:'manipulyator',n:'Плиты и перекрытия',note:'Стрела 8 метров позволяет подать плиту через забор и поставить на фундамент.',ask:['размер и вес плиты','вылет до места укладки','нужны ли чалки']},
      'bloki':{t:'manipulyator',n:'Блоки и кирпич',note:'Паллету блоков или кирпича снимаем с борта и ставим у объекта.',ask:['сколько паллет','вес одной паллеты','поддон или без']},
      'bytovka':{t:'manipulyator',n:'Бытовка',note:'Бытовку цепляем за проушины и ставим на подготовленную площадку.',ask:['размер бытовки','есть ли проушины','ровная ли площадка']},
      'container':{t:'manipulyator',n:'Контейнер',note:'Контейнер грузим на площадку или снимаем с неё, если есть чем зацепить.',ask:['тип и длина контейнера','есть ли проушины','вес с грузом']},
      'stanok':{t:'manipulyator',n:'Станок и оборудование',note:'Промышленное оборудование поднимаем и заводим в цех через проём.',ask:['вес и габариты','высота проёма','нужна ли рама под груз']},
      'truba':{t:'manipulyator',n:'Трубы и металлоконструкции',note:'Длинномер везём на площадке с креплением, снимаем стрелой.',ask:['длина и вес плети','можно ли выступать за габарит','маршрут']},
      'vorota':{t:'manipulyator',n:'Ворота и заборы',note:'Секции ворот и пролёты забора подаём сразу на место монтажа.',ask:['размер секции','вес','нужна ли разгрузка на месте']},
      'derevo':{t:'manipulyator',n:'Деревья и кабель',note:'Спиленное дерево или катушку кабеля поднимаем и вывозим.',ask:['вес и длина','согласование спила','куда вывозим']},
      'shchit':{t:'manipulyator',n:'Рекламный щит',note:'Щит с опорой подаём на высоту и ставим на фундамент.',ask:['размер и вес щита','высота установки','нужен ли автокран']},
      'shcheben':{t:'samosval',n:'Щебень',note:'Самосвал привезёт и высыпет щебень ровным слоем, без ручной разгрузки.',ask:['сколько тонн','фракция','куда высыпать']},
      'pesok':{t:'samosval',n:'Песок',note:'Песок высыпаем на участок или в котлован, объём согласуем по тоннам.',ask:['сколько тонн','карьерный или намывной','подъезд к точке высыпания']},
      'drova':{t:'samosval',n:'Дрова',note:'Дрова привезём навалом или в укладку, с разгрузкой на участке.',ask:['объём','длина поленьев','куда высыпать']}
    };
    var TECH={'manipulyator':{t:'Манипулятор',c:'#3E5A6B'},'samosval':{t:'Самосвал',c:'#E4553A'}};
    var ANG={'3':64,'5':46,'8':29};
    function val(k){var el=box.querySelector('[data-q="'+k+'"] [aria-pressed="true"]');return el?el.getAttribute('data-v'):null;}
    function draw(){
      var c=C[val('cargo')||'kolco'], reach=val('reach')||'5';
      box.querySelector('#pk-tech').textContent=TECH[c.t].t;
      box.querySelector('#pk-tech').style.background=TECH[c.t].c;
      box.querySelector('#pk-name').textContent=c.n;
      box.querySelector('#pk-note').textContent=c.note;
      box.querySelector('#pk-ask').innerHTML=c.ask.map(function(a){return '<li>'+a+'</li>';}).join('');
      var a=ANG[reach]*Math.PI/180, L=132, px=152, py=112;
      var ex=px+L*Math.cos(a), ey=py-L*Math.sin(a);
      box.querySelector('#bm-line').setAttribute('x2',ex.toFixed(1));
      box.querySelector('#bm-line').setAttribute('y2',ey.toFixed(1));
      box.querySelector('#bm-tip').setAttribute('cx',ex.toFixed(1));
      box.querySelector('#bm-tip').setAttribute('cy',ey.toFixed(1));
      var g=box.querySelector('#bm-load');
      g.setAttribute('transform','translate('+(ex-26).toFixed(1)+','+(ey+6).toFixed(1)+')');
      box.querySelector('#bm-reach').textContent=reach+' м';
      box.querySelector('#bm-hint').textContent=c.t==='samosval'?'Самосвал работает без стрелы: высыпает груз на площадку.':'Чем дальше вылет, тем меньше груза берёт стрела — вес считаем по паспорту машины.';
    }
    box.addEventListener('click',function(e){
      var t=e.target.closest('[data-v]'); if(!t)return;
      var g=t.closest('[data-q]'); if(!g)return;
      g.querySelectorAll('[data-v]').forEach(function(x){x.setAttribute('aria-pressed','false');});
      t.setAttribute('aria-pressed','true'); draw();
    });
    draw();
  }
})();
