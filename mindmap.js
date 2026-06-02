(function() {
  const md = `
# Тригонометрические функции
## Мерзляк А.Г. — Алгебра 9 класс

### ▸ 1. Предварительные знания
  - Прямоугольный треугольник
    - Катеты и гипотенуза
    - Теорема Пифагора
    - Соотношения сторон
    - Острые углы (сумма 90°)
  - Система координат
    - Точка (x; y)
    - Четверти плоскости
  - Подобие треугольников
    - Признаки подобия
    - Пропорциональность сторон

### ▸ 2. Определения sin, cos, tg, ctg
  - Единичная полуокружность
    - Центр O(0;0), R=1
    - Верхняя половина (y >= 0)
    - Точка M(x; y) на дуге
    - Угол α от оси Ox
  - sin α = y (ордината M)
  - cos α = x (абсцисса M)
  - tg α = y/x = sin/cos
    - При α=90° не определён
  - ctg α = x/y = cos/sin
    - При α=0°, 180° не определён

### ▸ 3. Таблица значений
  - 0°: sin=0, cos=1, tg=0, ctg=н/о
  - 30°: sin=½, cos=√3/2, tg=√3/3, ctg=√3
  - 45°: sin=√2/2, cos=√2/2, tg=1, ctg=1
  - 60°: sin=√3/2, cos=½, tg=√3, ctg=√3/3
  - 90°: sin=1, cos=0, tg=н/о, ctg=0
  - 180°: sin=0, cos=−1, tg=0, ctg=н/о

### ▸ 4. Тригонометрические тождества
  - sin²α + cos²α = 1
    - По т. Пифагора
    - sin² = 1 − cos²
    - cos² = 1 − sin²
  - tg α · ctg α = 1
  - tg α = sin α / cos α
  - ctg α = cos α / sin α
  - Применение
    - Упрощение выражений
    - Доказательство тождеств
    - Нахождение sin по cos

### ▸ 5. Знаки по четвертям
  - I четв. (0°–90°): sin+, cos+, tg+, ctg+
  - II четв. (90°–180°): sin+, cos−, tg−, ctg−
  - Границы: tg90° · ctg0° · ctg180° − н/о

### ▸ 6. Формулы приведения
  - (90° − α) — функция меняется
    - sin(90−α) = cos α
    - cos(90−α) = sin α
    - tg(90−α) = ctg α
    - ctg(90−α) = tg α
  - (180° − α) — функция не меняется
    - sin(180−α) = sin α
    - cos(180−α) = −cos α
    - tg(180−α) = −tg α
    - ctg(180−α) = −ctg α
  - Примеры
    - sin120° = sin(180−60) = sin60° = √3/2
    - cos120° = cos(180−60) = −cos60° = −½
    - sin150° = sin(180−30) = sin30° = ½
    - cos135° = cos(180−45) = −cos45° = −√2/2

### ▸ 7. Связь с геометрией
  - Теорема синусов
    - a / sinA = b / sinB = c / sinC = 2R
  - Теорема косинусов
    - a² = b² + c² − 2·bc·cosA
    - Обобщение т. Пифагора
  - Площадь треугольника
    - S = ½ ab·sinC
  - Решение треугольников
    - Сторона + два угла
    - Две стороны + угол
    - Три стороны

### ▸ 8. Применение и задачи
  - Вычисление выражений
    - Комбинации sin, cos, tg
    - Таблица + приведение
  - Упрощение выражений
    - Тождества + приведение
    - Доказательство
  - Простейшие уравнения
    - sin x = a, cos x = a, tg x = a
  - Практика (ОГЭ)
    - Высота, расстояние
    - Навигация
    - Проекции сил (физика)

### ▸ 9. Межпредметные связи
  - Алгебра 8 кл.: квадратные ур., корни
  - Алгебра 9 кл.: функция, неравенства
  - Геометрия: подобие, Пифагор, координаты
  - Физика: механика, колебания, оптика

### ▸ 10. Типовые ошибки
  - Путают sin (Y) и cos (X)
  - Забывают: cos, tg, ctg < 0 во II четв.
  - Ошибки в формулах приведения
  - Деление на 0: tg90°, ctg0°, ctg180°
  - Потеря корней (ОДЗ)

### ▸ 11. Уровни задач (ОГЭ)
  - A (база): таблица, sin²+cos²=1
  - B (средний): 120°, 135°, 150°, тождества
  - C (сложный): комбо, параметры, геометрия

### ▸ 12. План обучения
  1. Повторить базу
  2. Определения sin/cos
  3. tg/ctg через отношения
  4. Таблица значений
  5. Тождество sin²+cos²=1
  6. Знаки по четвертям
  7. Формулы приведения
  8. Геометрия (синусы/косинусы)
  9. Упрощение + тождества
  10. Задачи ОГЭ
`;

  function makeOvals() {
    const svg = document.querySelector('#markmap-svg');
    if (!svg) return;
    const go = () => {
      const rects = svg.querySelectorAll('.markmap-node-bg');
      if (!rects.length) { setTimeout(go, 100); return; }
      rects.forEach(r => {
        const w = r.getAttribute('width');
        const h = r.getAttribute('height');
        if (w && h && !r.dataset.ovalDone) {
          r.setAttribute('rx', parseFloat(w) / 2);
          r.setAttribute('ry', parseFloat(h) / 2);
          r.dataset.ovalDone = '1';
        }
      });
    };
    go();
  }

  function init() {
    const { Transformer } = window.markmap;
    const { Markmap } = window.markmap;
    const transformer = new Transformer();
    const { root } = transformer.transform(md);

    const nodeColors = [
      '#3d2a5c',
      '#c0392b',
      '#2980b9',
      '#27ae60',
      '#d68910',
      '#8e44ad',
      '#16a085',
      '#e67e22',
    ];

    const svg = document.getElementById('markmap-svg');
    const mm = Markmap.create(svg, {
      zoom: true,
      zoomOnClick: true,
      duration: 350,
      maxWidth: 300,
      nodeMinHeight: 6,
      spacingHorizontal: 6,
      spacingVertical: 1,
      paddingX: 16,
      paddingY: 8,
      colorFreezeLevel: 0,
      style: (node) => {
        const c = nodeColors[node.depth] || '#555';
        return {
          background: node.depth === 0 ? c :
                       node.depth === 1 ? c : c,
          color: node.depth === 0 ? '#fff' : '#2a1a3a',
          fontSize: node.depth === 0 ? '17px' :
                    node.depth === 1 ? '13px' :
                    node.depth === 2 ? '11px' : '10px',
          fontWeight: node.depth <= 2 ? '600' : '400',
          textAlign: 'center',
          lineHeight: '1.2',
        };
      }
    }, root);

    window.mm = mm;

    const fitOval = () => { mm.fit(); makeOvals(); };
    setTimeout(fitOval, 50);
    setTimeout(fitOval, 300);
    setTimeout(fitOval, 800);

    svg.addEventListener('wheel', () => setTimeout(makeOvals, 100));
    svg.addEventListener('click', () => setTimeout(makeOvals, 400));
    svg.addEventListener('dblclick', e => e.preventDefault());
  }

  if (document.readyState === 'complete') init();
  else window.addEventListener('load', init);
})();
