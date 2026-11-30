// Auto-generated set of 100 multiple-choice math exercises
window.EXERCISES_DATA = [
  {
    "id": 1,
    "topic": "Derivada (11.º ano)",
    "source": "Ficha 1 · Ex. 1 (Exame 2017)",
    "question": "Seja $f: \\mathbb{R}^+ \\to \\mathbb{R}^+$ uma função tal que $f'(x) < 0$ para todo o $x \\in \\mathbb{R}^+$. Considere um ponto $P$ do gráfico de $f$ de abcissa $a$, a reta $r$ tangente ao gráfico de $f$ em $P$, e o ponto $Q$ de interseção de $r$ com o eixo $Ox$. Sabendo que $\\overline{OP} = \\overline{PQ}$, qual é o valor de $f'(a) + \\dfrac{f(a)}{a}$?",
    "options": [
      "$0$",
      "$1$",
      "$-1$",
      "$2$"
    ],
    "correctIndex": 0,
    "explanation": "Como $\\overline{OP} = \\overline{PQ}$ e $Q$ está no eixo $Ox$ (com $f'(a)<0$), o triângulo $[OPQ]$ é isósceles com base $[OQ]$, logo $Q(2a, 0)$. O declive da reta tangente é $f'(a) = \\dfrac{0 - f(a)}{2a - a} = -\\dfrac{f(a)}{a}$. Assim, $f'(a) + \\dfrac{f(a)}{a} = 0$."
  },
  {
    "id": 2,
    "topic": "Derivada (11.º ano)",
    "source": "Ficha 1 · Ex. 2 (Exame 2013)",
    "question": "Na figura está representada parte do gráfico de uma função polinomial $g$, de grau $3$. Seja $f$ a função de domínio $\\mathbb{R}$ definida por $f(x) = g(x-3)$. Em qual das opções seguintes pode estar representada parte do gráfico da função $f'$, primeira derivada de $f$?",
    "svg": "<svg viewBox=\"0 0 240 180\" class=\"math-svg\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\"><line x1=\"14\" y1=\"100.6\" x2=\"228\" y2=\"100.6\" class=\"svg-axis\"/><polygon points=\"230,100.6 224,97.6 224,103.6\" class=\"svg-axis-arrow\"/><text x=\"230\" y=\"112.6\" class=\"svg-axis-label\">x</text><line x1=\"120.0\" y1=\"168\" x2=\"120.0\" y2=\"10\" class=\"svg-axis\"/><polygon points=\"120.0,8 117.0,14 123.0,14\" class=\"svg-axis-arrow\"/><text x=\"127.0\" y=\"15\" class=\"svg-axis-label\">y</text><text x=\"110.0\" y=\"112.6\" class=\"svg-tick-label\">O</text><line x1=\"69.0\" y1=\"97.6\" x2=\"69.0\" y2=\"103.6\" class=\"svg-axis\"/><text x=\"69.0\" y=\"113.6\" text-anchor=\"middle\" class=\"svg-tick-label\">-2</text><line x1=\"171.0\" y1=\"97.6\" x2=\"171.0\" y2=\"103.6\" class=\"svg-axis\"/><text x=\"171.0\" y=\"113.6\" text-anchor=\"middle\" class=\"svg-tick-label\">2</text><line x1=\"117.0\" y1=\"142.9\" x2=\"123.0\" y2=\"142.9\" class=\"svg-axis\"/><text x=\"113.0\" y=\"146.4\" text-anchor=\"end\" class=\"svg-tick-label\">-2</text><line x1=\"117.0\" y1=\"58.3\" x2=\"123.0\" y2=\"58.3\" class=\"svg-axis\"/><text x=\"113.0\" y=\"61.8\" text-anchor=\"end\" class=\"svg-tick-label\">2</text><path d=\"M 54.6 177.1 L 55.6 170.5 L 56.5 164.0 L 57.5 157.9 L 58.4 151.9 L 59.4 146.2 L 60.3 140.7 L 61.3 135.5 L 62.2 130.4 L 63.2 125.6 L 64.1 121.0 L 65.1 116.6 L 66.0 112.4 L 67.0 108.5 L 67.9 104.7 L 68.9 101.1 L 69.8 97.7 L 70.7 94.5 L 71.7 91.5 L 72.6 88.7 L 73.6 86.0 L 74.5 83.5 L 75.5 81.2 L 76.4 79.1 L 77.4 77.1 L 78.3 75.3 L 79.3 73.7 L 80.2 72.2 L 81.2 70.8 L 82.1 69.6 L 83.1 68.5 L 84.0 67.6 L 85.0 66.8 L 85.9 66.2 L 86.9 65.7 L 87.8 65.3 L 88.7 65.0 L 89.7 64.8 L 90.6 64.8 L 91.6 64.8 L 92.5 65.0 L 93.5 65.3 L 94.4 65.7 L 95.4 66.1 L 96.3 66.7 L 97.3 67.3 L 98.2 68.1 L 99.2 68.9 L 100.1 69.8 L 101.1 70.8 L 102.0 71.8 L 103.0 72.9 L 103.9 74.1 L 104.8 75.4 L 105.8 76.7 L 106.7 78.0 L 107.7 79.4 L 108.6 80.9 L 109.6 82.4 L 110.5 83.9 L 111.5 85.5 L 112.4 87.1 L 113.4 88.7 L 114.3 90.3 L 115.3 92.0 L 116.2 93.7 L 117.2 95.4 L 118.1 97.1 L 119.1 98.8 L 120.0 100.6 L 120.9 102.3 L 121.9 104.0 L 122.8 105.7 L 123.8 107.4 L 124.7 109.1 L 125.7 110.8 L 126.6 112.5 L 127.6 114.1 L 128.5 115.7 L 129.5 117.3 L 130.4 118.8 L 131.4 120.3 L 132.3 121.7 L 133.3 123.1 L 134.2 124.5 L 135.2 125.8 L 136.1 127.0 L 137.0 128.2 L 138.0 129.3 L 138.9 130.4 L 139.9 131.3 L 140.8 132.2 L 141.8 133.1 L 142.7 133.8 L 143.7 134.5 L 144.6 135.0 L 145.6 135.5 L 146.5 135.9 L 147.5 136.1 L 148.4 136.3 L 149.4 136.4 L 150.3 136.3 L 151.3 136.2 L 152.2 135.9 L 153.2 135.5 L 154.1 135.0 L 155.0 134.3 L 156.0 133.5 L 156.9 132.6 L 157.9 131.5 L 158.8 130.3 L 159.8 129.0 L 160.7 127.5 L 161.7 125.8 L 162.6 124.0 L 163.6 122.0 L 164.5 119.9 L 165.5 117.6 L 166.4 115.1 L 167.4 112.5 L 168.3 109.6 L 169.3 106.6 L 170.2 103.4 L 171.1 100.0 L 172.1 96.5 L 173.0 92.7 L 174.0 88.7 L 174.9 84.5 L 175.9 80.1 L 176.8 75.5 L 177.8 70.7 L 178.7 65.7 L 179.7 60.4 L 180.6 54.9 L 181.6 49.2 L 182.5 43.3 L 183.5 37.1 L 184.4 30.7 L 185.4 24.0 L 186.3 17.1\" class=\"svg-curve\" fill=\"none\"/><text x=\"176.1\" y=\"35.0\" class=\"svg-func-label\">g</text></svg>",
    "options": [
      "<svg viewBox=\"0 0 210 150\" class=\"math-svg\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\"><line x1=\"14\" y1=\"77.4\" x2=\"198\" y2=\"77.4\" class=\"svg-axis\"/><polygon points=\"200,77.4 194,74.4 194,80.4\" class=\"svg-axis-arrow\"/><text x=\"200\" y=\"89.4\" class=\"svg-axis-label\">x</text><line x1=\"54.6\" y1=\"138\" x2=\"54.6\" y2=\"10\" class=\"svg-axis\"/><polygon points=\"54.6,8 51.6,14 57.6,14\" class=\"svg-axis-arrow\"/><text x=\"61.6\" y=\"15\" class=\"svg-axis-label\">y</text><text x=\"44.6\" y=\"89.4\" class=\"svg-tick-label\">O</text><line x1=\"72.9\" y1=\"74.4\" x2=\"72.9\" y2=\"80.4\" class=\"svg-axis\"/><text x=\"72.9\" y=\"90.4\" text-anchor=\"middle\" class=\"svg-tick-label\">1</text><line x1=\"91.3\" y1=\"74.4\" x2=\"91.3\" y2=\"80.4\" class=\"svg-axis\"/><text x=\"91.3\" y=\"90.4\" text-anchor=\"middle\" class=\"svg-tick-label\">2</text><line x1=\"109.6\" y1=\"74.4\" x2=\"109.6\" y2=\"80.4\" class=\"svg-axis\"/><text x=\"109.6\" y=\"90.4\" text-anchor=\"middle\" class=\"svg-tick-label\">3</text><line x1=\"127.9\" y1=\"74.4\" x2=\"127.9\" y2=\"80.4\" class=\"svg-axis\"/><text x=\"127.9\" y=\"90.4\" text-anchor=\"middle\" class=\"svg-tick-label\">4</text><line x1=\"146.2\" y1=\"74.4\" x2=\"146.2\" y2=\"80.4\" class=\"svg-axis\"/><text x=\"146.2\" y=\"90.4\" text-anchor=\"middle\" class=\"svg-tick-label\">5</text><line x1=\"51.6\" y1=\"124.6\" x2=\"57.6\" y2=\"124.6\" class=\"svg-axis\"/><text x=\"47.6\" y=\"128.1\" text-anchor=\"end\" class=\"svg-tick-label\">-4</text><line x1=\"51.6\" y1=\"30.2\" x2=\"57.6\" y2=\"30.2\" class=\"svg-axis\"/><text x=\"47.6\" y=\"33.7\" text-anchor=\"end\" class=\"svg-tick-label\">4</text><path d=\"M 57.8 11.3 L 59.0 16.6 L 60.3 21.9 L 61.5 27.0 L 62.7 32.0 L 64.0 36.8 L 65.2 41.5 L 66.5 46.1 L 67.7 50.6 L 69.0 54.9 L 70.2 59.1 L 71.4 63.2 L 72.7 67.1 L 73.9 70.9 L 75.2 74.6 L 76.4 78.1 L 77.7 81.5 L 78.9 84.8 L 80.1 88.0 L 81.4 91.0 L 82.6 93.9 L 83.9 96.7 L 85.1 99.3 L 86.4 101.8 L 87.6 104.2 L 88.8 106.4 L 90.1 108.5 L 91.3 110.5 L 92.6 112.4 L 93.8 114.1 L 95.1 115.7 L 96.3 117.1 L 97.5 118.4 L 98.8 119.6 L 100.0 120.7 L 101.3 121.6 L 102.5 122.5 L 103.8 123.1 L 105.0 123.7 L 106.2 124.1 L 107.5 124.4 L 108.7 124.5 L 110.0 124.6 L 111.2 124.4 L 112.5 124.2 L 113.7 123.8 L 114.9 123.3 L 116.2 122.7 L 117.4 122.0 L 118.7 121.1 L 119.9 120.1 L 121.2 118.9 L 122.4 117.6 L 123.6 116.2 L 124.9 114.7 L 126.1 113.0 L 127.4 111.2 L 128.6 109.3 L 129.9 107.2 L 131.1 105.0 L 132.3 102.7 L 133.6 100.2 L 134.8 97.6 L 136.1 94.9 L 137.3 92.1 L 138.6 89.1 L 139.8 86.0 L 141.0 82.8 L 142.3 79.4 L 143.5 75.9 L 144.8 72.3 L 146.0 68.5 L 147.3 64.6 L 148.5 60.6 L 149.7 56.5 L 151.0 52.2 L 152.2 47.8 L 153.5 43.2 L 154.7 38.6 L 156.0 33.8 L 157.2 28.8 L 158.4 23.8 L 159.7 18.6 L 160.9 13.3 L 162.2 7.8\" class=\"svg-curve\" fill=\"none\"/></svg>",
      "<svg viewBox=\"0 0 210 150\" class=\"math-svg\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\"><line x1=\"14\" y1=\"77.4\" x2=\"198\" y2=\"77.4\" class=\"svg-axis\"/><polygon points=\"200,77.4 194,74.4 194,80.4\" class=\"svg-axis-arrow\"/><text x=\"200\" y=\"89.4\" class=\"svg-axis-label\">x</text><line x1=\"155.4\" y1=\"138\" x2=\"155.4\" y2=\"10\" class=\"svg-axis\"/><polygon points=\"155.4,8 152.4,14 158.4,14\" class=\"svg-axis-arrow\"/><text x=\"162.4\" y=\"15\" class=\"svg-axis-label\">y</text><text x=\"145.4\" y=\"89.4\" class=\"svg-tick-label\">O</text><line x1=\"63.8\" y1=\"74.4\" x2=\"63.8\" y2=\"80.4\" class=\"svg-axis\"/><text x=\"63.8\" y=\"90.4\" text-anchor=\"middle\" class=\"svg-tick-label\">-5</text><line x1=\"82.1\" y1=\"74.4\" x2=\"82.1\" y2=\"80.4\" class=\"svg-axis\"/><text x=\"82.1\" y=\"90.4\" text-anchor=\"middle\" class=\"svg-tick-label\">-4</text><line x1=\"100.4\" y1=\"74.4\" x2=\"100.4\" y2=\"80.4\" class=\"svg-axis\"/><text x=\"100.4\" y=\"90.4\" text-anchor=\"middle\" class=\"svg-tick-label\">-3</text><line x1=\"118.7\" y1=\"74.4\" x2=\"118.7\" y2=\"80.4\" class=\"svg-axis\"/><text x=\"118.7\" y=\"90.4\" text-anchor=\"middle\" class=\"svg-tick-label\">-2</text><line x1=\"137.1\" y1=\"74.4\" x2=\"137.1\" y2=\"80.4\" class=\"svg-axis\"/><text x=\"137.1\" y=\"90.4\" text-anchor=\"middle\" class=\"svg-tick-label\">-1</text><line x1=\"152.4\" y1=\"124.6\" x2=\"158.4\" y2=\"124.6\" class=\"svg-axis\"/><text x=\"148.4\" y=\"128.1\" text-anchor=\"end\" class=\"svg-tick-label\">-4</text><line x1=\"152.4\" y1=\"30.2\" x2=\"158.4\" y2=\"30.2\" class=\"svg-axis\"/><text x=\"148.4\" y=\"33.7\" text-anchor=\"end\" class=\"svg-tick-label\">4</text><path d=\"M 47.8 7.8 L 49.1 13.3 L 50.3 18.6 L 51.6 23.8 L 52.8 28.8 L 54.0 33.8 L 55.3 38.6 L 56.5 43.2 L 57.8 47.8 L 59.0 52.2 L 60.3 56.5 L 61.5 60.6 L 62.7 64.6 L 64.0 68.5 L 65.2 72.3 L 66.5 75.9 L 67.7 79.4 L 69.0 82.8 L 70.2 86.0 L 71.4 89.1 L 72.7 92.1 L 73.9 94.9 L 75.2 97.6 L 76.4 100.2 L 77.7 102.7 L 78.9 105.0 L 80.1 107.2 L 81.4 109.3 L 82.6 111.2 L 83.9 113.0 L 85.1 114.7 L 86.4 116.2 L 87.6 117.6 L 88.8 118.9 L 90.1 120.1 L 91.3 121.1 L 92.6 122.0 L 93.8 122.7 L 95.1 123.3 L 96.3 123.8 L 97.5 124.2 L 98.8 124.4 L 100.0 124.6 L 101.3 124.5 L 102.5 124.4 L 103.8 124.1 L 105.0 123.7 L 106.2 123.1 L 107.5 122.5 L 108.7 121.6 L 110.0 120.7 L 111.2 119.6 L 112.5 118.4 L 113.7 117.1 L 114.9 115.7 L 116.2 114.1 L 117.4 112.4 L 118.7 110.5 L 119.9 108.5 L 121.2 106.4 L 122.4 104.2 L 123.6 101.8 L 124.9 99.3 L 126.1 96.7 L 127.4 93.9 L 128.6 91.0 L 129.9 88.0 L 131.1 84.8 L 132.3 81.5 L 133.6 78.1 L 134.8 74.6 L 136.1 70.9 L 137.3 67.1 L 138.6 63.2 L 139.8 59.1 L 141.0 54.9 L 142.3 50.6 L 143.5 46.1 L 144.8 41.5 L 146.0 36.8 L 147.3 32.0 L 148.5 27.0 L 149.7 21.9 L 151.0 16.6 L 152.2 11.3\" class=\"svg-curve\" fill=\"none\"/></svg>",
      "<svg viewBox=\"0 0 210 150\" class=\"math-svg\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\"><line x1=\"14\" y1=\"77.4\" x2=\"198\" y2=\"77.4\" class=\"svg-axis\"/><polygon points=\"200,77.4 194,74.4 194,80.4\" class=\"svg-axis-arrow\"/><text x=\"200\" y=\"89.4\" class=\"svg-axis-label\">x</text><line x1=\"155.4\" y1=\"138\" x2=\"155.4\" y2=\"10\" class=\"svg-axis\"/><polygon points=\"155.4,8 152.4,14 158.4,14\" class=\"svg-axis-arrow\"/><text x=\"162.4\" y=\"15\" class=\"svg-axis-label\">y</text><text x=\"145.4\" y=\"89.4\" class=\"svg-tick-label\">O</text><line x1=\"63.8\" y1=\"74.4\" x2=\"63.8\" y2=\"80.4\" class=\"svg-axis\"/><text x=\"63.8\" y=\"90.4\" text-anchor=\"middle\" class=\"svg-tick-label\">-5</text><line x1=\"82.1\" y1=\"74.4\" x2=\"82.1\" y2=\"80.4\" class=\"svg-axis\"/><text x=\"82.1\" y=\"90.4\" text-anchor=\"middle\" class=\"svg-tick-label\">-4</text><line x1=\"100.4\" y1=\"74.4\" x2=\"100.4\" y2=\"80.4\" class=\"svg-axis\"/><text x=\"100.4\" y=\"90.4\" text-anchor=\"middle\" class=\"svg-tick-label\">-3</text><line x1=\"118.7\" y1=\"74.4\" x2=\"118.7\" y2=\"80.4\" class=\"svg-axis\"/><text x=\"118.7\" y=\"90.4\" text-anchor=\"middle\" class=\"svg-tick-label\">-2</text><line x1=\"137.1\" y1=\"74.4\" x2=\"137.1\" y2=\"80.4\" class=\"svg-axis\"/><text x=\"137.1\" y=\"90.4\" text-anchor=\"middle\" class=\"svg-tick-label\">-1</text><line x1=\"152.4\" y1=\"124.6\" x2=\"158.4\" y2=\"124.6\" class=\"svg-axis\"/><text x=\"148.4\" y=\"128.1\" text-anchor=\"end\" class=\"svg-tick-label\">-4</text><line x1=\"152.4\" y1=\"30.2\" x2=\"158.4\" y2=\"30.2\" class=\"svg-axis\"/><text x=\"148.4\" y=\"33.7\" text-anchor=\"end\" class=\"svg-tick-label\">4</text><path d=\"M 49.1 141.5 L 50.3 136.1 L 51.6 130.9 L 52.8 125.9 L 54.0 121.0 L 55.3 116.1 L 56.5 111.5 L 57.8 106.9 L 59.0 102.5 L 60.3 98.3 L 61.5 94.1 L 62.7 90.1 L 64.0 86.2 L 65.2 82.4 L 66.5 78.8 L 67.7 75.3 L 69.0 71.9 L 70.2 68.7 L 71.4 65.6 L 72.7 62.6 L 73.9 59.8 L 75.2 57.1 L 76.4 54.5 L 77.7 52.0 L 78.9 49.7 L 80.1 47.5 L 81.4 45.5 L 82.6 43.5 L 83.9 41.7 L 85.1 40.0 L 86.4 38.5 L 87.6 37.1 L 88.8 35.8 L 90.1 34.7 L 91.3 33.6 L 92.6 32.8 L 93.8 32.0 L 95.1 31.4 L 96.3 30.9 L 97.5 30.5 L 98.8 30.3 L 100.0 30.2 L 101.3 30.2 L 102.5 30.3 L 103.8 30.6 L 105.0 31.0 L 106.2 31.6 L 107.5 32.3 L 108.7 33.1 L 110.0 34.0 L 111.2 35.1 L 112.5 36.3 L 113.7 37.6 L 114.9 39.1 L 116.2 40.7 L 117.4 42.4 L 118.7 44.2 L 119.9 46.2 L 121.2 48.3 L 122.4 50.6 L 123.6 52.9 L 124.9 55.4 L 126.1 58.1 L 127.4 60.8 L 128.6 63.7 L 129.9 66.7 L 131.1 69.9 L 132.3 73.2 L 133.6 76.6 L 134.8 80.1 L 136.1 83.8 L 137.3 87.6 L 138.6 91.5 L 139.8 95.6 L 141.0 99.8 L 142.3 104.1 L 143.5 108.6 L 144.8 113.2 L 146.0 117.9 L 147.3 122.8 L 148.5 127.7 L 149.7 132.8 L 151.0 138.1\" class=\"svg-curve\" fill=\"none\"/></svg>",
      "<svg viewBox=\"0 0 210 150\" class=\"math-svg\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\"><line x1=\"14\" y1=\"77.4\" x2=\"198\" y2=\"77.4\" class=\"svg-axis\"/><polygon points=\"200,77.4 194,74.4 194,80.4\" class=\"svg-axis-arrow\"/><text x=\"200\" y=\"89.4\" class=\"svg-axis-label\">x</text><line x1=\"54.6\" y1=\"138\" x2=\"54.6\" y2=\"10\" class=\"svg-axis\"/><polygon points=\"54.6,8 51.6,14 57.6,14\" class=\"svg-axis-arrow\"/><text x=\"61.6\" y=\"15\" class=\"svg-axis-label\">y</text><text x=\"44.6\" y=\"89.4\" class=\"svg-tick-label\">O</text><line x1=\"72.9\" y1=\"74.4\" x2=\"72.9\" y2=\"80.4\" class=\"svg-axis\"/><text x=\"72.9\" y=\"90.4\" text-anchor=\"middle\" class=\"svg-tick-label\">1</text><line x1=\"91.3\" y1=\"74.4\" x2=\"91.3\" y2=\"80.4\" class=\"svg-axis\"/><text x=\"91.3\" y=\"90.4\" text-anchor=\"middle\" class=\"svg-tick-label\">2</text><line x1=\"109.6\" y1=\"74.4\" x2=\"109.6\" y2=\"80.4\" class=\"svg-axis\"/><text x=\"109.6\" y=\"90.4\" text-anchor=\"middle\" class=\"svg-tick-label\">3</text><line x1=\"127.9\" y1=\"74.4\" x2=\"127.9\" y2=\"80.4\" class=\"svg-axis\"/><text x=\"127.9\" y=\"90.4\" text-anchor=\"middle\" class=\"svg-tick-label\">4</text><line x1=\"146.2\" y1=\"74.4\" x2=\"146.2\" y2=\"80.4\" class=\"svg-axis\"/><text x=\"146.2\" y=\"90.4\" text-anchor=\"middle\" class=\"svg-tick-label\">5</text><line x1=\"51.6\" y1=\"124.6\" x2=\"57.6\" y2=\"124.6\" class=\"svg-axis\"/><text x=\"47.6\" y=\"128.1\" text-anchor=\"end\" class=\"svg-tick-label\">-4</text><line x1=\"51.6\" y1=\"30.2\" x2=\"57.6\" y2=\"30.2\" class=\"svg-axis\"/><text x=\"47.6\" y=\"33.7\" text-anchor=\"end\" class=\"svg-tick-label\">4</text><path d=\"M 59.0 138.1 L 60.3 132.8 L 61.5 127.7 L 62.7 122.8 L 64.0 117.9 L 65.2 113.2 L 66.5 108.6 L 67.7 104.1 L 69.0 99.8 L 70.2 95.6 L 71.4 91.5 L 72.7 87.6 L 73.9 83.8 L 75.2 80.1 L 76.4 76.6 L 77.7 73.2 L 78.9 69.9 L 80.1 66.7 L 81.4 63.7 L 82.6 60.8 L 83.9 58.1 L 85.1 55.4 L 86.4 52.9 L 87.6 50.6 L 88.8 48.3 L 90.1 46.2 L 91.3 44.2 L 92.6 42.4 L 93.8 40.7 L 95.1 39.1 L 96.3 37.6 L 97.5 36.3 L 98.8 35.1 L 100.0 34.0 L 101.3 33.1 L 102.5 32.3 L 103.8 31.6 L 105.0 31.0 L 106.2 30.6 L 107.5 30.3 L 108.7 30.2 L 110.0 30.2 L 111.2 30.3 L 112.5 30.5 L 113.7 30.9 L 114.9 31.4 L 116.2 32.0 L 117.4 32.8 L 118.7 33.6 L 119.9 34.7 L 121.2 35.8 L 122.4 37.1 L 123.6 38.5 L 124.9 40.0 L 126.1 41.7 L 127.4 43.5 L 128.6 45.5 L 129.9 47.5 L 131.1 49.7 L 132.3 52.0 L 133.6 54.5 L 134.8 57.1 L 136.1 59.8 L 137.3 62.6 L 138.6 65.6 L 139.8 68.7 L 141.0 71.9 L 142.3 75.3 L 143.5 78.8 L 144.8 82.4 L 146.0 86.2 L 147.3 90.1 L 148.5 94.1 L 149.7 98.3 L 151.0 102.5 L 152.2 106.9 L 153.5 111.5 L 154.7 116.1 L 156.0 121.0 L 157.2 125.9 L 158.4 130.9 L 159.7 136.1 L 160.9 141.5\" class=\"svg-curve\" fill=\"none\"/></svg>"
    ],
    "correctIndex": 0,
    "explanation": "A função $g$ tem máximo relativo em $a \\in ]-2,0[$ e mínimo relativo em $b \\in ]0,2[$, sendo crescente fora de $[a,b]$ e decrescente em $[a,b]$. Como $f(x) = g(x-3)$ é uma translação de $3$ unidades para a direita, os extremos de $f$ ocorrem em $a+3 \\in ]1,3[$ e $b+3 \\in ]3,5[$. Logo $f'$ é uma parábola com concavidade voltada para cima e zeros em $]1,3[$ e $]3,5[$."
  },
  {
    "id": 3,
    "topic": "Derivada (11.º ano)",
    "source": "Ficha 1 · Ex. 3 (Exame 2011)",
    "question": "Na figura está representada parte do gráfico de uma função $h'$, primeira derivada de $h$. Em qual das opções seguintes pode estar representada parte do gráfico da função $h$?",
    "svg": "<svg viewBox=\"0 0 240 180\" class=\"math-svg\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\"><line x1=\"14\" y1=\"90.0\" x2=\"228\" y2=\"90.0\" class=\"svg-axis\"/><polygon points=\"230,90.0 224,87.0 224,93.0\" class=\"svg-axis-arrow\"/><text x=\"230\" y=\"102.0\" class=\"svg-axis-label\">x</text><line x1=\"120.0\" y1=\"168\" x2=\"120.0\" y2=\"10\" class=\"svg-axis\"/><polygon points=\"120.0,8 117.0,14 123.0,14\" class=\"svg-axis-arrow\"/><text x=\"127.0\" y=\"15\" class=\"svg-axis-label\">y</text><text x=\"110.0\" y=\"102.0\" class=\"svg-tick-label\">O</text><path d=\"M 38.8 -0.2 L 40.1 2.9 L 41.3 5.8 L 42.6 8.7 L 43.8 11.5 L 45.1 14.2 L 46.3 16.9 L 47.6 19.5 L 48.8 22.0 L 50.1 24.5 L 51.3 26.9 L 52.6 29.2 L 53.8 31.5 L 55.1 33.6 L 56.3 35.8 L 57.6 37.9 L 58.8 39.9 L 60.0 41.8 L 61.3 43.7 L 62.5 45.6 L 63.8 47.3 L 65.0 49.1 L 66.3 50.7 L 67.5 52.4 L 68.8 53.9 L 70.0 55.5 L 71.3 56.9 L 72.5 58.4 L 73.8 59.8 L 75.0 61.1 L 76.3 62.4 L 77.5 63.7 L 78.8 64.9 L 80.0 66.1 L 81.3 67.2 L 82.5 68.3 L 83.8 69.4 L 85.0 70.4 L 86.3 71.4 L 87.5 72.4 L 88.8 73.3 L 90.0 74.2 L 91.3 75.1 L 92.5 75.9 L 93.8 76.7 L 95.0 77.5 L 96.3 78.3 L 97.5 79.0 L 98.8 79.8 L 100.0 80.5 L 101.3 81.2 L 102.5 81.8 L 103.8 82.5 L 105.0 83.1 L 106.3 83.8 L 107.5 84.4 L 108.8 85.0 L 110.0 85.5 L 111.3 86.1 L 112.5 86.7 L 113.8 87.3 L 115.0 87.8 L 116.3 88.4 L 117.5 88.9 L 118.8 89.5 L 120.0 90.0 L 121.2 90.5 L 122.5 91.1 L 123.7 91.6 L 125.0 92.2 L 126.2 92.7 L 127.5 93.3 L 128.7 93.9 L 130.0 94.5 L 131.2 95.0 L 132.5 95.6 L 133.7 96.2 L 135.0 96.9 L 136.2 97.5 L 137.5 98.2 L 138.7 98.8 L 140.0 99.5 L 141.2 100.2 L 142.5 101.0 L 143.7 101.7 L 145.0 102.5 L 146.2 103.3 L 147.5 104.1 L 148.7 104.9 L 150.0 105.8 L 151.2 106.7 L 152.5 107.6 L 153.7 108.6 L 155.0 109.6 L 156.2 110.6 L 157.5 111.7 L 158.7 112.8 L 160.0 113.9 L 161.2 115.1 L 162.5 116.3 L 163.7 117.6 L 165.0 118.9 L 166.2 120.2 L 167.5 121.6 L 168.7 123.1 L 170.0 124.5 L 171.2 126.1 L 172.5 127.6 L 173.7 129.3 L 175.0 130.9 L 176.2 132.7 L 177.5 134.4 L 178.7 136.3 L 180.0 138.2 L 181.2 140.1 L 182.4 142.1 L 183.7 144.2 L 184.9 146.4 L 186.2 148.5 L 187.4 150.8 L 188.7 153.1 L 189.9 155.5 L 191.2 158.0 L 192.4 160.5 L 193.7 163.1 L 194.9 165.8 L 196.2 168.5 L 197.4 171.3 L 198.7 174.2 L 199.9 177.1 L 201.2 180.2\" class=\"svg-curve\" fill=\"none\"/><text x=\"58.8\" y=\"41.4\" class=\"svg-func-label\">h'</text></svg>",
    "options": [
      "<svg viewBox=\"0 0 190 135\" class=\"math-svg\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\"><line x1=\"14\" y1=\"67.5\" x2=\"178\" y2=\"67.5\" class=\"svg-axis\"/><polygon points=\"180,67.5 174,64.5 174,70.5\" class=\"svg-axis-arrow\"/><text x=\"180\" y=\"79.5\" class=\"svg-axis-label\">x</text><line x1=\"95.0\" y1=\"123\" x2=\"95.0\" y2=\"10\" class=\"svg-axis\"/><polygon points=\"95.0,8 92.0,14 98.0,14\" class=\"svg-axis-arrow\"/><text x=\"102.0\" y=\"15\" class=\"svg-axis-label\">y</text><text x=\"85.0\" y=\"79.5\" class=\"svg-tick-label\">O</text><path d=\"M 33.7 130.4 L 34.7 128.2 L 35.7 126.0 L 36.7 123.8 L 37.7 121.7 L 38.7 119.7 L 39.7 117.8 L 40.7 115.9 L 41.7 114.0 L 42.7 112.2 L 43.7 110.5 L 44.7 108.8 L 45.7 107.1 L 46.7 105.5 L 47.7 104.0 L 48.7 102.5 L 49.7 101.0 L 50.7 99.6 L 51.8 98.3 L 52.8 96.9 L 53.8 95.7 L 54.8 94.4 L 55.8 93.2 L 56.8 92.1 L 57.8 91.0 L 58.8 89.9 L 59.8 88.9 L 60.8 87.9 L 61.8 86.9 L 62.8 85.9 L 63.8 85.0 L 64.8 84.2 L 65.8 83.3 L 66.8 82.5 L 67.8 81.7 L 68.9 81.0 L 69.9 80.2 L 70.9 79.5 L 71.9 78.8 L 72.9 78.2 L 73.9 77.5 L 74.9 76.9 L 75.9 76.3 L 76.9 75.7 L 77.9 75.2 L 78.9 74.6 L 79.9 74.1 L 80.9 73.6 L 81.9 73.1 L 82.9 72.6 L 83.9 72.2 L 84.9 71.7 L 85.9 71.3 L 87.0 70.8 L 88.0 70.4 L 89.0 70.0 L 90.0 69.5 L 91.0 69.1 L 92.0 68.7 L 93.0 68.3 L 94.0 67.9 L 95.0 67.5 L 96.0 67.1 L 97.0 66.7 L 98.0 66.3 L 99.0 65.9 L 100.0 65.5 L 101.0 65.0 L 102.0 64.6 L 103.0 64.2 L 104.1 63.7 L 105.1 63.3 L 106.1 62.8 L 107.1 62.4 L 108.1 61.9 L 109.1 61.4 L 110.1 60.9 L 111.1 60.4 L 112.1 59.8 L 113.1 59.3 L 114.1 58.7 L 115.1 58.1 L 116.1 57.5 L 117.1 56.8 L 118.1 56.2 L 119.1 55.5 L 120.1 54.8 L 121.1 54.0 L 122.2 53.3 L 123.2 52.5 L 124.2 51.7 L 125.2 50.8 L 126.2 50.0 L 127.2 49.1 L 128.2 48.1 L 129.2 47.1 L 130.2 46.1 L 131.2 45.1 L 132.2 44.0 L 133.2 42.9 L 134.2 41.8 L 135.2 40.6 L 136.2 39.3 L 137.2 38.1 L 138.2 36.7 L 139.3 35.4 L 140.3 34.0 L 141.3 32.5 L 142.3 31.0 L 143.3 29.5 L 144.3 27.9 L 145.3 26.2 L 146.3 24.5 L 147.3 22.8 L 148.3 21.0 L 149.3 19.1 L 150.3 17.2 L 151.3 15.3 L 152.3 13.3 L 153.3 11.2 L 154.3 9.0 L 155.3 6.8 L 156.3 4.6\" class=\"svg-curve\" fill=\"none\"/></svg>",
      "<svg viewBox=\"0 0 190 135\" class=\"math-svg\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\"><line x1=\"14\" y1=\"67.5\" x2=\"178\" y2=\"67.5\" class=\"svg-axis\"/><polygon points=\"180,67.5 174,64.5 174,70.5\" class=\"svg-axis-arrow\"/><text x=\"180\" y=\"79.5\" class=\"svg-axis-label\">x</text><line x1=\"95.0\" y1=\"123\" x2=\"95.0\" y2=\"10\" class=\"svg-axis\"/><polygon points=\"95.0,8 92.0,14 98.0,14\" class=\"svg-axis-arrow\"/><text x=\"102.0\" y=\"15\" class=\"svg-axis-label\">y</text><text x=\"85.0\" y=\"79.5\" class=\"svg-tick-label\">O</text><path d=\"M 33.7 4.6 L 34.7 6.8 L 35.7 9.0 L 36.7 11.2 L 37.7 13.3 L 38.7 15.3 L 39.7 17.2 L 40.7 19.1 L 41.7 21.0 L 42.7 22.8 L 43.7 24.5 L 44.7 26.2 L 45.7 27.9 L 46.7 29.5 L 47.7 31.0 L 48.7 32.5 L 49.7 34.0 L 50.7 35.4 L 51.8 36.7 L 52.8 38.1 L 53.8 39.3 L 54.8 40.6 L 55.8 41.8 L 56.8 42.9 L 57.8 44.0 L 58.8 45.1 L 59.8 46.1 L 60.8 47.1 L 61.8 48.1 L 62.8 49.1 L 63.8 50.0 L 64.8 50.8 L 65.8 51.7 L 66.8 52.5 L 67.8 53.3 L 68.9 54.0 L 69.9 54.8 L 70.9 55.5 L 71.9 56.2 L 72.9 56.8 L 73.9 57.5 L 74.9 58.1 L 75.9 58.7 L 76.9 59.3 L 77.9 59.8 L 78.9 60.4 L 79.9 60.9 L 80.9 61.4 L 81.9 61.9 L 82.9 62.4 L 83.9 62.8 L 84.9 63.3 L 85.9 63.7 L 87.0 64.2 L 88.0 64.6 L 89.0 65.0 L 90.0 65.5 L 91.0 65.9 L 92.0 66.3 L 93.0 66.7 L 94.0 67.1 L 95.0 67.5 L 96.0 67.9 L 97.0 68.3 L 98.0 68.7 L 99.0 69.1 L 100.0 69.5 L 101.0 70.0 L 102.0 70.4 L 103.0 70.8 L 104.1 71.3 L 105.1 71.7 L 106.1 72.2 L 107.1 72.6 L 108.1 73.1 L 109.1 73.6 L 110.1 74.1 L 111.1 74.6 L 112.1 75.2 L 113.1 75.7 L 114.1 76.3 L 115.1 76.9 L 116.1 77.5 L 117.1 78.2 L 118.1 78.8 L 119.1 79.5 L 120.1 80.2 L 121.1 81.0 L 122.2 81.7 L 123.2 82.5 L 124.2 83.3 L 125.2 84.2 L 126.2 85.0 L 127.2 85.9 L 128.2 86.9 L 129.2 87.9 L 130.2 88.9 L 131.2 89.9 L 132.2 91.0 L 133.2 92.1 L 134.2 93.2 L 135.2 94.4 L 136.2 95.7 L 137.2 96.9 L 138.2 98.3 L 139.3 99.6 L 140.3 101.0 L 141.3 102.5 L 142.3 104.0 L 143.3 105.5 L 144.3 107.1 L 145.3 108.8 L 146.3 110.5 L 147.3 112.2 L 148.3 114.0 L 149.3 115.9 L 150.3 117.8 L 151.3 119.7 L 152.3 121.7 L 153.3 123.8 L 154.3 126.0 L 155.3 128.2 L 156.3 130.4\" class=\"svg-curve\" fill=\"none\"/></svg>",
      "<svg viewBox=\"0 0 190 135\" class=\"math-svg\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\"><line x1=\"14\" y1=\"67.5\" x2=\"178\" y2=\"67.5\" class=\"svg-axis\"/><polygon points=\"180,67.5 174,64.5 174,70.5\" class=\"svg-axis-arrow\"/><text x=\"180\" y=\"79.5\" class=\"svg-axis-label\">x</text><line x1=\"95.0\" y1=\"123\" x2=\"95.0\" y2=\"10\" class=\"svg-axis\"/><polygon points=\"95.0,8 92.0,14 98.0,14\" class=\"svg-axis-arrow\"/><text x=\"102.0\" y=\"15\" class=\"svg-axis-label\">y</text><text x=\"85.0\" y=\"79.5\" class=\"svg-tick-label\">O</text><path d=\"M 24.6 19.3 L 25.6 20.7 L 26.6 22.0 L 27.6 23.3 L 28.6 24.6 L 29.6 25.9 L 30.6 27.2 L 31.6 28.4 L 32.6 29.7 L 33.7 30.9 L 34.7 32.1 L 35.7 33.2 L 36.7 34.4 L 37.7 35.5 L 38.7 36.6 L 39.7 37.7 L 40.7 38.8 L 41.7 39.9 L 42.7 40.9 L 43.7 41.9 L 44.7 42.9 L 45.7 43.9 L 46.7 44.8 L 47.7 45.8 L 48.7 46.7 L 49.7 47.6 L 50.7 48.4 L 51.8 49.3 L 52.8 50.1 L 53.8 51.0 L 54.8 51.8 L 55.8 52.5 L 56.8 53.3 L 57.8 54.0 L 58.8 54.7 L 59.8 55.4 L 60.8 56.1 L 61.8 56.8 L 62.8 57.4 L 63.8 58.0 L 64.8 58.6 L 65.8 59.2 L 66.8 59.8 L 67.8 60.3 L 68.9 60.8 L 69.9 61.4 L 70.9 61.8 L 71.9 62.3 L 72.9 62.7 L 73.9 63.2 L 74.9 63.6 L 75.9 63.9 L 76.9 64.3 L 77.9 64.7 L 78.9 65.0 L 79.9 65.3 L 80.9 65.6 L 81.9 65.8 L 82.9 66.1 L 83.9 66.3 L 84.9 66.5 L 85.9 66.7 L 87.0 66.9 L 88.0 67.0 L 89.0 67.1 L 90.0 67.3 L 91.0 67.3 L 92.0 67.4 L 93.0 67.5 L 94.0 67.5 L 95.0 67.5 L 96.0 67.5 L 97.0 67.5 L 98.0 67.4 L 99.0 67.3 L 100.0 67.3 L 101.0 67.1 L 102.0 67.0 L 103.0 66.9 L 104.1 66.7 L 105.1 66.5 L 106.1 66.3 L 107.1 66.1 L 108.1 65.8 L 109.1 65.6 L 110.1 65.3 L 111.1 65.0 L 112.1 64.7 L 113.1 64.3 L 114.1 63.9 L 115.1 63.6 L 116.1 63.2 L 117.1 62.7 L 118.1 62.3 L 119.1 61.8 L 120.1 61.4 L 121.1 60.8 L 122.2 60.3 L 123.2 59.8 L 124.2 59.2 L 125.2 58.6 L 126.2 58.0 L 127.2 57.4 L 128.2 56.8 L 129.2 56.1 L 130.2 55.4 L 131.2 54.7 L 132.2 54.0 L 133.2 53.3 L 134.2 52.5 L 135.2 51.8 L 136.2 51.0 L 137.2 50.1 L 138.2 49.3 L 139.3 48.4 L 140.3 47.6 L 141.3 46.7 L 142.3 45.8 L 143.3 44.8 L 144.3 43.9 L 145.3 42.9 L 146.3 41.9 L 147.3 40.9 L 148.3 39.9 L 149.3 38.8 L 150.3 37.7 L 151.3 36.6 L 152.3 35.5 L 153.3 34.4 L 154.3 33.2 L 155.3 32.1 L 156.3 30.9 L 157.4 29.7 L 158.4 28.4 L 159.4 27.2 L 160.4 25.9 L 161.4 24.6 L 162.4 23.3 L 163.4 22.0 L 164.4 20.7 L 165.4 19.3\" class=\"svg-curve\" fill=\"none\"/></svg>",
      "<svg viewBox=\"0 0 190 135\" class=\"math-svg\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\"><line x1=\"14\" y1=\"67.5\" x2=\"178\" y2=\"67.5\" class=\"svg-axis\"/><polygon points=\"180,67.5 174,64.5 174,70.5\" class=\"svg-axis-arrow\"/><text x=\"180\" y=\"79.5\" class=\"svg-axis-label\">x</text><line x1=\"95.0\" y1=\"123\" x2=\"95.0\" y2=\"10\" class=\"svg-axis\"/><polygon points=\"95.0,8 92.0,14 98.0,14\" class=\"svg-axis-arrow\"/><text x=\"102.0\" y=\"15\" class=\"svg-axis-label\">y</text><text x=\"85.0\" y=\"79.5\" class=\"svg-tick-label\">O</text><path d=\"M 24.6 115.7 L 25.6 114.3 L 26.6 113.0 L 27.6 111.7 L 28.6 110.4 L 29.6 109.1 L 30.6 107.8 L 31.6 106.6 L 32.6 105.3 L 33.7 104.1 L 34.7 102.9 L 35.7 101.8 L 36.7 100.6 L 37.7 99.5 L 38.7 98.4 L 39.7 97.3 L 40.7 96.2 L 41.7 95.1 L 42.7 94.1 L 43.7 93.1 L 44.7 92.1 L 45.7 91.1 L 46.7 90.2 L 47.7 89.2 L 48.7 88.3 L 49.7 87.4 L 50.7 86.6 L 51.8 85.7 L 52.8 84.9 L 53.8 84.0 L 54.8 83.2 L 55.8 82.5 L 56.8 81.7 L 57.8 81.0 L 58.8 80.3 L 59.8 79.6 L 60.8 78.9 L 61.8 78.2 L 62.8 77.6 L 63.8 77.0 L 64.8 76.4 L 65.8 75.8 L 66.8 75.2 L 67.8 74.7 L 68.9 74.2 L 69.9 73.6 L 70.9 73.2 L 71.9 72.7 L 72.9 72.3 L 73.9 71.8 L 74.9 71.4 L 75.9 71.1 L 76.9 70.7 L 77.9 70.3 L 78.9 70.0 L 79.9 69.7 L 80.9 69.4 L 81.9 69.2 L 82.9 68.9 L 83.9 68.7 L 84.9 68.5 L 85.9 68.3 L 87.0 68.1 L 88.0 68.0 L 89.0 67.9 L 90.0 67.7 L 91.0 67.7 L 92.0 67.6 L 93.0 67.5 L 94.0 67.5 L 95.0 67.5 L 96.0 67.5 L 97.0 67.5 L 98.0 67.6 L 99.0 67.7 L 100.0 67.7 L 101.0 67.9 L 102.0 68.0 L 103.0 68.1 L 104.1 68.3 L 105.1 68.5 L 106.1 68.7 L 107.1 68.9 L 108.1 69.2 L 109.1 69.4 L 110.1 69.7 L 111.1 70.0 L 112.1 70.3 L 113.1 70.7 L 114.1 71.1 L 115.1 71.4 L 116.1 71.8 L 117.1 72.3 L 118.1 72.7 L 119.1 73.2 L 120.1 73.6 L 121.1 74.2 L 122.2 74.7 L 123.2 75.2 L 124.2 75.8 L 125.2 76.4 L 126.2 77.0 L 127.2 77.6 L 128.2 78.2 L 129.2 78.9 L 130.2 79.6 L 131.2 80.3 L 132.2 81.0 L 133.2 81.7 L 134.2 82.5 L 135.2 83.2 L 136.2 84.0 L 137.2 84.9 L 138.2 85.7 L 139.3 86.6 L 140.3 87.4 L 141.3 88.3 L 142.3 89.2 L 143.3 90.2 L 144.3 91.1 L 145.3 92.1 L 146.3 93.1 L 147.3 94.1 L 148.3 95.1 L 149.3 96.2 L 150.3 97.3 L 151.3 98.4 L 152.3 99.5 L 153.3 100.6 L 154.3 101.8 L 155.3 102.9 L 156.3 104.1 L 157.4 105.3 L 158.4 106.6 L 159.4 107.8 L 160.4 109.1 L 161.4 110.4 L 162.4 111.7 L 163.4 113.0 L 164.4 114.3 L 165.4 115.7\" class=\"svg-curve\" fill=\"none\"/></svg>"
    ],
    "correctIndex": 3,
    "explanation": "Observando o gráfico de $h'$, temos $h'(x) > 0$ para $x < 0$, $h'(0) = 0$ e $h'(x) < 0$ para $x > 0$. Portanto, $h$ é crescente em $]-\\infty, 0]$ e decrescente em $[0, +\\infty[$, atingindo um máximo em $x=0$, o que corresponde à opção (D)."
  },
  {
    "id": 4,
    "topic": "Derivada (11.º ano)",
    "source": "Ficha 1 · Ex. 4 (Exame 2011)",
    "question": "Sejam $f$ e $g$ duas funções deriváveis em $\\mathbb{R}$. Sabe-se que $f(1) = f'(1) = 1$ e $g(x) = (2x-1) \\times f(x)$ para todo o $x \\in \\mathbb{R}$. Qual é a equação reduzida da reta tangente ao gráfico de $g$ no ponto de abcissa $1$?",
    "options": [
      "$y = 3x - 2$",
      "$y = 3x + 4$",
      "$y = 2x - 1$",
      "$y = -3x + 2$"
    ],
    "correctIndex": 0,
    "explanation": "$g'(x) = 2f(x) + (2x-1)f'(x)$, pelo que $g'(1) = 2f(1) + 1\\cdot f'(1) = 3$. Além disso, $g(1) = (2-1)f(1) = 1$. A reta tangente tem equação $y - 1 = 3(x - 1) \\Leftrightarrow y = 3x - 2$."
  },
  {
    "id": 5,
    "topic": "Derivada (11.º ano)",
    "source": "Ficha 1 · Ex. 5 (Exame 2011)",
    "question": "Na figura está representada parte do gráfico de uma função polinomial $f$, de grau $3$ e domínio $\\mathbb{R}$, com zeros em $-2$, $2$ e $5$. Qual das afirmações seguintes é verdadeira?",
    "svg": "<svg viewBox=\"0 0 240 180\" class=\"math-svg\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\"><line x1=\"14\" y1=\"90.0\" x2=\"228\" y2=\"90.0\" class=\"svg-axis\"/><polygon points=\"230,90.0 224,87.0 224,93.0\" class=\"svg-axis-arrow\"/><text x=\"230\" y=\"102.0\" class=\"svg-axis-label\">x</text><line x1=\"89.4\" y1=\"168\" x2=\"89.4\" y2=\"10\" class=\"svg-axis\"/><polygon points=\"89.4,8 86.4,14 92.4,14\" class=\"svg-axis-arrow\"/><text x=\"96.4\" y=\"15\" class=\"svg-axis-label\">y</text><text x=\"79.4\" y=\"102.0\" class=\"svg-tick-label\">O</text><line x1=\"48.6\" y1=\"87.0\" x2=\"48.6\" y2=\"93.0\" class=\"svg-axis\"/><text x=\"48.6\" y=\"103.0\" text-anchor=\"middle\" class=\"svg-tick-label\">-2</text><line x1=\"130.2\" y1=\"87.0\" x2=\"130.2\" y2=\"93.0\" class=\"svg-axis\"/><text x=\"130.2\" y=\"103.0\" text-anchor=\"middle\" class=\"svg-tick-label\">2</text><line x1=\"191.4\" y1=\"87.0\" x2=\"191.4\" y2=\"93.0\" class=\"svg-axis\"/><text x=\"191.4\" y=\"103.0\" text-anchor=\"middle\" class=\"svg-tick-label\">5</text><path d=\"M 34.3 154.3 L 35.6 147.5 L 36.8 140.9 L 38.0 134.6 L 39.3 128.6 L 40.5 122.7 L 41.8 117.1 L 43.0 111.7 L 44.2 106.5 L 45.5 101.6 L 46.7 96.8 L 47.9 92.3 L 49.2 88.0 L 50.4 83.9 L 51.7 80.0 L 52.9 76.2 L 54.1 72.7 L 55.4 69.4 L 56.6 66.2 L 57.9 63.3 L 59.1 60.5 L 60.3 57.9 L 61.6 55.5 L 62.8 53.2 L 64.0 51.1 L 65.3 49.2 L 66.5 47.4 L 67.8 45.8 L 69.0 44.3 L 70.2 43.0 L 71.5 41.9 L 72.7 40.8 L 74.0 39.9 L 75.2 39.2 L 76.4 38.6 L 77.7 38.1 L 78.9 37.7 L 80.1 37.5 L 81.4 37.4 L 82.6 37.4 L 83.9 37.5 L 85.1 37.7 L 86.3 38.0 L 87.6 38.5 L 88.8 39.0 L 90.1 39.6 L 91.3 40.3 L 92.5 41.1 L 93.8 42.0 L 95.0 43.0 L 96.2 44.0 L 97.5 45.1 L 98.7 46.3 L 100.0 47.6 L 101.2 48.9 L 102.4 50.3 L 103.7 51.7 L 104.9 53.2 L 106.2 54.7 L 107.4 56.3 L 108.6 58.0 L 109.9 59.7 L 111.1 61.4 L 112.4 63.1 L 113.6 64.9 L 114.8 66.7 L 116.1 68.5 L 117.3 70.4 L 118.5 72.2 L 119.8 74.1 L 121.0 76.0 L 122.3 77.9 L 123.5 79.8 L 124.7 81.7 L 126.0 83.6 L 127.2 85.5 L 128.5 87.4 L 129.7 89.2 L 130.9 91.1 L 132.2 92.9 L 133.4 94.7 L 134.6 96.5 L 135.9 98.2 L 137.1 99.9 L 138.4 101.6 L 139.6 103.2 L 140.8 104.8 L 142.1 106.4 L 143.3 107.8 L 144.6 109.3 L 145.8 110.7 L 147.0 112.0 L 148.3 113.2 L 149.5 114.4 L 150.7 115.5 L 152.0 116.5 L 153.2 117.5 L 154.5 118.4 L 155.7 119.1 L 156.9 119.8 L 158.2 120.4 L 159.4 120.9 L 160.7 121.4 L 161.9 121.7 L 163.1 121.9 L 164.4 122.0 L 165.6 121.9 L 166.8 121.8 L 168.1 121.5 L 169.3 121.2 L 170.6 120.7 L 171.8 120.0 L 173.0 119.3 L 174.3 118.3 L 175.5 117.3 L 176.8 116.1 L 178.0 114.8 L 179.2 113.3 L 180.5 111.7 L 181.7 109.9 L 182.9 107.9 L 184.2 105.8 L 185.4 103.5 L 186.7 101.0 L 187.9 98.4 L 189.1 95.6 L 190.4 92.6 L 191.6 89.4 L 192.9 86.1 L 194.1 82.5 L 195.3 78.8 L 196.6 74.8 L 197.8 70.7 L 199.0 66.3 L 200.3 61.8 L 201.5 57.0 L 202.8 52.0 L 204.0 46.8 L 205.2 41.4 L 206.5 35.7 L 207.7 29.8\" class=\"svg-curve\" fill=\"none\"/><text x=\"197.5\" y=\"37.1\" class=\"svg-func-label\">f</text></svg>",
    "options": [
      "$f'(0) \\times f'(6) = 0$",
      "$f'(-3) \\times f'(6) < 0$",
      "$f'(-3) \\times f'(0) > 0$",
      "$f'(0) \\times f'(6) < 0$"
    ],
    "correctIndex": 3,
    "explanation": "Pelo gráfico, $f$ é crescente em $x=-3$ ($f'(-3)>0$), decrescente em $x=0$ ($f'(0)<0$) e crescente em $x=6$ ($f'(6)>0$). Logo, $f'(0) \\times f'(6) < 0$."
  },
  {
    "id": 6,
    "topic": "Derivada (11.º ano)",
    "source": "Ficha 1 · Ex. 6 (TI 11.º 2011)",
    "question": "Seja $f$ uma função real de variável real tal que $f'(2) = 9$ e a reta tangente ao gráfico de $f$ no ponto de abcissa $2$ interseta o eixo $Oy$ no ponto de ordenada $-15$. Qual é o valor de $f(2)$?",
    "options": [
      "$1$",
      "$2$",
      "$3$",
      "$4$"
    ],
    "correctIndex": 2,
    "explanation": "A reta tangente tem declive $m = f'(2) = 9$ e ordenada na origem $b = -15$, logo a sua equação é $y = 9x - 15$. Como o ponto $(2, f(2))$ pertence à reta, $f(2) = 9(2) - 15 = 3$."
  },
  {
    "id": 7,
    "topic": "Derivada (11.º ano)",
    "source": "Ficha 1 · Ex. 7 (TI 11.º 2011)",
    "question": "Considere a função $f$, de domínio $\\mathbb{R}$, definida por $f(x) = x^3 + 3x^2 - 9x - 11$. Qual é o mínimo relativo de $f$ e em que intervalo a função é estritamente decrescente?",
    "options": [
      "Mínimo relativo $-16$; decrescente em $[-3, 1]$",
      "Mínimo relativo $16$; decrescente em $[-3, 1]$",
      "Mínimo relativo $-16$; decrescente em $[-1, 3]$",
      "Mínimo relativo $-20$; decrescente em $[1, +\\infty[$"
    ],
    "correctIndex": 0,
    "explanation": "$f'(x) = 3x^2 + 6x - 9 = 3(x+3)(x-1)$. Logo $f'(x) < 0$ em $]-3, 1[$ ($f$ é decrescente em $[-3, 1]$) e atinge o mínimo relativo em $x = 1$: $f(1) = 1 + 3 - 9 - 11 = -16$."
  },
  {
    "id": 8,
    "topic": "Derivada (11.º ano)",
    "source": "Ficha 1 · Ex. 8 (Exame 2010)",
    "question": "Na figura está representada parte do gráfico da função derivada $f'$ de uma função $f$. Em qual das figuras seguintes pode estar representada parte do gráfico da função $f$?",
    "svg": "<svg viewBox=\"0 0 240 180\" class=\"math-svg\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\"><line x1=\"14\" y1=\"110.2\" x2=\"228\" y2=\"110.2\" class=\"svg-axis\"/><polygon points=\"230,110.2 224,107.2 224,113.2\" class=\"svg-axis-arrow\"/><text x=\"230\" y=\"122.2\" class=\"svg-axis-label\">x</text><line x1=\"63.3\" y1=\"168\" x2=\"63.3\" y2=\"10\" class=\"svg-axis\"/><polygon points=\"63.3,8 60.3,14 66.3,14\" class=\"svg-axis-arrow\"/><text x=\"70.3\" y=\"15\" class=\"svg-axis-label\">y</text><text x=\"53.3\" y=\"122.2\" class=\"svg-tick-label\">O</text><line x1=\"101.1\" y1=\"107.2\" x2=\"101.1\" y2=\"113.2\" class=\"svg-axis\"/><text x=\"101.1\" y=\"123.2\" text-anchor=\"middle\" class=\"svg-tick-label\">a</text><line x1=\"169.1\" y1=\"107.2\" x2=\"169.1\" y2=\"113.2\" class=\"svg-axis\"/><text x=\"169.1\" y=\"123.2\" text-anchor=\"middle\" class=\"svg-tick-label\">b</text><path d=\"M 52.0 34.3 L 53.1 36.7 L 54.2 39.1 L 55.3 41.4 L 56.4 43.7 L 57.5 46.0 L 58.6 48.3 L 59.7 50.5 L 60.9 52.7 L 62.0 54.8 L 63.1 56.9 L 64.2 59.0 L 65.3 61.1 L 66.4 63.1 L 67.5 65.1 L 68.6 67.0 L 69.7 69.0 L 70.8 70.9 L 71.9 72.7 L 73.0 74.6 L 74.1 76.4 L 75.2 78.1 L 76.3 79.9 L 77.4 81.6 L 78.6 83.2 L 79.7 84.9 L 80.8 86.5 L 81.9 88.0 L 83.0 89.6 L 84.1 91.1 L 85.2 92.5 L 86.3 94.0 L 87.4 95.4 L 88.5 96.8 L 89.6 98.1 L 90.7 99.4 L 91.8 100.7 L 92.9 102.0 L 94.0 103.2 L 95.1 104.4 L 96.3 105.5 L 97.4 106.6 L 98.5 107.7 L 99.6 108.8 L 100.7 109.8 L 101.8 110.8 L 102.9 111.7 L 104.0 112.7 L 105.1 113.6 L 106.2 114.4 L 107.3 115.2 L 108.4 116.0 L 109.5 116.8 L 110.6 117.5 L 111.7 118.2 L 112.8 118.9 L 114.0 119.5 L 115.1 120.1 L 116.2 120.7 L 117.3 121.2 L 118.4 121.7 L 119.5 122.2 L 120.6 122.7 L 121.7 123.1 L 122.8 123.4 L 123.9 123.8 L 125.0 124.1 L 126.1 124.4 L 127.2 124.6 L 128.3 124.8 L 129.4 125.0 L 130.6 125.2 L 131.7 125.3 L 132.8 125.4 L 133.9 125.4 L 135.0 125.4 L 136.1 125.4 L 137.2 125.4 L 138.3 125.3 L 139.4 125.2 L 140.5 125.1 L 141.6 124.9 L 142.7 124.7 L 143.8 124.4 L 144.9 124.2 L 146.0 123.9 L 147.1 123.5 L 148.3 123.2 L 149.4 122.8 L 150.5 122.3 L 151.6 121.9 L 152.7 121.4 L 153.8 120.8 L 154.9 120.3 L 156.0 119.7 L 157.1 119.1 L 158.2 118.4 L 159.3 117.7 L 160.4 117.0 L 161.5 116.2 L 162.6 115.4 L 163.7 114.6 L 164.8 113.8 L 166.0 112.9 L 167.1 112.0 L 168.2 111.0 L 169.3 110.0 L 170.4 109.0 L 171.5 108.0 L 172.6 106.9 L 173.7 105.8 L 174.8 104.6 L 175.9 103.5 L 177.0 102.3 L 178.1 101.0 L 179.2 99.7 L 180.3 98.4 L 181.4 97.1 L 182.5 95.7 L 183.7 94.3 L 184.8 92.9 L 185.9 91.4 L 187.0 89.9 L 188.1 88.4 L 189.2 86.8 L 190.3 85.2 L 191.4 83.6 L 192.5 82.0 L 193.6 80.3 L 194.7 78.5 L 195.8 76.8 L 196.9 75.0 L 198.0 73.2 L 199.1 71.3 L 200.3 69.4 L 201.4 67.5 L 202.5 65.6 L 203.6 63.6 L 204.7 61.6 L 205.8 59.5 L 206.9 57.4\" class=\"svg-curve\" fill=\"none\"/><text x=\"188.0\" y=\"42.9\" class=\"svg-func-label\">f'</text></svg>",
    "options": [
      "<svg viewBox=\"0 0 195 140\" class=\"math-svg\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\"><line x1=\"14\" y1=\"74.9\" x2=\"183\" y2=\"74.9\" class=\"svg-axis\"/><polygon points=\"185,74.9 179,71.9 179,77.9\" class=\"svg-axis-arrow\"/><text x=\"185\" y=\"86.9\" class=\"svg-axis-label\">x</text><line x1=\"53.3\" y1=\"128\" x2=\"53.3\" y2=\"10\" class=\"svg-axis\"/><polygon points=\"53.3,8 50.3,14 56.3,14\" class=\"svg-axis-arrow\"/><text x=\"60.3\" y=\"15\" class=\"svg-axis-label\">y</text><text x=\"43.3\" y=\"86.9\" class=\"svg-tick-label\">O</text><line x1=\"82.8\" y1=\"71.9\" x2=\"82.8\" y2=\"77.9\" class=\"svg-axis\"/><text x=\"82.8\" y=\"87.9\" text-anchor=\"middle\" class=\"svg-tick-label\">a</text><line x1=\"135.8\" y1=\"71.9\" x2=\"135.8\" y2=\"77.9\" class=\"svg-axis\"/><text x=\"135.8\" y=\"87.9\" text-anchor=\"middle\" class=\"svg-tick-label\">b</text><path d=\"M 38.6 115.0 L 39.5 112.9 L 40.4 110.9 L 41.3 109.0 L 42.2 107.1 L 43.1 105.3 L 44.0 103.6 L 44.9 101.9 L 45.8 100.2 L 46.8 98.6 L 47.7 97.1 L 48.6 95.6 L 49.5 94.2 L 50.4 92.8 L 51.3 91.5 L 52.2 90.2 L 53.1 89.0 L 54.0 87.8 L 54.9 86.7 L 55.8 85.6 L 56.7 84.6 L 57.6 83.6 L 58.5 82.7 L 59.4 81.8 L 60.3 80.9 L 61.2 80.1 L 62.1 79.4 L 63.0 78.6 L 63.9 78.0 L 64.8 77.3 L 65.7 76.7 L 66.6 76.2 L 67.6 75.6 L 68.5 75.2 L 69.4 74.7 L 70.3 74.3 L 71.2 73.9 L 72.1 73.6 L 73.0 73.2 L 73.9 73.0 L 74.8 72.7 L 75.7 72.5 L 76.6 72.3 L 77.5 72.1 L 78.4 72.0 L 79.3 71.9 L 80.2 71.8 L 81.1 71.7 L 82.0 71.7 L 82.9 71.7 L 83.8 71.7 L 84.7 71.8 L 85.6 71.8 L 86.5 71.9 L 87.4 72.0 L 88.4 72.1 L 89.3 72.3 L 90.2 72.4 L 91.1 72.6 L 92.0 72.8 L 92.9 73.0 L 93.8 73.2 L 94.7 73.4 L 95.6 73.7 L 96.5 73.9 L 97.4 74.2 L 98.3 74.5 L 99.2 74.8 L 100.1 75.1 L 101.0 75.4 L 101.9 75.7 L 102.8 76.0 L 103.7 76.3 L 104.6 76.6 L 105.5 77.0 L 106.4 77.3 L 107.3 77.7 L 108.2 78.0 L 109.2 78.3 L 110.1 78.7 L 111.0 79.0 L 111.9 79.4 L 112.8 79.7 L 113.7 80.0 L 114.6 80.4 L 115.5 80.7 L 116.4 81.0 L 117.3 81.3 L 118.2 81.6 L 119.1 81.9 L 120.0 82.2 L 120.9 82.5 L 121.8 82.8 L 122.7 83.0 L 123.6 83.3 L 124.5 83.5 L 125.4 83.7 L 126.3 83.9 L 127.2 84.1 L 128.1 84.3 L 129.0 84.5 L 130.0 84.6 L 130.9 84.7 L 131.8 84.8 L 132.7 84.9 L 133.6 85.0 L 134.5 85.0 L 135.4 85.1 L 136.3 85.1 L 137.2 85.0 L 138.1 85.0 L 139.0 84.9 L 139.9 84.8 L 140.8 84.7 L 141.7 84.5 L 142.6 84.3 L 143.5 84.1 L 144.4 83.9 L 145.3 83.6 L 146.2 83.3 L 147.1 83.0 L 148.0 82.6 L 148.9 82.2 L 149.8 81.7 L 150.8 81.3 L 151.7 80.7 L 152.6 80.2 L 153.5 79.6 L 154.4 79.0 L 155.3 78.3 L 156.2 77.6 L 157.1 76.8 L 158.0 76.1 L 158.9 75.2 L 159.8 74.3 L 160.7 73.4 L 161.6 72.5 L 162.5 71.4 L 163.4 70.4 L 164.3 69.3 L 165.2 68.1\" class=\"svg-curve\" fill=\"none\"/></svg>",
      "<svg viewBox=\"0 0 195 140\" class=\"math-svg\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\"><line x1=\"14\" y1=\"74.9\" x2=\"183\" y2=\"74.9\" class=\"svg-axis\"/><polygon points=\"185,74.9 179,71.9 179,77.9\" class=\"svg-axis-arrow\"/><text x=\"185\" y=\"86.9\" class=\"svg-axis-label\">x</text><line x1=\"53.3\" y1=\"128\" x2=\"53.3\" y2=\"10\" class=\"svg-axis\"/><polygon points=\"53.3,8 50.3,14 56.3,14\" class=\"svg-axis-arrow\"/><text x=\"60.3\" y=\"15\" class=\"svg-axis-label\">y</text><text x=\"43.3\" y=\"86.9\" class=\"svg-tick-label\">O</text><line x1=\"82.8\" y1=\"71.9\" x2=\"82.8\" y2=\"77.9\" class=\"svg-axis\"/><text x=\"82.8\" y=\"87.9\" text-anchor=\"middle\" class=\"svg-tick-label\">a</text><line x1=\"135.8\" y1=\"71.9\" x2=\"135.8\" y2=\"77.9\" class=\"svg-axis\"/><text x=\"135.8\" y=\"87.9\" text-anchor=\"middle\" class=\"svg-tick-label\">b</text><path d=\"M 38.6 27.0 L 39.5 29.0 L 40.4 31.0 L 41.3 33.0 L 42.2 34.8 L 43.1 36.7 L 44.0 38.4 L 44.9 40.1 L 45.8 41.8 L 46.8 43.3 L 47.7 44.9 L 48.6 46.4 L 49.5 47.8 L 50.4 49.2 L 51.3 50.5 L 52.2 51.8 L 53.1 53.0 L 54.0 54.1 L 54.9 55.3 L 55.8 56.3 L 56.7 57.4 L 57.6 58.4 L 58.5 59.3 L 59.4 60.2 L 60.3 61.0 L 61.2 61.8 L 62.1 62.6 L 63.0 63.3 L 63.9 64.0 L 64.8 64.6 L 65.7 65.2 L 66.6 65.8 L 67.6 66.3 L 68.5 66.8 L 69.4 67.3 L 70.3 67.7 L 71.2 68.1 L 72.1 68.4 L 73.0 68.7 L 73.9 69.0 L 74.8 69.3 L 75.7 69.5 L 76.6 69.7 L 77.5 69.8 L 78.4 70.0 L 79.3 70.1 L 80.2 70.2 L 81.1 70.2 L 82.0 70.3 L 82.9 70.3 L 83.8 70.2 L 84.7 70.2 L 85.6 70.1 L 86.5 70.1 L 87.4 70.0 L 88.4 69.8 L 89.3 69.7 L 90.2 69.6 L 91.1 69.4 L 92.0 69.2 L 92.9 69.0 L 93.8 68.8 L 94.7 68.5 L 95.6 68.3 L 96.5 68.0 L 97.4 67.8 L 98.3 67.5 L 99.2 67.2 L 100.1 66.9 L 101.0 66.6 L 101.9 66.3 L 102.8 66.0 L 103.7 65.7 L 104.6 65.3 L 105.5 65.0 L 106.4 64.7 L 107.3 64.3 L 108.2 64.0 L 109.2 63.6 L 110.1 63.3 L 111.0 62.9 L 111.9 62.6 L 112.8 62.3 L 113.7 61.9 L 114.6 61.6 L 115.5 61.3 L 116.4 61.0 L 117.3 60.6 L 118.2 60.3 L 119.1 60.0 L 120.0 59.7 L 120.9 59.5 L 121.8 59.2 L 122.7 58.9 L 123.6 58.7 L 124.5 58.5 L 125.4 58.2 L 126.3 58.0 L 127.2 57.8 L 128.1 57.7 L 129.0 57.5 L 130.0 57.4 L 130.9 57.2 L 131.8 57.1 L 132.7 57.0 L 133.6 57.0 L 134.5 56.9 L 135.4 56.9 L 136.3 56.9 L 137.2 56.9 L 138.1 57.0 L 139.0 57.1 L 139.9 57.2 L 140.8 57.3 L 141.7 57.4 L 142.6 57.6 L 143.5 57.8 L 144.4 58.1 L 145.3 58.4 L 146.2 58.7 L 147.1 59.0 L 148.0 59.4 L 148.9 59.8 L 149.8 60.2 L 150.8 60.7 L 151.7 61.2 L 152.6 61.8 L 153.5 62.4 L 154.4 63.0 L 155.3 63.7 L 156.2 64.4 L 157.1 65.1 L 158.0 65.9 L 158.9 66.7 L 159.8 67.6 L 160.7 68.5 L 161.6 69.5 L 162.5 70.5 L 163.4 71.6 L 164.3 72.7 L 165.2 73.9\" class=\"svg-curve\" fill=\"none\"/></svg>",
      "<svg viewBox=\"0 0 195 140\" class=\"math-svg\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\"><line x1=\"14\" y1=\"74.9\" x2=\"183\" y2=\"74.9\" class=\"svg-axis\"/><polygon points=\"185,74.9 179,71.9 179,77.9\" class=\"svg-axis-arrow\"/><text x=\"185\" y=\"86.9\" class=\"svg-axis-label\">x</text><line x1=\"53.3\" y1=\"128\" x2=\"53.3\" y2=\"10\" class=\"svg-axis\"/><polygon points=\"53.3,8 50.3,14 56.3,14\" class=\"svg-axis-arrow\"/><text x=\"60.3\" y=\"15\" class=\"svg-axis-label\">y</text><text x=\"43.3\" y=\"86.9\" class=\"svg-tick-label\">O</text><line x1=\"82.8\" y1=\"71.9\" x2=\"82.8\" y2=\"77.9\" class=\"svg-axis\"/><text x=\"82.8\" y=\"87.9\" text-anchor=\"middle\" class=\"svg-tick-label\">a</text><line x1=\"135.8\" y1=\"71.9\" x2=\"135.8\" y2=\"77.9\" class=\"svg-axis\"/><text x=\"135.8\" y=\"87.9\" text-anchor=\"middle\" class=\"svg-tick-label\">b</text><path d=\"M 50.4 137.8 L 51.3 135.2 L 52.2 132.6 L 53.1 130.0 L 54.0 127.5 L 54.9 125.0 L 55.8 122.6 L 56.7 120.2 L 57.6 117.9 L 58.5 115.6 L 59.4 113.3 L 60.3 111.1 L 61.2 108.9 L 62.1 106.7 L 63.0 104.6 L 63.9 102.6 L 64.8 100.5 L 65.7 98.6 L 66.6 96.6 L 67.6 94.7 L 68.5 92.9 L 69.4 91.0 L 70.3 89.3 L 71.2 87.5 L 72.1 85.8 L 73.0 84.2 L 73.9 82.6 L 74.8 81.0 L 75.7 79.5 L 76.6 78.0 L 77.5 76.5 L 78.4 75.1 L 79.3 73.7 L 80.2 72.4 L 81.1 71.1 L 82.0 69.9 L 82.9 68.6 L 83.8 67.5 L 84.7 66.4 L 85.6 65.3 L 86.5 64.2 L 87.4 63.2 L 88.4 62.3 L 89.3 61.3 L 90.2 60.5 L 91.1 59.6 L 92.0 58.8 L 92.9 58.1 L 93.8 57.3 L 94.7 56.7 L 95.6 56.0 L 96.5 55.4 L 97.4 54.9 L 98.3 54.3 L 99.2 53.9 L 100.1 53.4 L 101.0 53.0 L 101.9 52.7 L 102.8 52.4 L 103.7 52.1 L 104.6 51.9 L 105.5 51.7 L 106.4 51.5 L 107.3 51.4 L 108.2 51.4 L 109.2 51.3 L 110.1 51.4 L 111.0 51.4 L 111.9 51.5 L 112.8 51.6 L 113.7 51.8 L 114.6 52.0 L 115.5 52.3 L 116.4 52.6 L 117.3 52.9 L 118.2 53.3 L 119.1 53.7 L 120.0 54.2 L 120.9 54.7 L 121.8 55.3 L 122.7 55.8 L 123.6 56.5 L 124.5 57.1 L 125.4 57.8 L 126.3 58.6 L 127.2 59.4 L 128.1 60.2 L 129.0 61.1 L 130.0 62.0 L 130.9 62.9 L 131.8 63.9 L 132.7 65.0 L 133.6 66.0 L 134.5 67.2 L 135.4 68.3 L 136.3 69.5 L 137.2 70.8 L 138.1 72.0 L 139.0 73.3 L 139.9 74.7 L 140.8 76.1 L 141.7 77.5 L 142.6 79.0 L 143.5 80.6 L 144.4 82.1 L 145.3 83.7 L 146.2 85.4 L 147.1 87.1 L 148.0 88.8 L 148.9 90.5 L 149.8 92.4 L 150.8 94.2 L 151.7 96.1 L 152.6 98.0 L 153.5 100.0 L 154.4 102.0 L 155.3 104.1 L 156.2 106.1 L 157.1 108.3 L 158.0 110.5 L 158.9 112.7 L 159.8 114.9 L 160.7 117.2 L 161.6 119.6 L 162.5 121.9 L 163.4 124.4 L 164.3 126.8 L 165.2 129.3\" class=\"svg-curve\" fill=\"none\"/></svg>",
      "<svg viewBox=\"0 0 195 140\" class=\"math-svg\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\"><line x1=\"14\" y1=\"74.9\" x2=\"183\" y2=\"74.9\" class=\"svg-axis\"/><polygon points=\"185,74.9 179,71.9 179,77.9\" class=\"svg-axis-arrow\"/><text x=\"185\" y=\"86.9\" class=\"svg-axis-label\">x</text><line x1=\"53.3\" y1=\"128\" x2=\"53.3\" y2=\"10\" class=\"svg-axis\"/><polygon points=\"53.3,8 50.3,14 56.3,14\" class=\"svg-axis-arrow\"/><text x=\"60.3\" y=\"15\" class=\"svg-axis-label\">y</text><text x=\"43.3\" y=\"86.9\" class=\"svg-tick-label\">O</text><line x1=\"82.8\" y1=\"71.9\" x2=\"82.8\" y2=\"77.9\" class=\"svg-axis\"/><text x=\"82.8\" y=\"87.9\" text-anchor=\"middle\" class=\"svg-tick-label\">a</text><line x1=\"135.8\" y1=\"71.9\" x2=\"135.8\" y2=\"77.9\" class=\"svg-axis\"/><text x=\"135.8\" y=\"87.9\" text-anchor=\"middle\" class=\"svg-tick-label\">b</text><path d=\"M 55.8 137.3 L 56.7 134.3 L 57.6 131.4 L 58.5 128.6 L 59.4 125.9 L 60.3 123.3 L 61.2 120.8 L 62.1 118.4 L 63.0 116.0 L 63.9 113.8 L 64.8 111.6 L 65.7 109.5 L 66.6 107.6 L 67.6 105.6 L 68.5 103.8 L 69.4 102.0 L 70.3 100.3 L 71.2 98.7 L 72.1 97.2 L 73.0 95.7 L 73.9 94.3 L 74.8 93.0 L 75.7 91.7 L 76.6 90.5 L 77.5 89.4 L 78.4 88.3 L 79.3 87.3 L 80.2 86.3 L 81.1 85.4 L 82.0 84.5 L 82.9 83.7 L 83.8 82.9 L 84.7 82.2 L 85.6 81.6 L 86.5 80.9 L 87.4 80.4 L 88.4 79.8 L 89.3 79.3 L 90.2 78.9 L 91.1 78.4 L 92.0 78.1 L 92.9 77.7 L 93.8 77.4 L 94.7 77.1 L 95.6 76.8 L 96.5 76.6 L 97.4 76.3 L 98.3 76.2 L 99.2 76.0 L 100.1 75.8 L 101.0 75.7 L 101.9 75.6 L 102.8 75.4 L 103.7 75.3 L 104.6 75.3 L 105.5 75.2 L 106.4 75.1 L 107.3 75.0 L 108.2 75.0 L 109.2 74.9 L 110.1 74.9 L 111.0 74.8 L 111.9 74.7 L 112.8 74.7 L 113.7 74.6 L 114.6 74.5 L 115.5 74.4 L 116.4 74.3 L 117.3 74.2 L 118.2 74.0 L 119.1 73.9 L 120.0 73.7 L 120.9 73.5 L 121.8 73.3 L 122.7 73.1 L 123.6 72.8 L 124.5 72.5 L 125.4 72.2 L 126.3 71.9 L 127.2 71.5 L 128.1 71.1 L 129.0 70.6 L 130.0 70.1 L 130.9 69.6 L 131.8 69.0 L 132.7 68.4 L 133.6 67.8 L 134.5 67.1 L 135.4 66.3 L 136.3 65.5 L 137.2 64.7 L 138.1 63.8 L 139.0 62.8 L 139.9 61.8 L 140.8 60.8 L 141.7 59.6 L 142.6 58.4 L 143.5 57.2 L 144.4 55.9 L 145.3 54.5 L 146.2 53.0 L 147.1 51.5 L 148.0 49.9 L 148.9 48.3 L 149.8 46.5 L 150.8 44.7 L 151.7 42.8 L 152.6 40.8 L 153.5 38.8 L 154.4 36.6 L 155.3 34.4 L 156.2 32.1 L 157.1 29.7 L 158.0 27.2 L 158.9 24.6 L 159.8 22.0 L 160.7 19.2 L 161.6 16.3 L 162.5 13.3 L 163.4 10.3 L 164.3 7.1 L 165.2 3.8\" class=\"svg-curve\" fill=\"none\"/></svg>"
    ],
    "correctIndex": 0,
    "explanation": "$f'(x) > 0$ para $x < a$ e $x > b$, e $f'(x) < 0$ para $a < x < b$. Logo $f$ cresce até $x=a$ (máximo relativo), decresce em $[a, b]$ e volta a crescer para $x \\ge b$ (mínimo relativo em $x=b$)."
  },
  {
    "id": 9,
    "topic": "Derivada (11.º ano)",
    "source": "Ficha 1 · Ex. 9.1 (TI 11.º 2010)",
    "question": "Considere a função $f$, de domínio $\\mathbb{R}\\setminus\\{0\\}$, definida por $f(x) = 3 + \\dfrac{6}{x}$. Qual é a equação reduzida da reta tangente ao gráfico de $f$ no ponto de abcissa $2$?",
    "options": [
      "$y = -\\dfrac{3}{2}x + 9$",
      "$y = \\dfrac{3}{2}x + 3$",
      "$y = -\\dfrac{3}{2}x + 3$",
      "$y = -3x + 12$"
    ],
    "correctIndex": 0,
    "explanation": "$f'(x) = -\\dfrac{6}{x^2}$, pelo que $f'(2) = -\\dfrac{6}{4} = -\\dfrac{3}{2}$. Como $f(2) = 3 + 3 = 6$, a reta tangente é $y - 6 = -\\dfrac{3}{2}(x - 2) \\Leftrightarrow y = -\\dfrac{3}{2}x + 9$."
  },
  {
    "id": 10,
    "topic": "Derivada (11.º ano)",
    "source": "Ficha 1 · Ex. 9.2 (TI 11.º 2010)",
    "question": "Seja $g(x) = \\dfrac{1}{3}x^3 - 3x^2 + 8x - 3$. Os pontos $A$ e $B$ do gráfico de $g$ correspondem ao máximo relativo e ao mínimo relativo de $g$, respetivamente. Os pontos $D$ e $C$ pertencem ao eixo $Ox$ com as abcissas de $A$ e $B$. Qual é a área do triângulo $[OAC]$?",
    "svg": "<svg viewBox=\"0 0 240 180\" class=\"math-svg\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\"><polygon points=\"42.7,141.2 104.5,57.7 166.4,141.2\" fill=\"var(--svg-shade)\" stroke=\"none\"/><line x1=\"14\" y1=\"141.2\" x2=\"228\" y2=\"141.2\" class=\"svg-axis\"/><polygon points=\"230,141.2 224,138.2 224,144.2\" class=\"svg-axis-arrow\"/><text x=\"230\" y=\"153.2\" class=\"svg-axis-label\">x</text><line x1=\"42.7\" y1=\"168\" x2=\"42.7\" y2=\"10\" class=\"svg-axis\"/><polygon points=\"42.7,8 39.7,14 45.7,14\" class=\"svg-axis-arrow\"/><text x=\"49.7\" y=\"15\" class=\"svg-axis-label\">y</text><text x=\"32.7\" y=\"153.2\" class=\"svg-tick-label\">O</text><line x1=\"104.5\" y1=\"138.2\" x2=\"104.5\" y2=\"144.2\" class=\"svg-axis\"/><text x=\"104.5\" y=\"154.2\" text-anchor=\"middle\" class=\"svg-tick-label\">D</text><line x1=\"166.4\" y1=\"138.2\" x2=\"166.4\" y2=\"144.2\" class=\"svg-axis\"/><text x=\"166.4\" y=\"154.2\" text-anchor=\"middle\" class=\"svg-tick-label\">C</text><line x1=\"104.5\" y1=\"141.2\" x2=\"104.5\" y2=\"57.7\" class=\"svg-dashed\"/><line x1=\"166.4\" y1=\"141.2\" x2=\"166.4\" y2=\"88.1\" class=\"svg-dashed\"/><line x1=\"42.7\" y1=\"141.2\" x2=\"104.5\" y2=\"57.7\" class=\"svg-line-sec\"/><line x1=\"104.5\" y1=\"57.7\" x2=\"166.4\" y2=\"141.2\" class=\"svg-line-sec\"/><path d=\"M 55.1 147.1 L 56.2 142.6 L 57.3 138.2 L 58.3 134.0 L 59.4 129.9 L 60.5 125.9 L 61.6 122.1 L 62.7 118.4 L 63.7 114.9 L 64.8 111.4 L 65.9 108.1 L 67.0 105.0 L 68.1 101.9 L 69.2 99.0 L 70.2 96.2 L 71.3 93.5 L 72.4 90.9 L 73.5 88.4 L 74.6 86.1 L 75.6 83.9 L 76.7 81.7 L 77.8 79.7 L 78.9 77.8 L 80.0 75.9 L 81.1 74.2 L 82.1 72.6 L 83.2 71.1 L 84.3 69.6 L 85.4 68.3 L 86.5 67.1 L 87.5 65.9 L 88.6 64.8 L 89.7 63.8 L 90.8 62.9 L 91.9 62.1 L 93.0 61.3 L 94.0 60.7 L 95.1 60.1 L 96.2 59.6 L 97.3 59.1 L 98.4 58.7 L 99.4 58.4 L 100.5 58.1 L 101.6 58.0 L 102.7 57.8 L 103.8 57.8 L 104.9 57.7 L 105.9 57.8 L 107.0 57.9 L 108.1 58.0 L 109.2 58.2 L 110.3 58.5 L 111.3 58.8 L 112.4 59.1 L 113.5 59.5 L 114.6 59.9 L 115.7 60.3 L 116.8 60.8 L 117.8 61.4 L 118.9 61.9 L 120.0 62.5 L 121.1 63.1 L 122.2 63.7 L 123.2 64.4 L 124.3 65.1 L 125.4 65.8 L 126.5 66.5 L 127.6 67.2 L 128.7 68.0 L 129.7 68.8 L 130.8 69.5 L 131.9 70.3 L 133.0 71.1 L 134.1 71.9 L 135.1 72.7 L 136.2 73.5 L 137.3 74.3 L 138.4 75.1 L 139.5 75.9 L 140.6 76.6 L 141.6 77.4 L 142.7 78.2 L 143.8 78.9 L 144.9 79.7 L 146.0 80.4 L 147.0 81.1 L 148.1 81.7 L 149.2 82.4 L 150.3 83.0 L 151.4 83.6 L 152.5 84.2 L 153.5 84.7 L 154.6 85.2 L 155.7 85.7 L 156.8 86.1 L 157.9 86.5 L 158.9 86.9 L 160.0 87.2 L 161.1 87.5 L 162.2 87.7 L 163.3 87.9 L 164.4 88.0 L 165.4 88.1 L 166.5 88.1 L 167.6 88.1 L 168.7 88.0 L 169.8 87.8 L 170.8 87.6 L 171.9 87.3 L 173.0 87.0 L 174.1 86.6 L 175.2 86.1 L 176.3 85.5 L 177.3 84.9 L 178.4 84.2 L 179.5 83.4 L 180.6 82.5 L 181.7 81.6 L 182.7 80.6 L 183.8 79.5 L 184.9 78.3 L 186.0 77.0 L 187.1 75.6 L 188.2 74.1 L 189.2 72.6 L 190.3 70.9 L 191.4 69.1 L 192.5 67.3 L 193.6 65.3 L 194.6 63.2 L 195.7 61.0 L 196.8 58.8 L 197.9 56.4 L 199.0 53.8 L 200.1 51.2 L 201.1 48.5 L 202.2 45.6 L 203.3 42.6 L 204.4 39.5 L 205.5 36.3 L 206.5 32.9\" class=\"svg-curve\" fill=\"none\"/><circle cx=\"104.5\" cy=\"57.7\" r=\"3.4\" class=\"svg-point\"/><circle cx=\"166.4\" cy=\"88.1\" r=\"3.4\" class=\"svg-point\"/><circle cx=\"104.5\" cy=\"141.2\" r=\"3.4\" class=\"svg-point\"/><circle cx=\"166.4\" cy=\"141.2\" r=\"3.4\" class=\"svg-point\"/><text x=\"101.5\" y=\"47.9\" class=\"svg-label\">A</text><text x=\"163.3\" y=\"79.8\" class=\"svg-label\">B</text><text x=\"194.2\" y=\"36.5\" class=\"svg-func-label\">g</text></svg>",
    "options": [
      "$\\dfrac{22}{3}$",
      "$\\dfrac{11}{3}$",
      "$\\dfrac{44}{3}$",
      "$\\dfrac{14}{3}$"
    ],
    "correctIndex": 0,
    "explanation": "$g'(x) = x^2 - 6x + 8 = (x-2)(x-4)$. O máximo relativo ocorre em $x_A = 2$, com $y_A = g(2) = \\dfrac{8}{3} - 12 + 16 - 3 = \\dfrac{11}{3}$. O mínimo relativo ocorre em $x_B = 4 = x_C$. Logo $\\text{Área}_{[OAC]} = \\dfrac{4 \\times \\frac{11}{3}}{2} = \\dfrac{22}{3}$."
  },
  {
    "id": 11,
    "topic": "Derivada (11.º ano)",
    "source": "Ficha 1 · Ex. 10 (Exame 2009)",
    "question": "Na figura está representada parte do gráfico da derivada $f'$ de uma função $f$ de domínio $\\mathbb{R}$, em que o eixo $Ox$ é assíntota do gráfico de $f'$. Seja $g(x) = f(x) + x$. Qual das figuras seguintes pode representar parte do gráfico de $g'$?",
    "svg": "<svg viewBox=\"0 0 240 180\" class=\"math-svg\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\"><line x1=\"14\" y1=\"138.3\" x2=\"228\" y2=\"138.3\" class=\"svg-axis\"/><polygon points=\"230,138.3 224,135.3 224,141.3\" class=\"svg-axis-arrow\"/><text x=\"230\" y=\"150.3\" class=\"svg-axis-label\">x</text><line x1=\"99.0\" y1=\"168\" x2=\"99.0\" y2=\"10\" class=\"svg-axis\"/><polygon points=\"99.0,8 96.0,14 102.0,14\" class=\"svg-axis-arrow\"/><text x=\"106.0\" y=\"15\" class=\"svg-axis-label\">y</text><text x=\"89.0\" y=\"150.3\" class=\"svg-tick-label\">O</text><line x1=\"96.0\" y1=\"106.1\" x2=\"102.0\" y2=\"106.1\" class=\"svg-axis\"/><text x=\"92.0\" y=\"109.6\" text-anchor=\"end\" class=\"svg-tick-label\">1</text><path d=\"M 29.0 -7.6 L 30.4 -3.5 L 31.7 0.5 L 33.0 4.4 L 34.3 8.1 L 35.6 11.8 L 36.9 15.3 L 38.3 18.8 L 39.6 22.1 L 40.9 25.4 L 42.2 28.6 L 43.5 31.7 L 44.9 34.6 L 46.2 37.6 L 47.5 40.4 L 48.8 43.1 L 50.1 45.8 L 51.4 48.4 L 52.8 50.9 L 54.1 53.4 L 55.4 55.8 L 56.7 58.1 L 58.0 60.3 L 59.4 62.5 L 60.7 64.7 L 62.0 66.7 L 63.3 68.7 L 64.6 70.7 L 65.9 72.6 L 67.3 74.4 L 68.6 76.2 L 69.9 78.0 L 71.2 79.7 L 72.5 81.3 L 73.9 82.9 L 75.2 84.5 L 76.5 86.0 L 77.8 87.4 L 79.1 88.9 L 80.4 90.3 L 81.8 91.6 L 83.1 92.9 L 84.4 94.2 L 85.7 95.4 L 87.0 96.6 L 88.4 97.8 L 89.7 98.9 L 91.0 100.0 L 92.3 101.1 L 93.6 102.2 L 95.0 103.2 L 96.3 104.2 L 97.6 105.1 L 98.9 106.1 L 100.2 107.0 L 101.5 107.8 L 102.9 108.7 L 104.2 109.5 L 105.5 110.3 L 106.8 111.1 L 108.1 111.9 L 109.5 112.6 L 110.8 113.3 L 112.1 114.0 L 113.4 114.7 L 114.7 115.4 L 116.0 116.0 L 117.4 116.7 L 118.7 117.3 L 120.0 117.8 L 121.3 118.4 L 122.6 119.0 L 124.0 119.5 L 125.3 120.0 L 126.6 120.6 L 127.9 121.1 L 129.2 121.5 L 130.5 122.0 L 131.9 122.5 L 133.2 122.9 L 134.5 123.3 L 135.8 123.8 L 137.1 124.2 L 138.5 124.6 L 139.8 124.9 L 141.1 125.3 L 142.4 125.7 L 143.7 126.0 L 145.0 126.4 L 146.4 126.7 L 147.7 127.0 L 149.0 127.4 L 150.3 127.7 L 151.6 128.0 L 153.0 128.3 L 154.3 128.5 L 155.6 128.8 L 156.9 129.1 L 158.2 129.3 L 159.6 129.6 L 160.9 129.8 L 162.2 130.1 L 163.5 130.3 L 164.8 130.5 L 166.1 130.7 L 167.5 130.9 L 168.8 131.1 L 170.1 131.3 L 171.4 131.5 L 172.7 131.7 L 174.1 131.9 L 175.4 132.1 L 176.7 132.3 L 178.0 132.4 L 179.3 132.6 L 180.6 132.8 L 182.0 132.9 L 183.3 133.1 L 184.6 133.2 L 185.9 133.4 L 187.2 133.5 L 188.6 133.6 L 189.9 133.8 L 191.2 133.9 L 192.5 134.0 L 193.8 134.1 L 195.1 134.2 L 196.5 134.4 L 197.8 134.5 L 199.1 134.6 L 200.4 134.7 L 201.7 134.8 L 203.1 134.9 L 204.4 135.0 L 205.7 135.1 L 207.0 135.1 L 208.3 135.2 L 209.6 135.3 L 211.0 135.4 L 212.3 135.5\" class=\"svg-curve\" fill=\"none\"/><text x=\"40.7\" y=\"48.2\" class=\"svg-func-label\">f'</text></svg>",
    "options": [
      "<svg viewBox=\"0 0 195 135\" class=\"math-svg\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\"><line x1=\"14\" y1=\"101.1\" x2=\"183\" y2=\"101.1\" class=\"svg-axis\"/><polygon points=\"185,101.1 179,98.1 179,104.1\" class=\"svg-axis-arrow\"/><text x=\"185\" y=\"113.1\" class=\"svg-axis-label\">x</text><line x1=\"81.1\" y1=\"123\" x2=\"81.1\" y2=\"10\" class=\"svg-axis\"/><polygon points=\"81.1,8 78.1,14 84.1,14\" class=\"svg-axis-arrow\"/><text x=\"88.1\" y=\"15\" class=\"svg-axis-label\">y</text><text x=\"71.1\" y=\"113.1\" class=\"svg-tick-label\">O</text><line x1=\"78.1\" y1=\"78.7\" x2=\"84.1\" y2=\"78.7\" class=\"svg-axis\"/><text x=\"74.1\" y=\"82.2\" text-anchor=\"end\" class=\"svg-tick-label\">1</text><path d=\"M 26.6 -0.4 L 27.6 2.4 L 28.7 5.2 L 29.7 7.9 L 30.7 10.5 L 31.7 13.1 L 32.8 15.5 L 33.8 17.9 L 34.8 20.3 L 35.8 22.5 L 36.9 24.7 L 37.9 26.9 L 38.9 29.0 L 40.0 31.0 L 41.0 33.0 L 42.0 34.9 L 43.0 36.7 L 44.1 38.6 L 45.1 40.3 L 46.1 42.0 L 47.1 43.7 L 48.2 45.3 L 49.2 46.9 L 50.2 48.4 L 51.3 49.9 L 52.3 51.3 L 53.3 52.7 L 54.3 54.1 L 55.4 55.4 L 56.4 56.7 L 57.4 57.9 L 58.5 59.1 L 59.5 60.3 L 60.5 61.5 L 61.5 62.6 L 62.6 63.6 L 63.6 64.7 L 64.6 65.7 L 65.6 66.7 L 66.7 67.7 L 67.7 68.6 L 68.7 69.5 L 69.8 70.4 L 70.8 71.3 L 71.8 72.1 L 72.8 72.9 L 73.9 73.7 L 74.9 74.5 L 75.9 75.2 L 76.9 76.0 L 78.0 76.7 L 79.0 77.4 L 80.0 78.0 L 81.1 78.7 L 82.1 79.3 L 83.1 79.9 L 84.1 80.5 L 85.2 81.1 L 86.2 81.7 L 87.2 82.2 L 88.3 82.7 L 89.3 83.2 L 90.3 83.7 L 91.3 84.2 L 92.4 84.7 L 93.4 85.2 L 94.4 85.6 L 95.4 86.0 L 96.5 86.5 L 97.5 86.9 L 98.5 87.3 L 99.6 87.7 L 100.6 88.0 L 101.6 88.4 L 102.6 88.8 L 103.7 89.1 L 104.7 89.5 L 105.7 89.8 L 106.7 90.1 L 107.8 90.4 L 108.8 90.7 L 109.8 91.0 L 110.9 91.3 L 111.9 91.6 L 112.9 91.8 L 113.9 92.1 L 115.0 92.3 L 116.0 92.6 L 117.0 92.8 L 118.1 93.1 L 119.1 93.3 L 120.1 93.5 L 121.1 93.7 L 122.2 93.9 L 123.2 94.1 L 124.2 94.3 L 125.2 94.5 L 126.3 94.7 L 127.3 94.9 L 128.3 95.0 L 129.4 95.2 L 130.4 95.4 L 131.4 95.5 L 132.4 95.7 L 133.5 95.8 L 134.5 96.0 L 135.5 96.1 L 136.5 96.3 L 137.6 96.4 L 138.6 96.5 L 139.6 96.7 L 140.7 96.8 L 141.7 96.9 L 142.7 97.0 L 143.7 97.1 L 144.8 97.3 L 145.8 97.4 L 146.8 97.5 L 147.9 97.6 L 148.9 97.7 L 149.9 97.8 L 150.9 97.9 L 152.0 98.0 L 153.0 98.0 L 154.0 98.1 L 155.0 98.2 L 156.1 98.3 L 157.1 98.4 L 158.1 98.4 L 159.2 98.5 L 160.2 98.6 L 161.2 98.7 L 162.2 98.7 L 163.3 98.8 L 164.3 98.9 L 165.3 98.9 L 166.3 99.0 L 167.4 99.0 L 168.4 99.1 L 169.4 99.2\" class=\"svg-curve\" fill=\"none\"/></svg>",
      "<svg viewBox=\"0 0 195 135\" class=\"math-svg\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\"><line x1=\"14\" y1=\"101.1\" x2=\"183\" y2=\"101.1\" class=\"svg-axis\"/><polygon points=\"185,101.1 179,98.1 179,104.1\" class=\"svg-axis-arrow\"/><text x=\"185\" y=\"113.1\" class=\"svg-axis-label\">x</text><line x1=\"81.1\" y1=\"123\" x2=\"81.1\" y2=\"10\" class=\"svg-axis\"/><polygon points=\"81.1,8 78.1,14 84.1,14\" class=\"svg-axis-arrow\"/><text x=\"88.1\" y=\"15\" class=\"svg-axis-label\">y</text><text x=\"71.1\" y=\"113.1\" class=\"svg-tick-label\">O</text><path d=\"M 25.6 57.3 L 26.6 58.5 L 27.6 59.7 L 28.7 60.9 L 29.7 62.0 L 30.7 63.1 L 31.7 64.2 L 32.8 65.2 L 33.8 66.3 L 34.8 67.2 L 35.8 68.2 L 36.9 69.1 L 37.9 70.0 L 38.9 70.9 L 40.0 71.7 L 41.0 72.5 L 42.0 73.3 L 43.0 74.1 L 44.1 74.8 L 45.1 75.5 L 46.1 76.1 L 47.1 76.8 L 48.2 77.4 L 49.2 78.0 L 50.2 78.5 L 51.3 79.0 L 52.3 79.5 L 53.3 79.9 L 54.3 80.4 L 55.4 80.8 L 56.4 81.1 L 57.4 81.5 L 58.5 81.8 L 59.5 82.0 L 60.5 82.3 L 61.5 82.5 L 62.6 82.7 L 63.6 82.8 L 64.6 83.0 L 65.6 83.1 L 66.7 83.1 L 67.7 83.2 L 68.7 83.2 L 69.8 83.2 L 70.8 83.1 L 71.8 83.0 L 72.8 82.9 L 73.9 82.8 L 74.9 82.6 L 75.9 82.4 L 76.9 82.2 L 78.0 81.9 L 79.0 81.6 L 80.0 81.3 L 81.1 80.9 L 82.1 80.6 L 83.1 80.2 L 84.1 79.7 L 85.2 79.3 L 86.2 78.8 L 87.2 78.2 L 88.3 77.7 L 89.3 77.1 L 90.3 76.5 L 91.3 75.8 L 92.4 75.2 L 93.4 74.4 L 94.4 73.7 L 95.4 72.9 L 96.5 72.2 L 97.5 71.3 L 98.5 70.5 L 99.6 69.6 L 100.6 68.7 L 101.6 67.7 L 102.6 66.8 L 103.7 65.8 L 104.7 64.7 L 105.7 63.7 L 106.7 62.6 L 107.8 61.5 L 108.8 60.3 L 109.8 59.1 L 110.9 57.9 L 111.9 56.7 L 112.9 55.4 L 113.9 54.1 L 115.0 52.8 L 116.0 51.4 L 117.0 50.0 L 118.1 48.6 L 119.1 47.2 L 120.1 45.7 L 121.1 44.2 L 122.2 42.6 L 123.2 41.1 L 124.2 39.5 L 125.2 37.9 L 126.3 36.2 L 127.3 34.5 L 128.3 32.8 L 129.4 31.1 L 130.4 29.3 L 131.4 27.5 L 132.4 25.6 L 133.5 23.8 L 134.5 21.9 L 135.5 20.0 L 136.5 18.0 L 137.6 16.0 L 138.6 14.0 L 139.6 12.0 L 140.7 9.9 L 141.7 7.8 L 142.7 5.7 L 143.7 3.5 L 144.8 1.3 L 145.8 -0.9\" class=\"svg-curve\" fill=\"none\"/></svg>",
      "<svg viewBox=\"0 0 195 135\" class=\"math-svg\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\"><line x1=\"14\" y1=\"101.1\" x2=\"183\" y2=\"101.1\" class=\"svg-axis\"/><polygon points=\"185,101.1 179,98.1 179,104.1\" class=\"svg-axis-arrow\"/><text x=\"185\" y=\"113.1\" class=\"svg-axis-label\">x</text><line x1=\"81.1\" y1=\"123\" x2=\"81.1\" y2=\"10\" class=\"svg-axis\"/><polygon points=\"81.1,8 78.1,14 84.1,14\" class=\"svg-axis-arrow\"/><text x=\"88.1\" y=\"15\" class=\"svg-axis-label\">y</text><text x=\"71.1\" y=\"113.1\" class=\"svg-tick-label\">O</text><path d=\"M 25.6 19.5 L 26.6 21.7 L 27.6 23.7 L 28.7 25.8 L 29.7 27.8 L 30.7 29.8 L 31.7 31.7 L 32.8 33.7 L 33.8 35.5 L 34.8 37.4 L 35.8 39.2 L 36.9 41.0 L 37.9 42.7 L 38.9 44.4 L 40.0 46.1 L 41.0 47.8 L 42.0 49.4 L 43.0 51.0 L 44.1 52.5 L 45.1 54.0 L 46.1 55.5 L 47.1 57.0 L 48.2 58.4 L 49.2 59.8 L 50.2 61.1 L 51.3 62.4 L 52.3 63.7 L 53.3 65.0 L 54.3 66.2 L 55.4 67.4 L 56.4 68.5 L 57.4 69.6 L 58.5 70.7 L 59.5 71.7 L 60.5 72.8 L 61.5 73.7 L 62.6 74.7 L 63.6 75.6 L 64.6 76.5 L 65.6 77.3 L 66.7 78.1 L 67.7 78.9 L 68.7 79.7 L 69.8 80.4 L 70.8 81.1 L 71.8 81.7 L 72.8 82.3 L 73.9 82.9 L 74.9 83.5 L 75.9 84.0 L 76.9 84.4 L 78.0 84.9 L 79.0 85.3 L 80.0 85.7 L 81.1 86.0 L 82.1 86.3 L 83.1 86.6 L 84.1 86.9 L 85.2 87.1 L 86.2 87.3 L 87.2 87.4 L 88.3 87.5 L 89.3 87.6 L 90.3 87.6 L 91.3 87.7 L 92.4 87.6 L 93.4 87.6 L 94.4 87.5 L 95.4 87.4 L 96.5 87.2 L 97.5 87.0 L 98.5 86.8 L 99.6 86.5 L 100.6 86.3 L 101.6 85.9 L 102.6 85.6 L 103.7 85.2 L 104.7 84.8 L 105.7 84.3 L 106.7 83.8 L 107.8 83.3 L 108.8 82.7 L 109.8 82.2 L 110.9 81.5 L 111.9 80.9 L 112.9 80.2 L 113.9 79.5 L 115.0 78.7 L 116.0 77.9 L 117.0 77.1 L 118.1 76.2 L 119.1 75.3 L 120.1 74.4 L 121.1 73.5 L 122.2 72.5 L 123.2 71.5 L 124.2 70.4 L 125.2 69.3 L 126.3 68.2 L 127.3 67.0 L 128.3 65.8 L 129.4 64.6 L 130.4 63.4 L 131.4 62.1 L 132.4 60.7 L 133.5 59.4 L 134.5 58.0 L 135.5 56.6 L 136.5 55.1 L 137.6 53.6 L 138.6 52.1 L 139.6 50.5 L 140.7 48.9 L 141.7 47.3 L 142.7 45.7 L 143.7 44.0 L 144.8 42.2 L 145.8 40.5 L 146.8 38.7 L 147.9 36.9 L 148.9 35.0 L 149.9 33.1 L 150.9 31.2 L 152.0 29.2 L 153.0 27.2 L 154.0 25.2 L 155.0 23.2 L 156.1 21.1 L 157.1 18.9 L 158.1 16.8 L 159.2 14.6 L 160.2 12.4 L 161.2 10.1 L 162.2 7.8 L 163.3 5.5 L 164.3 3.1 L 165.3 0.7 L 166.3 -1.7\" class=\"svg-curve\" fill=\"none\"/></svg>",
      "<svg viewBox=\"0 0 195 135\" class=\"math-svg\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\"><line x1=\"14\" y1=\"101.1\" x2=\"183\" y2=\"101.1\" class=\"svg-axis\"/><polygon points=\"185,101.1 179,98.1 179,104.1\" class=\"svg-axis-arrow\"/><text x=\"185\" y=\"113.1\" class=\"svg-axis-label\">x</text><line x1=\"81.1\" y1=\"123\" x2=\"81.1\" y2=\"10\" class=\"svg-axis\"/><polygon points=\"81.1,8 78.1,14 84.1,14\" class=\"svg-axis-arrow\"/><text x=\"88.1\" y=\"15\" class=\"svg-axis-label\">y</text><text x=\"71.1\" y=\"113.1\" class=\"svg-tick-label\">O</text><line x1=\"78.1\" y1=\"78.7\" x2=\"84.1\" y2=\"78.7\" class=\"svg-axis\"/><text x=\"74.1\" y=\"82.2\" text-anchor=\"end\" class=\"svg-tick-label\">1</text><line x1=\"78.1\" y1=\"56.3\" x2=\"84.1\" y2=\"56.3\" class=\"svg-axis\"/><text x=\"74.1\" y=\"59.8\" text-anchor=\"end\" class=\"svg-tick-label\">2</text><line x1=\"18.0\" y1=\"78.7\" x2=\"177.0\" y2=\"78.7\" class=\"svg-dashed\"/><path d=\"M 35.8 0.2 L 36.9 2.4 L 37.9 4.5 L 38.9 6.6 L 40.0 8.6 L 41.0 10.6 L 42.0 12.5 L 43.0 14.4 L 44.1 16.2 L 45.1 17.9 L 46.1 19.6 L 47.1 21.3 L 48.2 22.9 L 49.2 24.5 L 50.2 26.0 L 51.3 27.5 L 52.3 28.9 L 53.3 30.3 L 54.3 31.7 L 55.4 33.0 L 56.4 34.3 L 57.4 35.5 L 58.5 36.7 L 59.5 37.9 L 60.5 39.1 L 61.5 40.2 L 62.6 41.3 L 63.6 42.3 L 64.6 43.3 L 65.6 44.3 L 66.7 45.3 L 67.7 46.2 L 68.7 47.1 L 69.8 48.0 L 70.8 48.9 L 71.8 49.7 L 72.8 50.5 L 73.9 51.3 L 74.9 52.1 L 75.9 52.8 L 76.9 53.6 L 78.0 54.3 L 79.0 55.0 L 80.0 55.6 L 81.1 56.3 L 82.1 56.9 L 83.1 57.5 L 84.1 58.1 L 85.2 58.7 L 86.2 59.3 L 87.2 59.8 L 88.3 60.3 L 89.3 60.9 L 90.3 61.4 L 91.3 61.8 L 92.4 62.3 L 93.4 62.8 L 94.4 63.2 L 95.4 63.7 L 96.5 64.1 L 97.5 64.5 L 98.5 64.9 L 99.6 65.3 L 100.6 65.7 L 101.6 66.0 L 102.6 66.4 L 103.7 66.7 L 104.7 67.1 L 105.7 67.4 L 106.7 67.7 L 107.8 68.0 L 108.8 68.3 L 109.8 68.6 L 110.9 68.9 L 111.9 69.2 L 112.9 69.4 L 113.9 69.7 L 115.0 69.9 L 116.0 70.2 L 117.0 70.4 L 118.1 70.7 L 119.1 70.9 L 120.1 71.1 L 121.1 71.3 L 122.2 71.5 L 123.2 71.7 L 124.2 71.9 L 125.2 72.1 L 126.3 72.3 L 127.3 72.5 L 128.3 72.7 L 129.4 72.8 L 130.4 73.0 L 131.4 73.1 L 132.4 73.3 L 133.5 73.5 L 134.5 73.6 L 135.5 73.7 L 136.5 73.9 L 137.6 74.0 L 138.6 74.2 L 139.6 74.3 L 140.7 74.4 L 141.7 74.5 L 142.7 74.6 L 143.7 74.8 L 144.8 74.9 L 145.8 75.0 L 146.8 75.1 L 147.9 75.2 L 148.9 75.3 L 149.9 75.4 L 150.9 75.5 L 152.0 75.6 L 153.0 75.6 L 154.0 75.7 L 155.0 75.8 L 156.1 75.9 L 157.1 76.0 L 158.1 76.1 L 159.2 76.1 L 160.2 76.2 L 161.2 76.3 L 162.2 76.3 L 163.3 76.4 L 164.3 76.5 L 165.3 76.5 L 166.3 76.6 L 167.4 76.7 L 168.4 76.7 L 169.4 76.8\" class=\"svg-curve\" fill=\"none\"/></svg>"
    ],
    "correctIndex": 3,
    "explanation": "$g'(x) = f'(x) + 1$, o que corresponde a uma translação vertical de $1$ unidade para cima do gráfico de $f'$: a ordenada na origem passa de $1$ para $2$ e a assíntota horizontal passa a ser $y = 1$."
  },
  {
    "id": 12,
    "topic": "Derivada (11.º ano)",
    "source": "Ficha 1 · Ex. 11 (TI 12.º 2009)",
    "question": "Seja $f(x) = x^2 + 1$ e seja $g$ a função cujo gráfico é a reta representada na figura. Seja $h = f + g$. O gráfico de $h'$ é uma reta de equação $y = mx + b$. Qual das afirmações seguintes é verdadeira?",
    "svg": "<svg viewBox=\"0 0 240 180\" class=\"math-svg\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\"><line x1=\"14\" y1=\"116.8\" x2=\"228\" y2=\"116.8\" class=\"svg-axis\"/><polygon points=\"230,116.8 224,113.8 224,119.8\" class=\"svg-axis-arrow\"/><text x=\"230\" y=\"128.8\" class=\"svg-axis-label\">x</text><line x1=\"112.2\" y1=\"168\" x2=\"112.2\" y2=\"10\" class=\"svg-axis\"/><polygon points=\"112.2,8 109.2,14 115.2,14\" class=\"svg-axis-arrow\"/><text x=\"119.2\" y=\"15\" class=\"svg-axis-label\">y</text><text x=\"102.2\" y=\"128.8\" class=\"svg-tick-label\">O</text><line x1=\"33.7\" y1=\"28.6\" x2=\"212.6\" y2=\"135.7\" class=\"svg-curve\"/><text x=\"52.5\" y=\"34.9\" class=\"svg-func-label\">g</text></svg>",
    "options": [
      "$m > 0$ e $b > 0$",
      "$m > 0$ e $b < 0$",
      "$m < 0$ e $b > 0$",
      "$m < 0$ e $b < 0$"
    ],
    "correctIndex": 1,
    "explanation": "A reta $g$ tem declive negativo ($g'(x) = k < 0$). Como $h'(x) = f'(x) + g'(x) = 2x + k$, o gráfico de $h'$ é uma reta com declive $m = 2 > 0$ e ordenada na origem $b = k < 0$."
  },
  {
    "id": 13,
    "topic": "Derivada (11.º ano)",
    "source": "Ficha 1 · Ex. 12 (TI 11.º 2009)",
    "question": "O gráfico de uma função $f$ é uma parábola com concavidade voltada para baixo cujo vértice é o ponto $(3, 2)$. Qual dos valores seguintes é negativo?",
    "options": [
      "$f'(1)$",
      "$f'(2)$",
      "$f'(3)$",
      "$f'(4)$"
    ],
    "correctIndex": 3,
    "explanation": "Sendo uma parábola voltada para baixo com vértice em $x=3$, a função $f$ é crescente para $x < 3$ ($f'(x) > 0$), tem $f'(3) = 0$ e é decrescente para $x > 3$ ($f'(x) < 0$). Logo $f'(4) < 0$."
  },
  {
    "id": 14,
    "topic": "Derivada (11.º ano)",
    "source": "Ficha 1 · Ex. 14 (Exame 2008)",
    "question": "A figura representa parte do gráfico de uma função $f$ de domínio $\\mathbb{R}$. Em qual das figuras seguintes pode estar parte da representação gráfica de $f'$, derivada de $f$?",
    "svg": "<svg viewBox=\"0 0 240 180\" class=\"math-svg\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\"><line x1=\"14\" y1=\"126.2\" x2=\"228\" y2=\"126.2\" class=\"svg-axis\"/><polygon points=\"230,126.2 224,123.2 224,129.2\" class=\"svg-axis-arrow\"/><text x=\"230\" y=\"138.2\" class=\"svg-axis-label\">x</text><line x1=\"105.9\" y1=\"168\" x2=\"105.9\" y2=\"10\" class=\"svg-axis\"/><polygon points=\"105.9,8 102.9,14 108.9,14\" class=\"svg-axis-arrow\"/><text x=\"112.9\" y=\"15\" class=\"svg-axis-label\">y</text><text x=\"95.9\" y=\"138.2\" class=\"svg-tick-label\">O</text><path d=\"M 35.6 157.7 L 36.1 157.0 L 36.6 156.4 L 37.1 155.7 L 37.6 155.0 L 38.1 154.3 L 38.6 153.7 L 39.1 153.0 L 39.6 152.3 L 40.1 151.6 L 40.6 151.0 L 41.1 150.3 L 41.6 149.6 L 42.1 148.9 L 42.6 148.3 L 43.1 147.6 L 43.6 146.9 L 44.1 146.2 L 44.6 145.6 L 45.1 144.9 L 45.6 144.2 L 46.1 143.5 L 46.6 142.9 L 47.1 142.2 L 47.6 141.5 L 48.1 140.8 L 48.7 140.2 L 49.2 139.5 L 49.7 138.8 L 50.2 138.1 L 50.7 137.5 L 51.2 136.8 L 51.7 136.1 L 52.2 135.4 L 52.7 134.8 L 53.2 134.1 L 53.7 133.4 L 54.2 132.7 L 54.7 132.1 L 55.2 131.4 L 55.7 130.7 L 56.2 130.0 L 56.7 129.4 L 57.2 128.7 L 57.7 128.0 L 58.2 127.3 L 58.7 126.7 L 59.2 126.0 L 59.7 125.3 L 60.2 124.6 L 60.7 124.0 L 61.2 123.3 L 61.7 122.6 L 62.2 121.9 L 62.7 121.3 L 63.2 120.6 L 63.7 119.9 L 64.2 119.2 L 64.7 118.6 L 65.2 117.9 L 65.7 117.2 L 66.2 116.5 L 66.7 115.9 L 67.2 115.2 L 67.7 114.5 L 68.2 113.8 L 68.7 113.2 L 69.3 112.5 L 69.8 111.8 L 70.3 111.1 L 70.8 110.5 L 71.3 109.8 L 71.8 109.1 L 72.3 108.4 L 72.8 107.8 L 73.3 107.1 L 73.8 106.4 L 74.3 105.7 L 74.8 105.1 L 75.3 104.4 L 75.8 103.7 L 76.3 103.0 L 76.8 102.4 L 77.3 101.7 L 77.8 101.0 L 78.3 100.3 L 78.8 99.7 L 79.3 99.0 L 79.8 98.3 L 80.3 97.6 L 80.8 97.0 L 81.3 96.3 L 81.8 95.6 L 82.3 94.9 L 82.8 94.3 L 83.3 93.6 L 83.8 92.9 L 84.3 92.2 L 84.8 91.6 L 85.3 90.9 L 85.8 90.2 L 86.3 89.6 L 86.8 88.9 L 87.3 88.2 L 87.8 87.5 L 88.3 86.9 L 88.8 86.2 L 89.3 85.5 L 89.9 84.8 L 90.4 84.2 L 90.9 83.5 L 91.4 82.8 L 91.9 82.1 L 92.4 81.5 L 92.9 80.8 L 93.4 80.1 L 93.9 79.4 L 94.4 78.8 L 94.9 78.1 L 95.4 77.4 L 95.9 76.7 L 96.4 76.1 L 96.9 75.4 L 97.4 74.7 L 97.9 74.0 L 98.4 73.4 L 98.9 72.7 L 99.4 72.0 L 99.9 71.3 L 100.4 70.7 L 100.9 70.0 L 101.4 69.3 L 101.9 68.6 L 102.4 68.0 L 102.9 67.3 L 103.4 66.6 L 103.9 65.9 L 104.4 65.3 L 104.9 64.6 L 105.4 63.9 L 105.9 63.2\" class=\"svg-curve\" fill=\"none\"/><path d=\"M 105.9 63.3 L 106.7 65.2 L 107.4 67.1 L 108.2 69.0 L 108.9 70.8 L 109.7 72.6 L 110.5 74.3 L 111.2 76.1 L 112.0 77.7 L 112.7 79.4 L 113.5 81.0 L 114.2 82.6 L 115.0 84.1 L 115.7 85.6 L 116.5 87.1 L 117.2 88.5 L 118.0 89.9 L 118.7 91.3 L 119.5 92.7 L 120.3 94.0 L 121.0 95.2 L 121.8 96.5 L 122.5 97.7 L 123.3 98.8 L 124.0 99.9 L 124.8 101.0 L 125.5 102.1 L 126.3 103.1 L 127.0 104.1 L 127.8 105.1 L 128.5 106.0 L 129.3 106.9 L 130.0 107.7 L 130.8 108.5 L 131.6 109.3 L 132.3 110.1 L 133.1 110.8 L 133.8 111.4 L 134.6 112.1 L 135.3 112.7 L 136.1 113.3 L 136.8 113.8 L 137.6 114.3 L 138.3 114.8 L 139.1 115.2 L 139.8 115.6 L 140.6 116.0 L 141.4 116.3 L 142.1 116.6 L 142.9 116.9 L 143.6 117.1 L 144.4 117.3 L 145.1 117.4 L 145.9 117.6 L 146.6 117.6 L 147.4 117.7 L 148.1 117.7 L 148.9 117.7 L 149.6 117.6 L 150.4 117.6 L 151.2 117.4 L 151.9 117.3 L 152.7 117.1 L 153.4 116.9 L 154.2 116.6 L 154.9 116.3 L 155.7 116.0 L 156.4 115.6 L 157.2 115.2 L 157.9 114.8 L 158.7 114.3 L 159.4 113.8 L 160.2 113.3 L 161.0 112.7 L 161.7 112.1 L 162.5 111.4 L 163.2 110.8 L 164.0 110.1 L 164.7 109.3 L 165.5 108.5 L 166.2 107.7 L 167.0 106.9 L 167.7 106.0 L 168.5 105.1 L 169.2 104.1 L 170.0 103.1 L 170.7 102.1 L 171.5 101.0 L 172.3 99.9 L 173.0 98.8 L 173.8 97.7 L 174.5 96.5 L 175.3 95.2 L 176.0 94.0 L 176.8 92.7 L 177.5 91.3 L 178.3 89.9 L 179.0 88.5 L 179.8 87.1 L 180.5 85.6 L 181.3 84.1 L 182.1 82.6 L 182.8 81.0 L 183.6 79.4 L 184.3 77.7 L 185.1 76.1 L 185.8 74.3 L 186.6 72.6 L 187.3 70.8 L 188.1 69.0 L 188.8 67.1 L 189.6 65.2 L 190.3 63.3 L 191.1 61.3 L 191.9 59.3 L 192.6 57.3 L 193.4 55.2 L 194.1 53.1 L 194.9 51.0 L 195.6 48.8 L 196.4 46.6 L 197.1 44.4 L 197.9 42.1 L 198.6 39.8 L 199.4 37.5 L 200.1 35.1 L 200.9 32.7 L 201.7 30.2 L 202.4 27.8 L 203.2 25.2 L 203.9 22.7 L 204.7 20.1 L 205.4 17.5 L 206.2 14.8 L 206.9 12.1 L 207.7 9.4 L 208.4 6.7 L 209.2 3.9 L 209.9 1.0 L 210.7 -1.8 L 211.4 -4.7\" class=\"svg-curve\" fill=\"none\"/><text x=\"186.8\" y=\"34.9\" class=\"svg-func-label\">f</text></svg>",
    "options": [
      "<svg viewBox=\"0 0 195 135\" class=\"math-svg\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\"><line x1=\"14\" y1=\"67.5\" x2=\"183\" y2=\"67.5\" class=\"svg-axis\"/><polygon points=\"185,67.5 179,64.5 179,70.5\" class=\"svg-axis-arrow\"/><text x=\"185\" y=\"79.5\" class=\"svg-axis-label\">x</text><line x1=\"90.3\" y1=\"123\" x2=\"90.3\" y2=\"10\" class=\"svg-axis\"/><polygon points=\"90.3,8 87.3,14 93.3,14\" class=\"svg-axis-arrow\"/><text x=\"97.3\" y=\"15\" class=\"svg-axis-label\">y</text><text x=\"80.3\" y=\"79.5\" class=\"svg-tick-label\">O</text><path d=\"M 20.9 39.9 L 21.4 39.9 L 21.9 39.9 L 22.4 39.9 L 22.9 39.9 L 23.4 39.9 L 23.9 39.9 L 24.4 39.9 L 24.9 39.9 L 25.4 39.9 L 25.8 39.9 L 26.3 39.9 L 26.8 39.9 L 27.3 39.9 L 27.8 39.9 L 28.3 39.9 L 28.8 39.9 L 29.3 39.9 L 29.8 39.9 L 30.3 39.9 L 30.8 39.9 L 31.3 39.9 L 31.8 39.9 L 32.3 39.9 L 32.8 39.9 L 33.3 39.9 L 33.8 39.9 L 34.3 39.9 L 34.8 39.9 L 35.3 39.9 L 35.8 39.9 L 36.3 39.9 L 36.7 39.9 L 37.2 39.9 L 37.7 39.9 L 38.2 39.9 L 38.7 39.9 L 39.2 39.9 L 39.7 39.9 L 40.2 39.9 L 40.7 39.9 L 41.2 39.9 L 41.7 39.9 L 42.2 39.9 L 42.7 39.9 L 43.2 39.9 L 43.7 39.9 L 44.2 39.9 L 44.7 39.9 L 45.2 39.9 L 45.7 39.9 L 46.2 39.9 L 46.7 39.9 L 47.2 39.9 L 47.7 39.9 L 48.1 39.9 L 48.6 39.9 L 49.1 39.9 L 49.6 39.9 L 50.1 39.9 L 50.6 39.9 L 51.1 39.9 L 51.6 39.9 L 52.1 39.9 L 52.6 39.9 L 53.1 39.9 L 53.6 39.9 L 54.1 39.9 L 54.6 39.9 L 55.1 39.9 L 55.6 39.9 L 56.1 39.9 L 56.6 39.9 L 57.1 39.9 L 57.6 39.9 L 58.1 39.9 L 58.6 39.9 L 59.1 39.9 L 59.5 39.9 L 60.0 39.9 L 60.5 39.9 L 61.0 39.9 L 61.5 39.9 L 62.0 39.9 L 62.5 39.9 L 63.0 39.9 L 63.5 39.9 L 64.0 39.9 L 64.5 39.9 L 65.0 39.9 L 65.5 39.9 L 66.0 39.9 L 66.5 39.9 L 67.0 39.9 L 67.5 39.9 L 68.0 39.9 L 68.5 39.9 L 69.0 39.9 L 69.5 39.9 L 70.0 39.9 L 70.4 39.9 L 70.9 39.9 L 71.4 39.9 L 71.9 39.9 L 72.4 39.9 L 72.9 39.9 L 73.4 39.9 L 73.9 39.9 L 74.4 39.9 L 74.9 39.9 L 75.4 39.9 L 75.9 39.9 L 76.4 39.9 L 76.9 39.9 L 77.4 39.9 L 77.9 39.9 L 78.4 39.9 L 78.9 39.9 L 79.4 39.9 L 79.9 39.9 L 80.4 39.9 L 80.9 39.9 L 81.4 39.9 L 81.8 39.9 L 82.3 39.9 L 82.8 39.9 L 83.3 39.9 L 83.8 39.9 L 84.3 39.9 L 84.8 39.9 L 85.3 39.9 L 85.8 39.9 L 86.3 39.9 L 86.8 39.9 L 87.3 39.9 L 87.8 39.9 L 88.3 39.9 L 88.8 39.9 L 89.3 39.9 L 89.8 39.9 L 90.3 39.9\" class=\"svg-curve\" fill=\"none\"/><path d=\"M 90.3 100.6 L 90.9 100.1 L 91.4 99.5 L 92.0 99.0 L 92.6 98.4 L 93.2 97.8 L 93.7 97.3 L 94.3 96.7 L 94.9 96.2 L 95.5 95.6 L 96.1 95.1 L 96.6 94.5 L 97.2 94.0 L 97.8 93.4 L 98.4 92.9 L 98.9 92.3 L 99.5 91.8 L 100.1 91.2 L 100.7 90.7 L 101.3 90.1 L 101.8 89.6 L 102.4 89.0 L 103.0 88.5 L 103.6 87.9 L 104.1 87.4 L 104.7 86.8 L 105.3 86.3 L 105.9 85.7 L 106.5 85.2 L 107.0 84.6 L 107.6 84.1 L 108.2 83.5 L 108.8 83.0 L 109.4 82.4 L 109.9 81.8 L 110.5 81.3 L 111.1 80.7 L 111.7 80.2 L 112.2 79.6 L 112.8 79.1 L 113.4 78.5 L 114.0 78.0 L 114.6 77.4 L 115.1 76.9 L 115.7 76.3 L 116.3 75.8 L 116.9 75.2 L 117.4 74.7 L 118.0 74.1 L 118.6 73.6 L 119.2 73.0 L 119.8 72.5 L 120.3 71.9 L 120.9 71.4 L 121.5 70.8 L 122.1 70.3 L 122.7 69.7 L 123.2 69.2 L 123.8 68.6 L 124.4 68.1 L 125.0 67.5 L 125.5 66.9 L 126.1 66.4 L 126.7 65.8 L 127.3 65.3 L 127.9 64.7 L 128.4 64.2 L 129.0 63.6 L 129.6 63.1 L 130.2 62.5 L 130.7 62.0 L 131.3 61.4 L 131.9 60.9 L 132.5 60.3 L 133.1 59.8 L 133.6 59.2 L 134.2 58.7 L 134.8 58.1 L 135.4 57.6 L 135.9 57.0 L 136.5 56.5 L 137.1 55.9 L 137.7 55.4 L 138.3 54.8 L 138.8 54.3 L 139.4 53.7 L 140.0 53.2 L 140.6 52.6 L 141.2 52.1 L 141.7 51.5 L 142.3 50.9 L 142.9 50.4 L 143.5 49.8 L 144.0 49.3 L 144.6 48.7 L 145.2 48.2 L 145.8 47.6 L 146.4 47.1 L 146.9 46.5 L 147.5 46.0 L 148.1 45.4 L 148.7 44.9 L 149.2 44.3 L 149.8 43.8 L 150.4 43.2 L 151.0 42.7 L 151.6 42.1 L 152.1 41.6 L 152.7 41.0 L 153.3 40.5 L 153.9 39.9 L 154.5 39.4 L 155.0 38.8 L 155.6 38.3 L 156.2 37.7 L 156.8 37.2 L 157.3 36.6 L 157.9 36.0 L 158.5 35.5 L 159.1 34.9 L 159.7 34.4 L 160.2 33.8 L 160.8 33.3 L 161.4 32.7 L 162.0 32.2 L 162.5 31.6 L 163.1 31.1 L 163.7 30.5 L 164.3 30.0 L 164.9 29.4 L 165.4 28.9 L 166.0 28.3 L 166.6 27.8 L 167.2 27.2 L 167.7 26.7 L 168.3 26.1 L 168.9 25.6 L 169.5 25.0 L 170.1 24.5 L 170.6 23.9 L 171.2 23.4\" class=\"svg-curve\" fill=\"none\"/><circle cx=\"90.3\" cy=\"39.9\" r=\"3.4\" class=\"svg-point\"/><circle cx=\"90.3\" cy=\"100.6\" r=\"3.4\" class=\"svg-open-point\"/></svg>",
      "<svg viewBox=\"0 0 195 135\" class=\"math-svg\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\"><line x1=\"14\" y1=\"67.5\" x2=\"183\" y2=\"67.5\" class=\"svg-axis\"/><polygon points=\"185,67.5 179,64.5 179,70.5\" class=\"svg-axis-arrow\"/><text x=\"185\" y=\"79.5\" class=\"svg-axis-label\">x</text><line x1=\"90.3\" y1=\"123\" x2=\"90.3\" y2=\"10\" class=\"svg-axis\"/><polygon points=\"90.3,8 87.3,14 93.3,14\" class=\"svg-axis-arrow\"/><text x=\"97.3\" y=\"15\" class=\"svg-axis-label\">y</text><text x=\"80.3\" y=\"79.5\" class=\"svg-tick-label\">O</text><path d=\"M 20.9 39.9 L 21.4 39.9 L 21.9 39.9 L 22.4 39.9 L 22.9 39.9 L 23.4 39.9 L 23.9 39.9 L 24.4 39.9 L 24.9 39.9 L 25.4 39.9 L 25.8 39.9 L 26.3 39.9 L 26.8 39.9 L 27.3 39.9 L 27.8 39.9 L 28.3 39.9 L 28.8 39.9 L 29.3 39.9 L 29.8 39.9 L 30.3 39.9 L 30.8 39.9 L 31.3 39.9 L 31.8 39.9 L 32.3 39.9 L 32.8 39.9 L 33.3 39.9 L 33.8 39.9 L 34.3 39.9 L 34.8 39.9 L 35.3 39.9 L 35.8 39.9 L 36.3 39.9 L 36.7 39.9 L 37.2 39.9 L 37.7 39.9 L 38.2 39.9 L 38.7 39.9 L 39.2 39.9 L 39.7 39.9 L 40.2 39.9 L 40.7 39.9 L 41.2 39.9 L 41.7 39.9 L 42.2 39.9 L 42.7 39.9 L 43.2 39.9 L 43.7 39.9 L 44.2 39.9 L 44.7 39.9 L 45.2 39.9 L 45.7 39.9 L 46.2 39.9 L 46.7 39.9 L 47.2 39.9 L 47.7 39.9 L 48.1 39.9 L 48.6 39.9 L 49.1 39.9 L 49.6 39.9 L 50.1 39.9 L 50.6 39.9 L 51.1 39.9 L 51.6 39.9 L 52.1 39.9 L 52.6 39.9 L 53.1 39.9 L 53.6 39.9 L 54.1 39.9 L 54.6 39.9 L 55.1 39.9 L 55.6 39.9 L 56.1 39.9 L 56.6 39.9 L 57.1 39.9 L 57.6 39.9 L 58.1 39.9 L 58.6 39.9 L 59.1 39.9 L 59.5 39.9 L 60.0 39.9 L 60.5 39.9 L 61.0 39.9 L 61.5 39.9 L 62.0 39.9 L 62.5 39.9 L 63.0 39.9 L 63.5 39.9 L 64.0 39.9 L 64.5 39.9 L 65.0 39.9 L 65.5 39.9 L 66.0 39.9 L 66.5 39.9 L 67.0 39.9 L 67.5 39.9 L 68.0 39.9 L 68.5 39.9 L 69.0 39.9 L 69.5 39.9 L 70.0 39.9 L 70.4 39.9 L 70.9 39.9 L 71.4 39.9 L 71.9 39.9 L 72.4 39.9 L 72.9 39.9 L 73.4 39.9 L 73.9 39.9 L 74.4 39.9 L 74.9 39.9 L 75.4 39.9 L 75.9 39.9 L 76.4 39.9 L 76.9 39.9 L 77.4 39.9 L 77.9 39.9 L 78.4 39.9 L 78.9 39.9 L 79.4 39.9 L 79.9 39.9 L 80.4 39.9 L 80.9 39.9 L 81.4 39.9 L 81.8 39.9 L 82.3 39.9 L 82.8 39.9 L 83.3 39.9 L 83.8 39.9 L 84.3 39.9 L 84.8 39.9 L 85.3 39.9 L 85.8 39.9 L 86.3 39.9 L 86.8 39.9 L 87.3 39.9 L 87.8 39.9 L 88.3 39.9 L 88.8 39.9 L 89.3 39.9 L 89.8 39.9 L 90.3 39.9\" class=\"svg-curve\" fill=\"none\"/><path d=\"M 90.3 100.6 L 90.9 100.1 L 91.4 99.5 L 92.0 99.0 L 92.6 98.4 L 93.2 97.8 L 93.7 97.3 L 94.3 96.7 L 94.9 96.2 L 95.5 95.6 L 96.1 95.1 L 96.6 94.5 L 97.2 94.0 L 97.8 93.4 L 98.4 92.9 L 98.9 92.3 L 99.5 91.8 L 100.1 91.2 L 100.7 90.7 L 101.3 90.1 L 101.8 89.6 L 102.4 89.0 L 103.0 88.5 L 103.6 87.9 L 104.1 87.4 L 104.7 86.8 L 105.3 86.3 L 105.9 85.7 L 106.5 85.2 L 107.0 84.6 L 107.6 84.1 L 108.2 83.5 L 108.8 83.0 L 109.4 82.4 L 109.9 81.8 L 110.5 81.3 L 111.1 80.7 L 111.7 80.2 L 112.2 79.6 L 112.8 79.1 L 113.4 78.5 L 114.0 78.0 L 114.6 77.4 L 115.1 76.9 L 115.7 76.3 L 116.3 75.8 L 116.9 75.2 L 117.4 74.7 L 118.0 74.1 L 118.6 73.6 L 119.2 73.0 L 119.8 72.5 L 120.3 71.9 L 120.9 71.4 L 121.5 70.8 L 122.1 70.3 L 122.7 69.7 L 123.2 69.2 L 123.8 68.6 L 124.4 68.1 L 125.0 67.5 L 125.5 66.9 L 126.1 66.4 L 126.7 65.8 L 127.3 65.3 L 127.9 64.7 L 128.4 64.2 L 129.0 63.6 L 129.6 63.1 L 130.2 62.5 L 130.7 62.0 L 131.3 61.4 L 131.9 60.9 L 132.5 60.3 L 133.1 59.8 L 133.6 59.2 L 134.2 58.7 L 134.8 58.1 L 135.4 57.6 L 135.9 57.0 L 136.5 56.5 L 137.1 55.9 L 137.7 55.4 L 138.3 54.8 L 138.8 54.3 L 139.4 53.7 L 140.0 53.2 L 140.6 52.6 L 141.2 52.1 L 141.7 51.5 L 142.3 50.9 L 142.9 50.4 L 143.5 49.8 L 144.0 49.3 L 144.6 48.7 L 145.2 48.2 L 145.8 47.6 L 146.4 47.1 L 146.9 46.5 L 147.5 46.0 L 148.1 45.4 L 148.7 44.9 L 149.2 44.3 L 149.8 43.8 L 150.4 43.2 L 151.0 42.7 L 151.6 42.1 L 152.1 41.6 L 152.7 41.0 L 153.3 40.5 L 153.9 39.9 L 154.5 39.4 L 155.0 38.8 L 155.6 38.3 L 156.2 37.7 L 156.8 37.2 L 157.3 36.6 L 157.9 36.0 L 158.5 35.5 L 159.1 34.9 L 159.7 34.4 L 160.2 33.8 L 160.8 33.3 L 161.4 32.7 L 162.0 32.2 L 162.5 31.6 L 163.1 31.1 L 163.7 30.5 L 164.3 30.0 L 164.9 29.4 L 165.4 28.9 L 166.0 28.3 L 166.6 27.8 L 167.2 27.2 L 167.7 26.7 L 168.3 26.1 L 168.9 25.6 L 169.5 25.0 L 170.1 24.5 L 170.6 23.9 L 171.2 23.4\" class=\"svg-curve\" fill=\"none\"/><circle cx=\"90.3\" cy=\"100.6\" r=\"3.4\" class=\"svg-point\"/><circle cx=\"90.3\" cy=\"39.9\" r=\"3.4\" class=\"svg-open-point\"/></svg>",
      "<svg viewBox=\"0 0 195 135\" class=\"math-svg\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\"><line x1=\"14\" y1=\"67.5\" x2=\"183\" y2=\"67.5\" class=\"svg-axis\"/><polygon points=\"185,67.5 179,64.5 179,70.5\" class=\"svg-axis-arrow\"/><text x=\"185\" y=\"79.5\" class=\"svg-axis-label\">x</text><line x1=\"90.3\" y1=\"123\" x2=\"90.3\" y2=\"10\" class=\"svg-axis\"/><polygon points=\"90.3,8 87.3,14 93.3,14\" class=\"svg-axis-arrow\"/><text x=\"97.3\" y=\"15\" class=\"svg-axis-label\">y</text><text x=\"80.3\" y=\"79.5\" class=\"svg-tick-label\">O</text><path d=\"M 20.9 39.9 L 21.4 39.9 L 21.9 39.9 L 22.4 39.9 L 22.9 39.9 L 23.4 39.9 L 23.9 39.9 L 24.4 39.9 L 24.9 39.9 L 25.4 39.9 L 25.8 39.9 L 26.3 39.9 L 26.8 39.9 L 27.3 39.9 L 27.8 39.9 L 28.3 39.9 L 28.8 39.9 L 29.3 39.9 L 29.8 39.9 L 30.3 39.9 L 30.8 39.9 L 31.3 39.9 L 31.8 39.9 L 32.3 39.9 L 32.8 39.9 L 33.3 39.9 L 33.8 39.9 L 34.3 39.9 L 34.8 39.9 L 35.3 39.9 L 35.8 39.9 L 36.3 39.9 L 36.7 39.9 L 37.2 39.9 L 37.7 39.9 L 38.2 39.9 L 38.7 39.9 L 39.2 39.9 L 39.7 39.9 L 40.2 39.9 L 40.7 39.9 L 41.2 39.9 L 41.7 39.9 L 42.2 39.9 L 42.7 39.9 L 43.2 39.9 L 43.7 39.9 L 44.2 39.9 L 44.7 39.9 L 45.2 39.9 L 45.7 39.9 L 46.2 39.9 L 46.7 39.9 L 47.2 39.9 L 47.7 39.9 L 48.1 39.9 L 48.6 39.9 L 49.1 39.9 L 49.6 39.9 L 50.1 39.9 L 50.6 39.9 L 51.1 39.9 L 51.6 39.9 L 52.1 39.9 L 52.6 39.9 L 53.1 39.9 L 53.6 39.9 L 54.1 39.9 L 54.6 39.9 L 55.1 39.9 L 55.6 39.9 L 56.1 39.9 L 56.6 39.9 L 57.1 39.9 L 57.6 39.9 L 58.1 39.9 L 58.6 39.9 L 59.1 39.9 L 59.5 39.9 L 60.0 39.9 L 60.5 39.9 L 61.0 39.9 L 61.5 39.9 L 62.0 39.9 L 62.5 39.9 L 63.0 39.9 L 63.5 39.9 L 64.0 39.9 L 64.5 39.9 L 65.0 39.9 L 65.5 39.9 L 66.0 39.9 L 66.5 39.9 L 67.0 39.9 L 67.5 39.9 L 68.0 39.9 L 68.5 39.9 L 69.0 39.9 L 69.5 39.9 L 70.0 39.9 L 70.4 39.9 L 70.9 39.9 L 71.4 39.9 L 71.9 39.9 L 72.4 39.9 L 72.9 39.9 L 73.4 39.9 L 73.9 39.9 L 74.4 39.9 L 74.9 39.9 L 75.4 39.9 L 75.9 39.9 L 76.4 39.9 L 76.9 39.9 L 77.4 39.9 L 77.9 39.9 L 78.4 39.9 L 78.9 39.9 L 79.4 39.9 L 79.9 39.9 L 80.4 39.9 L 80.9 39.9 L 81.4 39.9 L 81.8 39.9 L 82.3 39.9 L 82.8 39.9 L 83.3 39.9 L 83.8 39.9 L 84.3 39.9 L 84.8 39.9 L 85.3 39.9 L 85.8 39.9 L 86.3 39.9 L 86.8 39.9 L 87.3 39.9 L 87.8 39.9 L 88.3 39.9 L 88.8 39.9 L 89.3 39.9 L 89.8 39.9 L 90.3 39.9\" class=\"svg-curve\" fill=\"none\"/><path d=\"M 90.3 100.6 L 90.9 100.1 L 91.4 99.5 L 92.0 99.0 L 92.6 98.4 L 93.2 97.8 L 93.7 97.3 L 94.3 96.7 L 94.9 96.2 L 95.5 95.6 L 96.1 95.1 L 96.6 94.5 L 97.2 94.0 L 97.8 93.4 L 98.4 92.9 L 98.9 92.3 L 99.5 91.8 L 100.1 91.2 L 100.7 90.7 L 101.3 90.1 L 101.8 89.6 L 102.4 89.0 L 103.0 88.5 L 103.6 87.9 L 104.1 87.4 L 104.7 86.8 L 105.3 86.3 L 105.9 85.7 L 106.5 85.2 L 107.0 84.6 L 107.6 84.1 L 108.2 83.5 L 108.8 83.0 L 109.4 82.4 L 109.9 81.8 L 110.5 81.3 L 111.1 80.7 L 111.7 80.2 L 112.2 79.6 L 112.8 79.1 L 113.4 78.5 L 114.0 78.0 L 114.6 77.4 L 115.1 76.9 L 115.7 76.3 L 116.3 75.8 L 116.9 75.2 L 117.4 74.7 L 118.0 74.1 L 118.6 73.6 L 119.2 73.0 L 119.8 72.5 L 120.3 71.9 L 120.9 71.4 L 121.5 70.8 L 122.1 70.3 L 122.7 69.7 L 123.2 69.2 L 123.8 68.6 L 124.4 68.1 L 125.0 67.5 L 125.5 66.9 L 126.1 66.4 L 126.7 65.8 L 127.3 65.3 L 127.9 64.7 L 128.4 64.2 L 129.0 63.6 L 129.6 63.1 L 130.2 62.5 L 130.7 62.0 L 131.3 61.4 L 131.9 60.9 L 132.5 60.3 L 133.1 59.8 L 133.6 59.2 L 134.2 58.7 L 134.8 58.1 L 135.4 57.6 L 135.9 57.0 L 136.5 56.5 L 137.1 55.9 L 137.7 55.4 L 138.3 54.8 L 138.8 54.3 L 139.4 53.7 L 140.0 53.2 L 140.6 52.6 L 141.2 52.1 L 141.7 51.5 L 142.3 50.9 L 142.9 50.4 L 143.5 49.8 L 144.0 49.3 L 144.6 48.7 L 145.2 48.2 L 145.8 47.6 L 146.4 47.1 L 146.9 46.5 L 147.5 46.0 L 148.1 45.4 L 148.7 44.9 L 149.2 44.3 L 149.8 43.8 L 150.4 43.2 L 151.0 42.7 L 151.6 42.1 L 152.1 41.6 L 152.7 41.0 L 153.3 40.5 L 153.9 39.9 L 154.5 39.4 L 155.0 38.8 L 155.6 38.3 L 156.2 37.7 L 156.8 37.2 L 157.3 36.6 L 157.9 36.0 L 158.5 35.5 L 159.1 34.9 L 159.7 34.4 L 160.2 33.8 L 160.8 33.3 L 161.4 32.7 L 162.0 32.2 L 162.5 31.6 L 163.1 31.1 L 163.7 30.5 L 164.3 30.0 L 164.9 29.4 L 165.4 28.9 L 166.0 28.3 L 166.6 27.8 L 167.2 27.2 L 167.7 26.7 L 168.3 26.1 L 168.9 25.6 L 169.5 25.0 L 170.1 24.5 L 170.6 23.9 L 171.2 23.4\" class=\"svg-curve\" fill=\"none\"/><circle cx=\"90.3\" cy=\"39.9\" r=\"3.4\" class=\"svg-open-point\"/><circle cx=\"90.3\" cy=\"100.6\" r=\"3.4\" class=\"svg-open-point\"/></svg>",
      "<svg viewBox=\"0 0 195 135\" class=\"math-svg\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\"><line x1=\"14\" y1=\"67.5\" x2=\"183\" y2=\"67.5\" class=\"svg-axis\"/><polygon points=\"185,67.5 179,64.5 179,70.5\" class=\"svg-axis-arrow\"/><text x=\"185\" y=\"79.5\" class=\"svg-axis-label\">x</text><line x1=\"90.3\" y1=\"123\" x2=\"90.3\" y2=\"10\" class=\"svg-axis\"/><polygon points=\"90.3,8 87.3,14 93.3,14\" class=\"svg-axis-arrow\"/><text x=\"97.3\" y=\"15\" class=\"svg-axis-label\">y</text><text x=\"80.3\" y=\"79.5\" class=\"svg-tick-label\">O</text><path d=\"M 20.9 39.9 L 21.4 39.9 L 21.9 39.9 L 22.4 39.9 L 22.9 39.9 L 23.4 39.9 L 23.9 39.9 L 24.4 39.9 L 24.9 39.9 L 25.4 39.9 L 25.8 39.9 L 26.3 39.9 L 26.8 39.9 L 27.3 39.9 L 27.8 39.9 L 28.3 39.9 L 28.8 39.9 L 29.3 39.9 L 29.8 39.9 L 30.3 39.9 L 30.8 39.9 L 31.3 39.9 L 31.8 39.9 L 32.3 39.9 L 32.8 39.9 L 33.3 39.9 L 33.8 39.9 L 34.3 39.9 L 34.8 39.9 L 35.3 39.9 L 35.8 39.9 L 36.3 39.9 L 36.7 39.9 L 37.2 39.9 L 37.7 39.9 L 38.2 39.9 L 38.7 39.9 L 39.2 39.9 L 39.7 39.9 L 40.2 39.9 L 40.7 39.9 L 41.2 39.9 L 41.7 39.9 L 42.2 39.9 L 42.7 39.9 L 43.2 39.9 L 43.7 39.9 L 44.2 39.9 L 44.7 39.9 L 45.2 39.9 L 45.7 39.9 L 46.2 39.9 L 46.7 39.9 L 47.2 39.9 L 47.7 39.9 L 48.1 39.9 L 48.6 39.9 L 49.1 39.9 L 49.6 39.9 L 50.1 39.9 L 50.6 39.9 L 51.1 39.9 L 51.6 39.9 L 52.1 39.9 L 52.6 39.9 L 53.1 39.9 L 53.6 39.9 L 54.1 39.9 L 54.6 39.9 L 55.1 39.9 L 55.6 39.9 L 56.1 39.9 L 56.6 39.9 L 57.1 39.9 L 57.6 39.9 L 58.1 39.9 L 58.6 39.9 L 59.1 39.9 L 59.5 39.9 L 60.0 39.9 L 60.5 39.9 L 61.0 39.9 L 61.5 39.9 L 62.0 39.9 L 62.5 39.9 L 63.0 39.9 L 63.5 39.9 L 64.0 39.9 L 64.5 39.9 L 65.0 39.9 L 65.5 39.9 L 66.0 39.9 L 66.5 39.9 L 67.0 39.9 L 67.5 39.9 L 68.0 39.9 L 68.5 39.9 L 69.0 39.9 L 69.5 39.9 L 70.0 39.9 L 70.4 39.9 L 70.9 39.9 L 71.4 39.9 L 71.9 39.9 L 72.4 39.9 L 72.9 39.9 L 73.4 39.9 L 73.9 39.9 L 74.4 39.9 L 74.9 39.9 L 75.4 39.9 L 75.9 39.9 L 76.4 39.9 L 76.9 39.9 L 77.4 39.9 L 77.9 39.9 L 78.4 39.9 L 78.9 39.9 L 79.4 39.9 L 79.9 39.9 L 80.4 39.9 L 80.9 39.9 L 81.4 39.9 L 81.8 39.9 L 82.3 39.9 L 82.8 39.9 L 83.3 39.9 L 83.8 39.9 L 84.3 39.9 L 84.8 39.9 L 85.3 39.9 L 85.8 39.9 L 86.3 39.9 L 86.8 39.9 L 87.3 39.9 L 87.8 39.9 L 88.3 39.9 L 88.8 39.9 L 89.3 39.9 L 89.8 39.9 L 90.3 39.9\" class=\"svg-curve\" fill=\"none\"/><path d=\"M 90.3 39.9 L 90.8 40.4 L 91.3 40.8 L 91.9 41.2 L 92.4 41.7 L 93.0 42.1 L 93.5 42.6 L 94.0 43.0 L 94.6 43.5 L 95.1 43.9 L 95.6 44.4 L 96.2 44.8 L 96.7 45.2 L 97.3 45.7 L 97.8 46.1 L 98.3 46.6 L 98.9 47.0 L 99.4 47.5 L 99.9 47.9 L 100.5 48.3 L 101.0 48.8 L 101.5 49.2 L 102.1 49.7 L 102.6 50.1 L 103.2 50.6 L 103.7 51.0 L 104.2 51.5 L 104.8 51.9 L 105.3 52.3 L 105.8 52.8 L 106.4 53.2 L 106.9 53.7 L 107.5 54.1 L 108.0 54.6 L 108.5 55.0 L 109.1 55.5 L 109.6 55.9 L 110.1 56.3 L 110.7 56.8 L 111.2 57.2 L 111.7 57.7 L 112.3 58.1 L 112.8 58.6 L 113.4 59.0 L 113.9 59.4 L 114.4 59.9 L 115.0 60.3 L 115.5 60.8 L 116.0 61.2 L 116.6 61.7 L 117.1 62.1 L 117.7 62.6 L 118.2 63.0 L 118.7 63.4 L 119.3 63.9 L 119.8 64.3 L 120.3 64.8 L 120.9 65.2 L 121.4 65.7 L 121.9 66.1 L 122.5 66.6 L 123.0 67.0 L 123.6 67.4 L 124.1 67.9 L 124.6 68.3 L 125.2 68.8 L 125.7 69.2 L 126.2 69.7 L 126.8 70.1 L 127.3 70.6 L 127.9 71.0 L 128.4 71.4 L 128.9 71.9 L 129.5 72.3 L 130.0 72.8 L 130.5 73.2 L 131.1 73.7 L 131.6 74.1 L 132.1 74.5 L 132.7 75.0 L 133.2 75.4 L 133.8 75.9 L 134.3 76.3 L 134.8 76.8 L 135.4 77.2 L 135.9 77.7 L 136.4 78.1 L 137.0 78.5 L 137.5 79.0 L 138.1 79.4 L 138.6 79.9 L 139.1 80.3 L 139.7 80.8 L 140.2 81.2 L 140.7 81.7 L 141.3 82.1 L 141.8 82.5 L 142.4 83.0 L 142.9 83.4 L 143.4 83.9 L 144.0 84.3 L 144.5 84.8 L 145.0 85.2 L 145.6 85.6 L 146.1 86.1 L 146.6 86.5 L 147.2 87.0 L 147.7 87.4 L 148.3 87.9 L 148.8 88.3 L 149.3 88.8 L 149.9 89.2 L 150.4 89.6 L 150.9 90.1 L 151.5 90.5 L 152.0 91.0 L 152.6 91.4 L 153.1 91.9 L 153.6 92.3 L 154.2 92.8 L 154.7 93.2 L 155.2 93.6 L 155.8 94.1 L 156.3 94.5 L 156.8 95.0 L 157.4 95.4 L 157.9 95.9 L 158.5 96.3 L 159.0 96.7 L 159.5 97.2 L 160.1 97.6 L 160.6 98.1 L 161.1 98.5 L 161.7 99.0 L 162.2 99.4 L 162.8 99.9 L 163.3 100.3 L 163.8 100.7 L 164.4 101.2 L 164.9 101.6 L 165.4 102.1\" class=\"svg-curve\" fill=\"none\"/><circle cx=\"90.3\" cy=\"39.9\" r=\"3.4\" class=\"svg-open-point\"/><circle cx=\"90.3\" cy=\"100.6\" r=\"3.4\" class=\"svg-open-point\"/></svg>"
    ],
    "correctIndex": 2,
    "explanation": "Para $x < 0$, $f$ é uma semirreta de declive positivo constante ($f'(x) > 0$ constante). Para $x > 0$, $f$ é uma parábola voltada para cima, logo $f'$ é uma semirreta crescente que começa negativa e passa a positiva. Como há um ponto anguloso em $x=0$, $f'(0)$ não existe (bolas abertas)."
  },
  {
    "id": 15,
    "topic": "Derivada (11.º ano)",
    "source": "Ficha 1 · Ex. 15 (TI 11.º 2008)",
    "question": "Na figura estão representados parte do gráfico de uma função $h$ e uma reta $t$, tangente ao gráfico de $h$ no ponto de abcissa $1$, que interseta o eixo $Ox$ em $(-2,0)$ e o eixo $Oy$ em $(0,1)$. Qual é o valor de $h'(1)$?",
    "svg": "<svg viewBox=\"0 0 240 180\" class=\"math-svg\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\"><line x1=\"14\" y1=\"128.8\" x2=\"228\" y2=\"128.8\" class=\"svg-axis\"/><polygon points=\"230,128.8 224,125.8 224,131.8\" class=\"svg-axis-arrow\"/><text x=\"230\" y=\"140.8\" class=\"svg-axis-label\">x</text><line x1=\"120.0\" y1=\"168\" x2=\"120.0\" y2=\"10\" class=\"svg-axis\"/><polygon points=\"120.0,8 117.0,14 123.0,14\" class=\"svg-axis-arrow\"/><text x=\"127.0\" y=\"15\" class=\"svg-axis-label\">y</text><text x=\"110.0\" y=\"140.8\" class=\"svg-tick-label\">O</text><line x1=\"56.3\" y1=\"125.8\" x2=\"56.3\" y2=\"131.8\" class=\"svg-axis\"/><text x=\"56.3\" y=\"141.8\" text-anchor=\"middle\" class=\"svg-tick-label\">-2</text><line x1=\"151.9\" y1=\"125.8\" x2=\"151.9\" y2=\"131.8\" class=\"svg-axis\"/><text x=\"151.9\" y=\"141.8\" text-anchor=\"middle\" class=\"svg-tick-label\">1</text><line x1=\"117.0\" y1=\"93.5\" x2=\"123.0\" y2=\"93.5\" class=\"svg-axis\"/><text x=\"113.0\" y=\"97.0\" text-anchor=\"end\" class=\"svg-tick-label\">1</text><line x1=\"151.9\" y1=\"128.8\" x2=\"151.9\" y2=\"75.9\" class=\"svg-dashed\"/><line x1=\"30.8\" y1=\"142.9\" x2=\"209.2\" y2=\"44.2\" class=\"svg-line-sec\"/><path d=\"M 72.9 190.7 L 74.1 187.4 L 75.3 184.1 L 76.5 181.0 L 77.7 177.8 L 78.9 174.8 L 80.1 171.8 L 81.3 168.9 L 82.5 166.0 L 83.8 163.2 L 85.0 160.4 L 86.2 157.7 L 87.4 155.1 L 88.6 152.5 L 89.8 149.9 L 91.0 147.4 L 92.2 145.0 L 93.4 142.6 L 94.6 140.3 L 95.8 138.0 L 97.0 135.8 L 98.2 133.6 L 99.4 131.5 L 100.6 129.4 L 101.9 127.3 L 103.1 125.4 L 104.3 123.4 L 105.5 121.5 L 106.7 119.7 L 107.9 117.9 L 109.1 116.1 L 110.3 114.4 L 111.5 112.7 L 112.7 111.0 L 113.9 109.4 L 115.1 107.9 L 116.3 106.4 L 117.5 104.9 L 118.7 103.4 L 120.0 102.0 L 121.2 100.7 L 122.4 99.3 L 123.6 98.0 L 124.8 96.8 L 126.0 95.5 L 127.2 94.3 L 128.4 93.2 L 129.6 92.0 L 130.8 90.9 L 132.0 89.9 L 133.2 88.8 L 134.4 87.8 L 135.6 86.8 L 136.8 85.8 L 138.1 84.9 L 139.3 84.0 L 140.5 83.1 L 141.7 82.3 L 142.9 81.4 L 144.1 80.6 L 145.3 79.8 L 146.5 79.1 L 147.7 78.3 L 148.9 77.6 L 150.1 76.9 L 151.3 76.2 L 152.5 75.5 L 153.7 74.9 L 154.9 74.3 L 156.2 73.6 L 157.4 73.0 L 158.6 72.5 L 159.8 71.9 L 161.0 71.3 L 162.2 70.8 L 163.4 70.3 L 164.6 69.7 L 165.8 69.2 L 167.0 68.7 L 168.2 68.3 L 169.4 67.8 L 170.6 67.3 L 171.8 66.8 L 173.0 66.4 L 174.3 65.9 L 175.5 65.5 L 176.7 65.0 L 177.9 64.6 L 179.1 64.2 L 180.3 63.7 L 181.5 63.3 L 182.7 62.9 L 183.9 62.5 L 185.1 62.0 L 186.3 61.6 L 187.5 61.2 L 188.7 60.7 L 189.9 60.3 L 191.1 59.9 L 192.4 59.4 L 193.6 59.0 L 194.8 58.5 L 196.0 58.1 L 197.2 57.6 L 198.4 57.1 L 199.6 56.6 L 200.8 56.2 L 202.0 55.7 L 203.2 55.1 L 204.4 54.6 L 205.6 54.1 L 206.8 53.5 L 208.0 53.0 L 209.2 52.4\" class=\"svg-curve\" fill=\"none\"/><circle cx=\"151.9\" cy=\"75.9\" r=\"3.4\" class=\"svg-point\"/><circle cx=\"56.3\" cy=\"128.8\" r=\"3.4\" class=\"svg-point\"/><circle cx=\"120.0\" cy=\"93.5\" r=\"3.4\" class=\"svg-point\"/><text x=\"46.7\" y=\"100.6\" class=\"svg-func-label\">h</text><text x=\"193.3\" y=\"40.7\" class=\"svg-func-label\">t</text></svg>",
    "options": [
      "$-2$",
      "$-\\dfrac{1}{2}$",
      "$\\dfrac{1}{2}$",
      "$2$"
    ],
    "correctIndex": 2,
    "explanation": "O valor de $h'(1)$ é o declive da reta tangente $t$: $m = \\dfrac{1 - 0}{0 - (-2)} = \\dfrac{1}{2}$."
  },
  {
    "id": 16,
    "topic": "1.ª Derivada (12.º ano)",
    "source": "Ficha 2 · Ex. 1 (Exame 2026)",
    "question": "Seja $h$ a função, de domínio $\\mathbb{R}^+$, definida por $h(x) = 1 + \\dfrac{\\ln x}{x^2}$. Qual é o valor máximo relativo da função $h$?",
    "options": [
      "$1 + \\dfrac{1}{2e}$",
      "$1 + \\dfrac{1}{e}$",
      "$1 + \\dfrac{2}{e}$",
      "$1 - \\dfrac{1}{2e}$"
    ],
    "correctIndex": 0,
    "explanation": "$h'(x) = \\dfrac{\\frac{1}{x}x^2 - 2x\\ln x}{x^4} = \\dfrac{1 - 2\\ln x}{x^3}$. Anula-se em $\\ln x = \\frac{1}{2} \\Leftrightarrow x = e^{1/2} = \\sqrt{e}$, onde passa de positiva a negativa (máximo). $h(\\sqrt{e}) = 1 + \\dfrac{\\frac{1}{2}}{e} = 1 + \\dfrac{1}{2e}$."
  },
  {
    "id": 17,
    "topic": "1.ª Derivada (12.º ano)",
    "source": "Ficha 2 · Ex. 2 (Exame 2026)",
    "question": "Para $x \\ge -2$, uma função $f$ é definida por $f(x) = 2e^{x+2} + 3e^{-x-2}$. Sabe-se que a reta tangente ao gráfico de $f$ no ponto de abcissa $-2 + \\ln a$ ($a > 1$) é paralela ao eixo $Ox$. Qual é o valor de $a$?",
    "options": [
      "$\\sqrt{\\dfrac{3}{2}}$",
      "$\\dfrac{3}{2}$",
      "$\\sqrt{\\dfrac{2}{3}}$",
      "$\\ln\\left(\\dfrac{3}{2}\\right)$"
    ],
    "correctIndex": 0,
    "explanation": "Para $x > -2$, $f'(x) = 2e^{x+2} - 3e^{-x-2}$. Em $x_0 = -2 + \\ln a$, $f'(x_0) = 2e^{\\ln a} - 3e^{-\\ln a} = 2a - \\dfrac{3}{a} = 0 \\Leftrightarrow 2a^2 = 3$. Como $a > 1$, $a = \\sqrt{\\dfrac{3}{2}}$."
  },
  {
    "id": 18,
    "topic": "1.ª Derivada (12.º ano)",
    "source": "Ficha 2 · Ex. 3 (Exame 2026)",
    "question": "Seja $f$ uma função de domínio $\\mathbb{R}^+$ tal que $f'(x) = \\dfrac{1 + 2\\ln x}{x}$. A reta $r$ é tangente ao gráfico de $f$ no ponto $A(e, 2)$, e a reta $s$ é perpendicular a $r$, intersetando $Ox$ em $(-3, 0)$ e $Oy$ em $B$. Qual é a área do triângulo $[AOB]$?",
    "options": [
      "$\\dfrac{e^2}{2}$",
      "$e^2$",
      "$\\dfrac{3e}{2}$",
      "$\\dfrac{e^2}{3}$"
    ],
    "correctIndex": 0,
    "explanation": "$m_r = f'(e) = \\dfrac{1 + 2}{e} = \\dfrac{3}{e}$. Logo $m_s = -\\dfrac{e}{3}$. Como $s$ passa em $(-3,0)$, $0 = -\\dfrac{e}{3}(-3) + b \\Rightarrow b = -e$, ou seja $B(0, -e)$. O triângulo $[AOB]$ tem base $OB = e$ e altura igual à abcissa de $A$ ($x_A = e$), logo $\\text{Área} = \\dfrac{e \\times e}{2} = \\dfrac{e^2}{2}$."
  },
  {
    "id": 19,
    "topic": "1.ª Derivada (12.º ano)",
    "source": "Ficha 2 · Ex. 5 (Exame 2025)",
    "question": "Considere a função $f$, de domínio $]-\\infty, 1[$, definida por $f(x) = 2x + 3 + \\ln\\left((1-x)^3\\right)$. Em que intervalo é que $f$ é estritamente crescente?",
    "options": [
      "$\\left]-\\infty, -\\dfrac{1}{2}\\right]$",
      "$\\left[-\\dfrac{1}{2}, 1\\right[$",
      "$\\left]-\\infty, \\dfrac{1}{2}\\right]$",
      "$\\left]-\\infty, 0\\right]$"
    ],
    "correctIndex": 0,
    "explanation": "$f(x) = 2x + 3 + 3\\ln(1-x)$, logo $f'(x) = 2 - \\dfrac{3}{1-x} = \\dfrac{-1-2x}{1-x}$. Como $1-x > 0$ no domínio, $f'(x) \\ge 0 \\Leftrightarrow -1-2x \\ge 0 \\Leftrightarrow x \\le -\\dfrac{1}{2}$."
  },
  {
    "id": 20,
    "topic": "1.ª Derivada (12.º ano)",
    "source": "Ficha 2 · Ex. 6 (Exame 2025)",
    "question": "Seja $g$ uma função diferenciável em $\\mathbb{R}$ tal que $g'(x) = \\cos(3x) + \\dfrac{3}{2}x + 1$. Seja $r$ a reta tangente ao gráfico de $g$ no ponto de abcissa $0$, e $s$ uma reta perpendicular a $r$ que interseta $Ox$ em $A$ (abcissa positiva) e $Oy$ em $B$. Sabendo que a área de $[OAB]$ é $12$, qual é a abcissa de $A$?",
    "options": [
      "$4\\sqrt{3}$",
      "$2\\sqrt{3}$",
      "$6$",
      "$8$"
    ],
    "correctIndex": 0,
    "explanation": "$m_r = g'(0) = \\cos(0) + 0 + 1 = 2$, pelo que $m_s = -\\dfrac{1}{2}$. A equação de $s$ é $y = -\\dfrac{1}{2}x + b$, com $B(0,b)$ e $A(2b, 0)$. Como a área é $12$, $\\dfrac{b \\cdot 2b}{2} = 12 \\Rightarrow b^2 = 12 \\Rightarrow b = 2\\sqrt{3}$ (pois $x_A > 0$). Logo $x_A = 2b = 4\\sqrt{3}$."
  },
  {
    "id": 21,
    "topic": "1.ª Derivada (12.º ano)",
    "source": "Ficha 2 · Ex. 7 (Exame 2024)",
    "question": "Seja $g$ diferenciável em $\\left]-\\dfrac{\\pi}{2}, \\dfrac{\\pi}{2}\\right[$ com $g'(x) = \\cos(2x) + 2\\operatorname{sen} x$. Seja $r$ a reta tangente ao gráfico de $g$ no ponto de abcissa $0$, e $s$ a reta paralela a $r$ que interseta o eixo $Ox$ no ponto de abcissa $4$. Qual é a equação reduzida de $s$?",
    "options": [
      "$y = x - 4$",
      "$y = x + 4$",
      "$y = 2x - 8$",
      "$y = -x + 4$"
    ],
    "correctIndex": 0,
    "explanation": "$m_r = g'(0) = \\cos(0) + 2\\operatorname{sen}(0) = 1$. Como $s \\parallel r$, $m_s = 1$. Passando por $(4,0)$, temos $0 = 1(4) + b \\Rightarrow b = -4$, logo $y = x - 4$."
  },
  {
    "id": 22,
    "topic": "1.ª Derivada (12.º ano)",
    "source": "Ficha 2 · Ex. 10 (Exame 2024)",
    "question": "Para certos valores reais não nulos de $b$ e $m$, a reta $y = mx + 1$ é tangente ao gráfico de $f(x) = 2x^2 + bx + 5$ num ponto de abcissa positiva. Qual é a abcissa desse ponto?",
    "options": [
      "$\\sqrt{2}$",
      "$2$",
      "$\\dfrac{\\sqrt{2}}{2}$",
      "$1$"
    ],
    "correctIndex": 0,
    "explanation": "No ponto de tangência $x=a>0$: $f'(a) = 4a + b = m$ e $f(a) = 2a^2 + ba + 5 = ma + 1$. Substituindo $m = 4a+b$, vem $2a^2 + ba + 5 = (4a+b)a + 1 \\Leftrightarrow 4 = 2a^2 \\Leftrightarrow a = \\sqrt{2}$."
  },
  {
    "id": 23,
    "topic": "1.ª Derivada (12.º ano)",
    "source": "Ficha 2 · Ex. 12 (Exame 2023)",
    "question": "Considere a função $f$, de domínio $]0, +\\infty[$, definida por $f(x) = \\dfrac{\\ln x + 2x}{x}$. Qual é o valor do máximo relativo da função $f$?",
    "options": [
      "$2 + \\dfrac{1}{e}$",
      "$2 + e$",
      "$\\dfrac{1}{e}$",
      "$2 - \\dfrac{1}{e}$"
    ],
    "correctIndex": 0,
    "explanation": "$f(x) = \\dfrac{\\ln x}{x} + 2$, logo $f'(x) = \\dfrac{1 - \\ln x}{x^2}$. Anula-se em $x = e$, passando de positiva a negativa (máximo relativo). O máximo é $f(e) = \\dfrac{1 + 2e}{e} = 2 + \\dfrac{1}{e}$."
  },
  {
    "id": 24,
    "topic": "1.ª Derivada (12.º ano)",
    "source": "Ficha 2 · Ex. 13 (Exame 2013)",
    "question": "Considere a função $P$, de domínio $\\left]\\dfrac{\\pi}{2}, \\pi\\right[$, definida por $P(x) = -6\\operatorname{tg} x - \\dfrac{6}{\\cos x}$. Qual é o declive da reta tangente ao gráfico de $P$ no ponto de abcissa $\\dfrac{5\\pi}{6}$?",
    "options": [
      "$-12$",
      "$-6$",
      "$12$",
      "$-4$"
    ],
    "correctIndex": 0,
    "explanation": "$P'(x) = -\\dfrac{6}{\\cos^2 x} - \\dfrac{6\\operatorname{sen} x}{\\cos^2 x} = \\dfrac{-6(1 + \\operatorname{sen} x)}{\\cos^2 x}$. Para $x = \\dfrac{5\\pi}{6}$, $\\operatorname{sen}\\left(\\frac{5\\pi}{6}\\right) = \\dfrac{1}{2}$ e $\\cos^2\\left(\\frac{5\\pi}{6}\\right) = \\dfrac{3}{4}$, logo $P'\\left(\\frac{5\\pi}{6}\\right) = \\dfrac{-6(3/2)}{3/4} = -12$."
  },
  {
    "id": 25,
    "topic": "1.ª Derivada (12.º ano)",
    "source": "Ficha 2 · Ex. 15 (Exame 2023)",
    "question": "Sejam $a$ e $b$ números reais não nulos tais que a reta $y = ax + b$ é tangente ao gráfico de $f(x) = ax^2 + bx$. Quais são as coordenadas do ponto de tangência?",
    "options": [
      "$(1, 0)$",
      "$(0, b)$",
      "$(1, a+b)$",
      "$(-1, 0)$"
    ],
    "correctIndex": 0,
    "explanation": "Se $x_0$ é a abcissa do ponto de tangência, $f'(x_0) = a \\Leftrightarrow 2ax_0 + b = a$. Além disso $ax_0^2 + bx_0 = ax_0 + b \\Leftrightarrow ax_0^2 + (b-a)x_0 - b = 0$. Substituindo $b-a = -2ax_0$, vem $ax_0^2 - 2ax_0^2 - b = 0 \\Rightarrow b = -ax_0^2$. Com $2ax_0 - ax_0^2 = a$ e $a\\ne 0$, vem $(x_0-1)^2 = 0 \\Rightarrow x_0 = 1$, donde $b=-a$ e $f(1) = a + b = 0$. Ponto $(1,0)$."
  },
  {
    "id": 26,
    "topic": "1.ª Derivada (12.º ano)",
    "source": "Ficha 2 · Ex. 17 (Exame 2022)",
    "question": "Seja $k > 0$ e $f$ a função definida em $]0, +\\infty[$ por $f(x) = \\sqrt{kx} - \\ln(kx)$. Qual é o contradomínio da função $f$?",
    "options": [
      "$[2 - \\ln 4, +\\infty[$",
      "$[1 - \\ln 2, +\\infty[$",
      "$]0, +\\infty[$",
      "$[2, +\\infty[$"
    ],
    "correctIndex": 0,
    "explanation": "$f'(x) = \\dfrac{k}{2\\sqrt{kx}} - \\dfrac{k}{kx} = \\dfrac{\\sqrt{kx} - 2}{2x}$. Anula-se em $\\sqrt{kx} = 2 \\Leftrightarrow x = \\dfrac{4}{k}$, onde $f$ tem mínimo absoluto: $f(4/k) = 2 - \\ln 4$. Como $\\lim_{x\\to 0^+} f(x) = +\\infty$ e $\\lim_{x\\to +\\infty} f(x) = +\\infty$, o contradomínio é $[2 - \\ln 4, +\\infty[$."
  },
  {
    "id": 27,
    "topic": "1.ª Derivada (12.º ano)",
    "source": "Ficha 2 · Ex. 18 (Exame 2022)",
    "question": "No intervalo $]-\\infty, 0[$, a derivada de uma função $g$ é dada por $g'(x) = 3e^{2x} - 7e^x$. Qual é a abcissa do ponto do gráfico de $g$ em $]-\\infty, 0[$ onde a reta tangente é paralela à reta $y = -2x$?",
    "options": [
      "$-\\ln 3$",
      "$\\ln\\left(\\dfrac{1}{2}\\right)$",
      "$\\ln 3$",
      "$-\\ln 2$"
    ],
    "correctIndex": 0,
    "explanation": "$g'(x) = -2 \\Leftrightarrow 3e^{2x} - 7e^x + 2 = 0$. Com $y = e^x$, temos $3y^2 - 7y + 2 = 0 \\Leftrightarrow y = 2 \\lor y = \\dfrac{1}{3}$. Como $x < 0$, $e^x < 1$, logo $e^x = \\dfrac{1}{3} \\Leftrightarrow x = -\\ln 3$."
  },
  {
    "id": 28,
    "topic": "1.ª Derivada (12.º ano)",
    "source": "Ficha 2 · Ex. 23 (Exame 2021)",
    "question": "Considere as funções $f(x) = 2x^2$ e $g(x) = -(x-1)^2$. Existe uma única reta não horizontal que é tangente simultaneamente ao gráfico de $f$ (no ponto $A$) e ao gráfico de $g$ (no ponto $B$). Quais são as abcissas dos pontos $A$ e $B$?",
    "options": [
      "$x_A = \\dfrac{2}{3}$ e $x_B = -\\dfrac{1}{3}$",
      "$x_A = \\dfrac{1}{3}$ e $x_B = \\dfrac{2}{3}$",
      "$x_A = -\\dfrac{2}{3}$ e $x_B = \\dfrac{1}{3}$",
      "$x_A = \\dfrac{2}{3}$ e $x_B = \\dfrac{1}{3}$"
    ],
    "correctIndex": 0,
    "explanation": "Sejam $a=x_A$ e $b=x_B$. Igualando declives: $f'(a) = g'(b) \\Leftrightarrow 4a = -2(b-1) \\Leftrightarrow b = 1 - 2a$. Igualando o declive ao da reta $AB$: $\\dfrac{g(b)-f(a)}{b-a} = 4a$. Substituindo $b=1-2a$ obtém-se $6a^2 - 4a = 0 \\Rightarrow a = \\dfrac{2}{3}$ (pois $a\\ne 0$) e $b = 1 - \\dfrac{4}{3} = -\\dfrac{1}{3}$."
  },
  {
    "id": 29,
    "topic": "1.ª Derivada (12.º ano)",
    "source": "Ficha 2 · Ex. 26 (Exame 2020)",
    "question": "Sejam $f$ e $g$ as funções de domínio $\\mathbb{R}$ definidas por $f(x) = x^2$ e $g(x) = \\cos x$. Qual é o declive da reta tangente ao gráfico da função $f \\circ g$ no ponto de abcissa $\\dfrac{\\pi}{4}$?",
    "options": [
      "$-2$",
      "$-1$",
      "$1$",
      "$2$"
    ],
    "correctIndex": 1,
    "explanation": "$(f\\circ g)(x) = \\cos^2 x$, pelo que $(f\\circ g)'(x) = -2\\cos x \\operatorname{sen} x = -\\operatorname{sen}(2x)$. Para $x = \\dfrac{\\pi}{4}$, o declive é $-\\operatorname{sen}\\left(\\dfrac{\\pi}{2}\\right) = -1$."
  },
  {
    "id": 30,
    "topic": "1.ª Derivada (12.º ano)",
    "source": "Ficha 2 · Ex. 28 (Exame 2019)",
    "question": "Para $x \\le 0$, a função $g$ é definida por $g(x) = x\\ln(1-x)$. Qual é o declive da reta tangente ao gráfico de $g$ no ponto de abcissa $-1$?",
    "options": [
      "$0{,}5 + \\ln 2$",
      "$-0{,}5 + \\ln 2$",
      "$0{,}5 - \\ln 2$",
      "$-0{,}5 - \\ln 2$"
    ],
    "correctIndex": 0,
    "explanation": "Para $x < 0$, $g'(x) = \\ln(1-x) + x \\cdot \\dfrac{-1}{1-x} = \\ln(1-x) - \\dfrac{x}{1-x}$. Assim, $g'(-1) = \\ln 2 - \\dfrac{-1}{2} = 0{,}5 + \\ln 2$."
  },
  {
    "id": 31,
    "topic": "1.ª Derivada (12.º ano)",
    "source": "Ficha 2 · Ex. 29 (Exame 2019)",
    "question": "Para $x > 0$, uma função $f$ é definida por $f(x) = \\dfrac{x}{x - \\ln x}$. Qual é a equação reduzida da reta tangente ao gráfico de $f$ no ponto de abcissa $1$?",
    "options": [
      "$y = x$",
      "$y = 2x - 1$",
      "$y = -x + 2$",
      "$y = 1$"
    ],
    "correctIndex": 0,
    "explanation": "Para $x > 0$, $f'(x) = \\dfrac{(x-\\ln x) - x(1 - \\frac{1}{x})}{(x-\\ln x)^2} = \\dfrac{1 - \\ln x}{(x - \\ln x)^2}$. Logo $f'(1) = 1$ e $f(1) = 1$, pelo que a reta tangente é $y = x$."
  },
  {
    "id": 32,
    "topic": "1.ª Derivada (12.º ano)",
    "source": "Ficha 2 · Ex. 32 (Exame 2017)",
    "question": "Considere $f(x) = \\dfrac{\\ln x}{x}$ em $\\mathbb{R}^+$. Para um certo $k \\in \\mathbb{R}$, a função $g(x) = \\dfrac{k}{x} + f(x)$ tem um extremo relativo em $x = 1$. Qual é o valor de $k$?",
    "options": [
      "$1$",
      "$-1$",
      "$2$",
      "$0$"
    ],
    "correctIndex": 0,
    "explanation": "$g'(x) = -\\dfrac{k}{x^2} + \\dfrac{1 - \\ln x}{x^2} = \\dfrac{1 - k - \\ln x}{x^2}$. Como $g'(1) = 0$, vem $1 - k - 0 = 0 \\Leftrightarrow k = 1$ (e $g'$ muda de sinal em $x=1$)."
  },
  {
    "id": 33,
    "topic": "1.ª Derivada (12.º ano)",
    "source": "Ficha 2 · Ex. 38 (Exame 2015)",
    "question": "Considere a função $f(x) = a\\operatorname{sen} x$ em $\\mathbb{R}$. A reta $r$, tangente ao gráfico de $f$ no ponto de abcissa $\\dfrac{2\\pi}{3}$, tem inclinação $\\dfrac{\\pi}{6}$ radianos. Qual é o valor de $a$?",
    "options": [
      "$-\\dfrac{2\\sqrt{3}}{3}$",
      "$\\dfrac{2\\sqrt{3}}{3}$",
      "$-\\dfrac{\\sqrt{3}}{3}$",
      "$-\\sqrt{3}$"
    ],
    "correctIndex": 0,
    "explanation": "$f'\\left(\\dfrac{2\\pi}{3}\\right) = a\\cos\\left(\\dfrac{2\\pi}{3}\\right) = -\\dfrac{a}{2}$. Por outro lado, o declive é $\\operatorname{tg}\\left(\\dfrac{\\pi}{6}\\right) = \\dfrac{\\sqrt{3}}{3}$. Logo $-\\dfrac{a}{2} = \\dfrac{\\sqrt{3}}{3} \\Leftrightarrow a = -\\dfrac{2\\sqrt{3}}{3}$."
  },
  {
    "id": 34,
    "topic": "1.ª Derivada (12.º ano)",
    "source": "Ficha 2 · Ex. 39 (Exame 2015)",
    "question": "Para $x > 3$, uma função $f$ é definida por $f(x) = \\ln(x-3) - \\ln x$. Qual é a equação reduzida da reta tangente ao gráfico de $f$ no ponto de abcissa $4$?",
    "options": [
      "$y = \\dfrac{3}{4}x - \\ln 4 - 3$",
      "$y = \\dfrac{3}{4}x + \\ln 4 - 3$",
      "$y = \\dfrac{1}{4}x - \\ln 4 - 1$",
      "$y = \\dfrac{3}{4}x - 3$"
    ],
    "correctIndex": 0,
    "explanation": "$f'(x) = \\dfrac{1}{x-3} - \\dfrac{1}{x}$. Para $x=4$, $f'(4) = 1 - \\dfrac{1}{4} = \\dfrac{3}{4}$ e $f(4) = \\ln 1 - \\ln 4 = -\\ln 4$. Logo $y + \\ln 4 = \\dfrac{3}{4}(x - 4) \\Leftrightarrow y = \\dfrac{3}{4}x - \\ln 4 - 3$."
  },
  {
    "id": 35,
    "topic": "1.ª Derivada (12.º ano)",
    "source": "Ficha 2 · Ex. 43 (Exame 2014)",
    "question": "Para um certo $a > 0$, seja $f(x) = a + \\ln\\left(\\dfrac{a}{x}\\right)$ definida em $\\mathbb{R}^+$. Em qual das opções seguintes pode estar representada parte do gráfico de $f'$?",
    "options": [
      "<svg viewBox=\"0 0 195 135\" class=\"math-svg\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\"><line x1=\"14\" y1=\"67.5\" x2=\"183\" y2=\"67.5\" class=\"svg-axis\"/><polygon points=\"185,67.5 179,64.5 179,70.5\" class=\"svg-axis-arrow\"/><text x=\"185\" y=\"79.5\" class=\"svg-axis-label\">x</text><line x1=\"93.9\" y1=\"123\" x2=\"93.9\" y2=\"10\" class=\"svg-axis\"/><polygon points=\"93.9,8 90.9,14 96.9,14\" class=\"svg-axis-arrow\"/><text x=\"100.9\" y=\"15\" class=\"svg-axis-label\">y</text><text x=\"83.9\" y=\"79.5\" class=\"svg-tick-label\">O</text><path d=\"M 18.0 61.8 L 18.5 61.7 L 19.0 61.7 L 19.5 61.6 L 20.0 61.6 L 20.5 61.6 L 21.0 61.5 L 21.5 61.5 L 22.0 61.4 L 22.5 61.4 L 23.0 61.3 L 23.5 61.3 L 24.0 61.3 L 24.5 61.2 L 25.0 61.2 L 25.5 61.1 L 26.0 61.1 L 26.5 61.0 L 27.0 61.0 L 27.5 60.9 L 28.0 60.9 L 28.5 60.8 L 29.0 60.8 L 29.5 60.7 L 30.0 60.7 L 30.5 60.6 L 31.0 60.6 L 31.5 60.5 L 32.0 60.5 L 32.5 60.4 L 33.0 60.3 L 33.5 60.3 L 34.0 60.2 L 34.5 60.2 L 35.0 60.1 L 35.5 60.0 L 36.0 60.0 L 36.5 59.9 L 37.0 59.8 L 37.5 59.8 L 38.0 59.7 L 38.5 59.6 L 39.0 59.6 L 39.5 59.5 L 40.0 59.4 L 40.5 59.3 L 41.0 59.3 L 41.5 59.2 L 42.0 59.1 L 42.5 59.0 L 43.0 58.9 L 43.5 58.8 L 44.0 58.8 L 44.5 58.7 L 45.0 58.6 L 45.5 58.5 L 46.0 58.4 L 46.5 58.3 L 47.0 58.2 L 47.5 58.1 L 48.0 58.0 L 48.5 57.9 L 49.0 57.8 L 49.5 57.7 L 50.0 57.6 L 50.5 57.5 L 51.0 57.3 L 51.5 57.2 L 52.0 57.1 L 52.5 57.0 L 53.0 56.8 L 53.5 56.7 L 54.0 56.6 L 54.5 56.4 L 55.0 56.3 L 55.5 56.1 L 56.0 56.0 L 56.5 55.8 L 57.0 55.7 L 57.5 55.5 L 58.0 55.4 L 58.5 55.2 L 59.0 55.0 L 59.5 54.8 L 60.0 54.6 L 60.5 54.4 L 61.0 54.2 L 61.5 54.0 L 62.0 53.8 L 62.5 53.6 L 63.0 53.4 L 63.5 53.2 L 64.0 52.9 L 64.5 52.7 L 65.0 52.4 L 65.5 52.1 L 66.0 51.9 L 66.5 51.6 L 67.0 51.3 L 67.5 51.0 L 68.0 50.7 L 68.5 50.3 L 69.0 50.0 L 69.5 49.6 L 70.0 49.3 L 70.5 48.9 L 71.0 48.5 L 71.5 48.0 L 72.0 47.6 L 72.5 47.1 L 73.0 46.6 L 73.5 46.1 L 74.0 45.6 L 74.5 45.0 L 75.0 44.4 L 75.5 43.8 L 76.0 43.2 L 76.5 42.5 L 77.0 41.7 L 77.5 40.9 L 78.0 40.1 L 78.5 39.2 L 79.0 38.3 L 79.5 37.3 L 80.0 36.2 L 80.5 35.0 L 81.0 33.8 L 81.5 32.4 L 82.0 30.9 L 82.5 29.3 L 83.0 27.6 L 83.5 25.7 L 84.0 23.6 L 84.5 21.2 L 85.0 18.6 L 85.5 15.7 L 86.0 12.5 L 86.5 8.8 L 87.0 4.5\" class=\"svg-curve\" fill=\"none\"/></svg>",
      "<svg viewBox=\"0 0 195 135\" class=\"math-svg\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\"><line x1=\"14\" y1=\"67.5\" x2=\"183\" y2=\"67.5\" class=\"svg-axis\"/><polygon points=\"185,67.5 179,64.5 179,70.5\" class=\"svg-axis-arrow\"/><text x=\"185\" y=\"79.5\" class=\"svg-axis-label\">x</text><line x1=\"93.9\" y1=\"123\" x2=\"93.9\" y2=\"10\" class=\"svg-axis\"/><polygon points=\"93.9,8 90.9,14 96.9,14\" class=\"svg-axis-arrow\"/><text x=\"100.9\" y=\"15\" class=\"svg-axis-label\">y</text><text x=\"83.9\" y=\"79.5\" class=\"svg-tick-label\">O</text><path d=\"M 100.9 130.5 L 101.4 126.2 L 101.9 122.5 L 102.4 119.3 L 102.9 116.4 L 103.4 113.8 L 103.9 111.4 L 104.4 109.3 L 104.9 107.4 L 105.4 105.7 L 105.9 104.1 L 106.4 102.6 L 106.9 101.2 L 107.4 100.0 L 107.9 98.8 L 108.4 97.7 L 108.9 96.7 L 109.4 95.8 L 109.9 94.9 L 110.4 94.1 L 110.9 93.3 L 111.4 92.5 L 111.9 91.8 L 112.4 91.2 L 112.9 90.6 L 113.4 90.0 L 113.9 89.4 L 114.4 88.9 L 114.9 88.4 L 115.4 87.9 L 115.9 87.4 L 116.4 87.0 L 116.9 86.5 L 117.4 86.1 L 117.9 85.7 L 118.4 85.4 L 118.9 85.0 L 119.4 84.7 L 119.9 84.3 L 120.4 84.0 L 120.9 83.7 L 121.4 83.4 L 121.9 83.1 L 122.4 82.9 L 122.9 82.6 L 123.4 82.3 L 123.9 82.1 L 124.4 81.8 L 124.9 81.6 L 125.4 81.4 L 125.9 81.2 L 126.4 81.0 L 126.9 80.8 L 127.4 80.6 L 127.9 80.4 L 128.4 80.2 L 128.9 80.0 L 129.4 79.8 L 129.9 79.6 L 130.4 79.5 L 130.9 79.3 L 131.4 79.2 L 131.9 79.0 L 132.4 78.9 L 132.9 78.7 L 133.4 78.6 L 133.9 78.4 L 134.4 78.3 L 134.9 78.2 L 135.4 78.0 L 135.9 77.9 L 136.4 77.8 L 136.9 77.7 L 137.4 77.5 L 137.9 77.4 L 138.4 77.3 L 138.9 77.2 L 139.4 77.1 L 139.9 77.0 L 140.4 76.9 L 140.9 76.8 L 141.4 76.7 L 141.9 76.6 L 142.4 76.5 L 142.9 76.4 L 143.4 76.3 L 143.9 76.2 L 144.4 76.2 L 144.9 76.1 L 145.4 76.0 L 145.9 75.9 L 146.4 75.8 L 146.9 75.7 L 147.4 75.7 L 147.9 75.6 L 148.4 75.5 L 148.9 75.4 L 149.4 75.4 L 149.9 75.3 L 150.4 75.2 L 150.9 75.2 L 151.4 75.1 L 151.9 75.0 L 152.4 75.0 L 152.9 74.9 L 153.4 74.8 L 153.9 74.8 L 154.4 74.7 L 154.9 74.7 L 155.4 74.6 L 155.9 74.5 L 156.4 74.5 L 156.9 74.4 L 157.4 74.4 L 157.9 74.3 L 158.4 74.3 L 158.9 74.2 L 159.4 74.2 L 159.9 74.1 L 160.4 74.1 L 160.9 74.0 L 161.4 74.0 L 161.9 73.9 L 162.4 73.9 L 162.9 73.8 L 163.4 73.8 L 163.9 73.7 L 164.4 73.7 L 164.9 73.7 L 165.4 73.6 L 165.9 73.6 L 166.4 73.5 L 166.9 73.5 L 167.4 73.4 L 167.9 73.4 L 168.4 73.4 L 168.9 73.3 L 169.4 73.3 L 169.9 73.2\" class=\"svg-curve\" fill=\"none\"/></svg>",
      "<svg viewBox=\"0 0 195 135\" class=\"math-svg\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\"><line x1=\"14\" y1=\"67.5\" x2=\"183\" y2=\"67.5\" class=\"svg-axis\"/><polygon points=\"185,67.5 179,64.5 179,70.5\" class=\"svg-axis-arrow\"/><text x=\"185\" y=\"79.5\" class=\"svg-axis-label\">x</text><line x1=\"93.9\" y1=\"123\" x2=\"93.9\" y2=\"10\" class=\"svg-axis\"/><polygon points=\"93.9,8 90.9,14 96.9,14\" class=\"svg-axis-arrow\"/><text x=\"100.9\" y=\"15\" class=\"svg-axis-label\">y</text><text x=\"83.9\" y=\"79.5\" class=\"svg-tick-label\">O</text><line x1=\"93.9\" y1=\"52.8\" x2=\"169.9\" y2=\"52.8\" class=\"svg-dashed\"/><path d=\"M 99.9 126.4 L 100.4 120.6 L 100.9 115.7 L 101.4 111.5 L 101.9 107.8 L 102.4 104.5 L 102.9 101.6 L 103.4 99.1 L 103.9 96.7 L 104.4 94.6 L 104.9 92.7 L 105.4 91.0 L 105.9 89.4 L 106.4 87.9 L 106.9 86.5 L 107.4 85.3 L 107.9 84.1 L 108.4 83.0 L 108.9 82.0 L 109.4 81.1 L 109.9 80.2 L 110.4 79.3 L 110.9 78.6 L 111.4 77.8 L 111.9 77.1 L 112.4 76.5 L 112.9 75.8 L 113.4 75.2 L 113.9 74.7 L 114.4 74.1 L 114.9 73.6 L 115.4 73.1 L 115.9 72.7 L 116.4 72.2 L 116.9 71.8 L 117.4 71.4 L 117.9 71.0 L 118.4 70.6 L 118.9 70.3 L 119.4 69.9 L 119.9 69.6 L 120.4 69.3 L 120.9 69.0 L 121.4 68.7 L 121.9 68.4 L 122.4 68.1 L 122.9 67.9 L 123.4 67.6 L 123.9 67.4 L 124.4 67.1 L 124.9 66.9 L 125.4 66.7 L 125.9 66.5 L 126.4 66.2 L 126.9 66.0 L 127.4 65.8 L 127.9 65.6 L 128.4 65.5 L 128.9 65.3 L 129.4 65.1 L 129.9 64.9 L 130.4 64.8 L 130.9 64.6 L 131.4 64.4 L 131.9 64.3 L 132.4 64.1 L 132.9 64.0 L 133.4 63.9 L 133.9 63.7 L 134.4 63.6 L 134.9 63.4 L 135.4 63.3 L 135.9 63.2 L 136.4 63.1 L 136.9 63.0 L 137.4 62.8 L 137.9 62.7 L 138.4 62.6 L 138.9 62.5 L 139.4 62.4 L 139.9 62.3 L 140.4 62.2 L 140.9 62.1 L 141.4 62.0 L 141.9 61.9 L 142.4 61.8 L 142.9 61.7 L 143.4 61.6 L 143.9 61.5 L 144.4 61.4 L 144.9 61.4 L 145.4 61.3 L 145.9 61.2 L 146.4 61.1 L 146.9 61.0 L 147.4 61.0 L 147.9 60.9 L 148.4 60.8 L 148.9 60.7 L 149.4 60.7 L 149.9 60.6 L 150.4 60.5 L 150.9 60.5 L 151.4 60.4 L 151.9 60.3 L 152.4 60.3 L 152.9 60.2 L 153.4 60.1 L 153.9 60.1 L 154.4 60.0 L 154.9 59.9 L 155.4 59.9 L 155.9 59.8 L 156.4 59.8 L 156.9 59.7 L 157.4 59.7 L 157.9 59.6 L 158.4 59.6 L 158.9 59.5 L 159.4 59.5 L 159.9 59.4 L 160.4 59.4 L 160.9 59.3 L 161.4 59.3 L 161.9 59.2 L 162.4 59.2 L 162.9 59.1 L 163.4 59.1 L 163.9 59.0 L 164.4 59.0 L 164.9 58.9 L 165.4 58.9 L 165.9 58.9 L 166.4 58.8 L 166.9 58.8 L 167.4 58.7 L 167.9 58.7 L 168.4 58.6 L 168.9 58.6 L 169.4 58.6 L 169.9 58.5\" class=\"svg-curve\" fill=\"none\"/></svg>",
      "<svg viewBox=\"0 0 195 135\" class=\"math-svg\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\"><line x1=\"14\" y1=\"67.5\" x2=\"183\" y2=\"67.5\" class=\"svg-axis\"/><polygon points=\"185,67.5 179,64.5 179,70.5\" class=\"svg-axis-arrow\"/><text x=\"185\" y=\"79.5\" class=\"svg-axis-label\">x</text><line x1=\"93.9\" y1=\"123\" x2=\"93.9\" y2=\"10\" class=\"svg-axis\"/><polygon points=\"93.9,8 90.9,14 96.9,14\" class=\"svg-axis-arrow\"/><text x=\"100.9\" y=\"15\" class=\"svg-axis-label\">y</text><text x=\"83.9\" y=\"79.5\" class=\"svg-tick-label\">O</text><line x1=\"93.9\" y1=\"52.8\" x2=\"169.9\" y2=\"52.8\" class=\"svg-dashed\"/><path d=\"M 102.9 3.9 L 103.4 6.5 L 103.9 8.8 L 104.4 10.9 L 104.9 12.9 L 105.4 14.6 L 105.9 16.2 L 106.4 17.7 L 106.9 19.0 L 107.4 20.3 L 107.9 21.5 L 108.4 22.5 L 108.9 23.6 L 109.4 24.5 L 109.9 25.4 L 110.4 26.2 L 110.9 27.0 L 111.4 27.7 L 111.9 28.4 L 112.4 29.1 L 112.9 29.7 L 113.4 30.3 L 113.9 30.9 L 114.4 31.4 L 114.9 31.9 L 115.4 32.4 L 115.9 32.9 L 116.4 33.3 L 116.9 33.8 L 117.4 34.2 L 117.9 34.5 L 118.4 34.9 L 118.9 35.3 L 119.4 35.6 L 119.9 36.0 L 120.4 36.3 L 120.9 36.6 L 121.4 36.9 L 121.9 37.2 L 122.4 37.4 L 122.9 37.7 L 123.4 38.0 L 123.9 38.2 L 124.4 38.4 L 124.9 38.7 L 125.4 38.9 L 125.9 39.1 L 126.4 39.3 L 126.9 39.5 L 127.4 39.7 L 127.9 39.9 L 128.4 40.1 L 128.9 40.3 L 129.4 40.5 L 129.9 40.6 L 130.4 40.8 L 130.9 41.0 L 131.4 41.1 L 131.9 41.3 L 132.4 41.4 L 132.9 41.6 L 133.4 41.7 L 133.9 41.9 L 134.4 42.0 L 134.9 42.1 L 135.4 42.3 L 135.9 42.4 L 136.4 42.5 L 136.9 42.6 L 137.4 42.7 L 137.9 42.9 L 138.4 43.0 L 138.9 43.1 L 139.4 43.2 L 139.9 43.3 L 140.4 43.4 L 140.9 43.5 L 141.4 43.6 L 141.9 43.7 L 142.4 43.8 L 142.9 43.9 L 143.4 44.0 L 143.9 44.0 L 144.4 44.1 L 144.9 44.2 L 145.4 44.3 L 145.9 44.4 L 146.4 44.5 L 146.9 44.5 L 147.4 44.6 L 147.9 44.7 L 148.4 44.8 L 148.9 44.8 L 149.4 44.9 L 149.9 45.0 L 150.4 45.1 L 150.9 45.1 L 151.4 45.2 L 151.9 45.3 L 152.4 45.3 L 152.9 45.4 L 153.4 45.4 L 153.9 45.5 L 154.4 45.6 L 154.9 45.6 L 155.4 45.7 L 155.9 45.7 L 156.4 45.8 L 156.9 45.9 L 157.4 45.9 L 157.9 46.0 L 158.4 46.0 L 158.9 46.1 L 159.4 46.1 L 159.9 46.2 L 160.4 46.2 L 160.9 46.3 L 161.4 46.3 L 161.9 46.4 L 162.4 46.4 L 162.9 46.5 L 163.4 46.5 L 163.9 46.5 L 164.4 46.6 L 164.9 46.6 L 165.4 46.7 L 165.9 46.7 L 166.4 46.8 L 166.9 46.8 L 167.4 46.8 L 167.9 46.9 L 168.4 46.9 L 168.9 47.0 L 169.4 47.0 L 169.9 47.0\" class=\"svg-curve\" fill=\"none\"/></svg>"
    ],
    "correctIndex": 1,
    "explanation": "$f(x) = a + \\ln a - \\ln x$, pelo que $f'(x) = -\\dfrac{1}{x}$ para $x \\in \\mathbb{R}^+$. O gráfico está apenas no 4.º quadrante, crescendo assintoticamente para $0$ quando $x \\to +\\infty$."
  },
  {
    "id": 36,
    "topic": "1.ª Derivada (12.º ano)",
    "source": "Ficha 2 · Ex. 48 (Exame 2013)",
    "question": "Considere, para $a > 1$, as funções $f(x) = a^x$ e $g(x) = a^{-x}$ de domínio $\\mathbb{R}$. Considere as afirmações:\nI) Os gráficos de $f$ e $g$ não se intersetam.\nII) As funções $f$ e $g$ são monótonas crescentes.\nIII) $f'(-1) - g'(1) = \\dfrac{2\\ln a}{a}$.\nQual das opções é correta?",
    "options": [
      "II e III são verdadeiras.",
      "I é falsa e III é verdadeira.",
      "I é verdadeira e III é falsa.",
      "II e III são falsas."
    ],
    "correctIndex": 1,
    "explanation": "Os gráficos intersetam-se em $(0, 1)$, logo I é falsa. $g$ é decrescente (II é falsa). Como $f'(x) = a^x\\ln a$ e $g'(x) = -a^{-x}\\ln a$, temos $f'(-1) - g'(1) = \\dfrac{\\ln a}{a} - \\left(-\\dfrac{\\ln a}{a}\\right) = \\dfrac{2\\ln a}{a}$, logo III é verdadeira."
  },
  {
    "id": 37,
    "topic": "1.ª Derivada (12.º ano)",
    "source": "Ficha 2 · Ex. 50 (TI 12.º 2013)",
    "question": "Seja $f$ a função de domínio $\\mathbb{R}^+$ definida por $f(x) = x^a + a^2\\ln x$ ($a > 1$), e $r$ a reta tangente ao gráfico de $f$ no ponto de abcissa $a$. Qual é o declive da reta $r$?",
    "options": [
      "$a^{a-1} + a^2$",
      "$a^a + a^2$",
      "$a^{a-1} + a$",
      "$a^a + a$"
    ],
    "correctIndex": 3,
    "explanation": "$f'(x) = ax^{a-1} + \\dfrac{a^2}{x}$. Logo $f'(a) = a\\cdot a^{a-1} + \\dfrac{a^2}{a} = a^a + a$."
  },
  {
    "id": 38,
    "topic": "1.ª Derivada (12.º ano)",
    "source": "Ficha 2 · Ex. 52 (Exame 2012)",
    "question": "Seja $f(x) = \\ln\\left(\\dfrac{x}{3} + 2\\right)$ de domínio $]-6, +\\infty[$. A reta $r$, tangente ao gráfico de $f$ no ponto de abcissa $a$, tem inclinação $\\dfrac{\\pi}{4}$ radianos. Qual é o valor de $a$?",
    "options": [
      "$-4$",
      "$-\\dfrac{9}{2}$",
      "$-\\dfrac{11}{2}$",
      "$-5$"
    ],
    "correctIndex": 3,
    "explanation": "$f'(x) = \\dfrac{1/3}{\\frac{x}{3} + 2} = \\dfrac{1}{x + 6}$. Como a inclinação é $\\dfrac{\\pi}{4}$, $f'(a) = \\operatorname{tg}\\left(\\dfrac{\\pi}{4}\\right) = 1$, logo $\\dfrac{1}{a+6} = 1 \\Leftrightarrow a = -5$."
  },
  {
    "id": 39,
    "topic": "1.ª Derivada (12.º ano)",
    "source": "Ficha 2 · Ex. 68 (Exame 2009)",
    "question": "Seja a função $f$, de domínio $\\mathbb{R}$, definida por $f(x) = \\operatorname{sen}(2x)$. Qual é o declive da reta tangente ao gráfico de $f$ no ponto de abcissa $\\dfrac{\\pi}{8}$?",
    "options": [
      "$\\sqrt{2}$",
      "$\\dfrac{\\sqrt{3}}{2}$",
      "$\\dfrac{\\sqrt{2}}{2}$",
      "$\\dfrac{1}{2}$"
    ],
    "correctIndex": 0,
    "explanation": "$f'(x) = 2\\cos(2x)$, pelo que $f'\\left(\\dfrac{\\pi}{8}\\right) = 2\\cos\\left(\\dfrac{\\pi}{4}\\right) = 2 \\cdot \\dfrac{\\sqrt{2}}{2} = \\sqrt{2}$."
  },
  {
    "id": 40,
    "topic": "1.ª Derivada (12.º ano)",
    "source": "Ficha 2 · Ex. 85 (Exame 2005)",
    "question": "Na figura está representada parte do gráfico de $f(x) = e^{ax} + 1$ ($a > 0$) e a reta $r$, tangente ao gráfico no ponto em que este interseta o eixo $Oy$, que interseta o eixo $Ox$ na abcissa $-6$. Qual é o valor de $a$?",
    "svg": "<svg viewBox=\"0 0 240 180\" class=\"math-svg\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\"><line x1=\"14\" y1=\"137.1\" x2=\"228\" y2=\"137.1\" class=\"svg-axis\"/><polygon points=\"230,137.1 224,134.1 224,140.1\" class=\"svg-axis-arrow\"/><text x=\"230\" y=\"149.1\" class=\"svg-axis-label\">x</text><line x1=\"146.8\" y1=\"168\" x2=\"146.8\" y2=\"10\" class=\"svg-axis\"/><polygon points=\"146.8,8 143.8,14 149.8,14\" class=\"svg-axis-arrow\"/><text x=\"153.8\" y=\"15\" class=\"svg-axis-label\">y</text><text x=\"136.8\" y=\"149.1\" class=\"svg-tick-label\">O</text><line x1=\"39.5\" y1=\"134.1\" x2=\"39.5\" y2=\"140.1\" class=\"svg-axis\"/><text x=\"39.5\" y=\"150.1\" text-anchor=\"middle\" class=\"svg-tick-label\">-6</text><line x1=\"21.6\" y1=\"146.1\" x2=\"218.4\" y2=\"47.4\" class=\"svg-line-sec\"/><path d=\"M 48.4 105.9 L 49.5 105.8 L 50.6 105.7 L 51.7 105.6 L 52.8 105.5 L 53.9 105.4 L 54.9 105.3 L 56.0 105.2 L 57.1 105.1 L 58.2 105.0 L 59.3 104.9 L 60.4 104.8 L 61.5 104.7 L 62.5 104.6 L 63.6 104.5 L 64.7 104.4 L 65.8 104.2 L 66.9 104.1 L 68.0 104.0 L 69.1 103.9 L 70.2 103.7 L 71.2 103.6 L 72.3 103.5 L 73.4 103.3 L 74.5 103.2 L 75.6 103.0 L 76.7 102.9 L 77.8 102.8 L 78.8 102.6 L 79.9 102.4 L 81.0 102.3 L 82.1 102.1 L 83.2 102.0 L 84.3 101.8 L 85.4 101.6 L 86.4 101.4 L 87.5 101.3 L 88.6 101.1 L 89.7 100.9 L 90.8 100.7 L 91.9 100.5 L 93.0 100.3 L 94.1 100.1 L 95.1 99.9 L 96.2 99.7 L 97.3 99.5 L 98.4 99.3 L 99.5 99.0 L 100.6 98.8 L 101.7 98.6 L 102.7 98.3 L 103.8 98.1 L 104.9 97.9 L 106.0 97.6 L 107.1 97.3 L 108.2 97.1 L 109.3 96.8 L 110.3 96.5 L 111.4 96.3 L 112.5 96.0 L 113.6 95.7 L 114.7 95.4 L 115.8 95.1 L 116.9 94.8 L 118.0 94.5 L 119.0 94.1 L 120.1 93.8 L 121.2 93.5 L 122.3 93.1 L 123.4 92.8 L 124.5 92.4 L 125.6 92.1 L 126.6 91.7 L 127.7 91.3 L 128.8 90.9 L 129.9 90.6 L 131.0 90.2 L 132.1 89.7 L 133.2 89.3 L 134.3 88.9 L 135.3 88.5 L 136.4 88.0 L 137.5 87.6 L 138.6 87.1 L 139.7 86.6 L 140.8 86.2 L 141.9 85.7 L 142.9 85.2 L 144.0 84.6 L 145.1 84.1 L 146.2 83.6 L 147.3 83.0 L 148.4 82.5 L 149.5 81.9 L 150.5 81.3 L 151.6 80.8 L 152.7 80.2 L 153.8 79.5 L 154.9 78.9 L 156.0 78.3 L 157.1 77.6 L 158.2 77.0 L 159.2 76.3 L 160.3 75.6 L 161.4 74.9 L 162.5 74.2 L 163.6 73.4 L 164.7 72.7 L 165.8 71.9 L 166.8 71.1 L 167.9 70.3 L 169.0 69.5 L 170.1 68.7 L 171.2 67.8 L 172.3 67.0 L 173.4 66.1 L 174.5 65.2 L 175.5 64.3 L 176.6 63.3 L 177.7 62.4 L 178.8 61.4 L 179.9 60.4 L 181.0 59.4 L 182.1 58.3 L 183.1 57.3 L 184.2 56.2 L 185.3 55.1 L 186.4 54.0 L 187.5 52.8 L 188.6 51.6 L 189.7 50.4 L 190.7 49.2 L 191.8 48.0 L 192.9 46.7 L 194.0 45.4 L 195.1 44.1 L 196.2 42.7 L 197.3 41.3 L 198.4 39.9 L 199.4 38.5 L 200.5 37.0\" class=\"svg-curve\" fill=\"none\"/><circle cx=\"39.5\" cy=\"137.1\" r=\"3.4\" class=\"svg-point\"/><circle cx=\"146.8\" cy=\"83.3\" r=\"3.4\" class=\"svg-point\"/><text x=\"184.4\" y=\"40.2\" class=\"svg-func-label\">f</text><text x=\"204.1\" y=\"67.1\" class=\"svg-func-label\">r</text></svg>",
    "options": [
      "$\\dfrac{1}{2}$",
      "$\\dfrac{1}{3}$",
      "$\\dfrac{2}{3}$",
      "$\\dfrac{3}{2}$"
    ],
    "correctIndex": 1,
    "explanation": "O ponto de tangência é $(0, f(0)) = (0, 2)$. A reta $r$ passa por $(-6, 0)$ e $(0, 2)$, logo o seu declive é $m = \\dfrac{2-0}{0-(-6)} = \\dfrac{1}{3}$. Como $f'(0) = ae^0 = a$, temos $a = \\dfrac{1}{3}$."
  },
  {
    "id": 41,
    "topic": "2.ª Derivada (12.º ano)",
    "source": "Ficha 3 · Ex. 2 (Exame 2026)",
    "question": "Seja $f$ uma função de domínio $\\mathbb{R}^+$ cuja derivada é $f'(x) = \\dfrac{1 + 2\\ln x}{x}$. Qual é a abcissa do ponto de inflexão de $f$ e onde tem concavidade voltada para cima?",
    "options": [
      "Ponto de inflexão em $x = \\sqrt{e}$; concavidade voltada para cima em $]0, \\sqrt{e}]$",
      "Ponto de inflexão em $x = \\sqrt{e}$; concavidade voltada para cima em $[\\sqrt{e}, +\\infty[$",
      "Ponto de inflexão em $x = e$; concavidade voltada para cima em $]0, e]$",
      "Ponto de inflexão em $x = \\dfrac{1}{\\sqrt{e}}$; concavidade voltada para cima em $\\left]0, \\dfrac{1}{\\sqrt{e}}\\right]$"
    ],
    "correctIndex": 0,
    "explanation": "$f''(x) = \\dfrac{\\frac{2}{x}x - (1+2\\ln x)}{x^2} = \\dfrac{1 - 2\\ln x}{x^2}$. Anula-se em $\\ln x = \\dfrac{1}{2} \\Leftrightarrow x = \\sqrt{e}$, sendo positiva em $]0, \\sqrt{e}[$ (concavidade para cima) e negativa em $]\\sqrt{e}, +\\infty[$."
  },
  {
    "id": 42,
    "topic": "2.ª Derivada (12.º ano)",
    "source": "Ficha 3 · Ex. 7 (Exame 2023)",
    "question": "Seja $f$ uma função diferenciável em $\\mathbb{R}$ tal que $f'(x) = -2xe^{1-x^2}$. Em que intervalo(s) tem o gráfico de $f$ concavidade voltada para baixo?",
    "options": [
      "$\\left[-\\dfrac{\\sqrt{2}}{2}, \\dfrac{\\sqrt{2}}{2}\\right]$",
      "$\\left]-\\infty, -\\dfrac{\\sqrt{2}}{2}\\right]$ e $\\left[\\dfrac{\\sqrt{2}}{2}, +\\infty\\right[$",
      "$]-\\infty, 0]$",
      "$[-1, 1]$"
    ],
    "correctIndex": 0,
    "explanation": "$f''(x) = e^{1-x^2}(-2 + 4x^2)$. Como $e^{1-x^2} > 0$, $f''(x) \\le 0 \\Leftrightarrow 4x^2 - 2 \\le 0 \\Leftrightarrow x^2 \\le \\dfrac{1}{2} \\Leftrightarrow x \\in \\left[-\\dfrac{\\sqrt{2}}{2}, \\dfrac{\\sqrt{2}}{2}\\right]$."
  },
  {
    "id": 43,
    "topic": "2.ª Derivada (12.º ano)",
    "source": "Ficha 3 · Ex. 10 (Exame 2020)",
    "question": "Seja $f$ uma função de domínio $]0, +\\infty[$ com $f'(x) = \\dfrac{2 + \\ln x}{x}$. Qual é a abcissa do ponto de inflexão do gráfico de $f$?",
    "options": [
      "$\\dfrac{1}{e}$",
      "$e$",
      "$\\dfrac{1}{e^2}$",
      "$e^2$"
    ],
    "correctIndex": 0,
    "explanation": "$f''(x) = \\dfrac{1 - (2 + \\ln x)}{x^2} = \\dfrac{-1 - \\ln x}{x^2}$. Muda de sinal no único zero $\\ln x = -1 \\Leftrightarrow x = \\dfrac{1}{e}$."
  },
  {
    "id": 44,
    "topic": "2.ª Derivada (12.º ano)",
    "source": "Ficha 3 · Ex. 11 (Exame 2018)",
    "question": "Considere a função $f$, de domínio $\\mathbb{R}^+$, definida por $f(x) = x^3 + 6\\ln x$. Quais são as coordenadas do ponto de inflexão do gráfico de $f$?",
    "options": [
      "$(1, 1)$",
      "$(1, 7)$",
      "$(2, 8 + 6\\ln 2)$",
      "$(e, e^3 + 6)$"
    ],
    "correctIndex": 0,
    "explanation": "$f'(x) = 3x^2 + \\dfrac{6}{x}$ e $f''(x) = 6x - \\dfrac{6}{x^2} = \\dfrac{6(x^3-1)}{x^2}$. Muda de sinal em $x = 1$, com $f(1) = 1^3 + 6\\ln 1 = 1$. Ponto de inflexão: $(1, 1)$."
  },
  {
    "id": 45,
    "topic": "2.ª Derivada (12.º ano)",
    "source": "Ficha 3 · Ex. 12 (Exame 2017)",
    "question": "Na figura está representada parte de uma função polinomial $f$ do 3.º grau, com máximo relativo em $x=-2$, mínimo relativo em $x=2$ e ponto de inflexão na origem. Qual é o conjunto solução da condição $f'(x) \\times f''(x) \\ge 0$?",
    "svg": "<svg viewBox=\"0 0 240 180\" class=\"math-svg\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\"><line x1=\"14\" y1=\"90.0\" x2=\"228\" y2=\"90.0\" class=\"svg-axis\"/><polygon points=\"230,90.0 224,87.0 224,93.0\" class=\"svg-axis-arrow\"/><text x=\"230\" y=\"102.0\" class=\"svg-axis-label\">x</text><line x1=\"120.0\" y1=\"168\" x2=\"120.0\" y2=\"10\" class=\"svg-axis\"/><polygon points=\"120.0,8 117.0,14 123.0,14\" class=\"svg-axis-arrow\"/><text x=\"127.0\" y=\"15\" class=\"svg-axis-label\">y</text><text x=\"110.0\" y=\"102.0\" class=\"svg-tick-label\">O</text><line x1=\"74.7\" y1=\"87.0\" x2=\"74.7\" y2=\"93.0\" class=\"svg-axis\"/><text x=\"74.7\" y=\"103.0\" text-anchor=\"middle\" class=\"svg-tick-label\">-2</text><line x1=\"165.3\" y1=\"87.0\" x2=\"165.3\" y2=\"93.0\" class=\"svg-axis\"/><text x=\"165.3\" y=\"103.0\" text-anchor=\"middle\" class=\"svg-tick-label\">2</text><line x1=\"74.7\" y1=\"90.0\" x2=\"74.7\" y2=\"39.3\" class=\"svg-dashed\"/><line x1=\"165.3\" y1=\"90.0\" x2=\"165.3\" y2=\"140.7\" class=\"svg-dashed\"/><path d=\"M 29.3 140.7 L 30.6 134.3 L 31.9 128.2 L 33.2 122.3 L 34.5 116.6 L 35.8 111.2 L 37.1 105.9 L 38.4 101.0 L 39.7 96.2 L 41.0 91.7 L 42.3 87.3 L 43.6 83.2 L 44.9 79.3 L 46.2 75.6 L 47.5 72.1 L 48.8 68.8 L 50.1 65.7 L 51.4 62.8 L 52.6 60.1 L 53.9 57.6 L 55.2 55.2 L 56.5 53.1 L 57.8 51.1 L 59.1 49.2 L 60.4 47.6 L 61.7 46.1 L 63.0 44.7 L 64.3 43.5 L 65.6 42.5 L 66.9 41.6 L 68.2 40.9 L 69.5 40.3 L 70.8 39.8 L 72.1 39.5 L 73.4 39.3 L 74.7 39.3 L 76.0 39.3 L 77.3 39.5 L 78.6 39.8 L 79.8 40.2 L 81.1 40.7 L 82.4 41.4 L 83.7 42.1 L 85.0 42.9 L 86.3 43.9 L 87.6 44.9 L 88.9 46.0 L 90.2 47.2 L 91.5 48.5 L 92.8 49.8 L 94.1 51.2 L 95.4 52.7 L 96.7 54.3 L 98.0 55.9 L 99.3 57.6 L 100.6 59.4 L 101.9 61.2 L 103.2 63.0 L 104.5 64.9 L 105.8 66.9 L 107.0 68.8 L 108.3 70.9 L 109.6 72.9 L 110.9 75.0 L 112.2 77.1 L 113.5 79.2 L 114.8 81.3 L 116.1 83.5 L 117.4 85.7 L 118.7 87.8 L 120.0 90.0 L 121.3 92.2 L 122.6 94.3 L 123.9 96.5 L 125.2 98.7 L 126.5 100.8 L 127.8 102.9 L 129.1 105.0 L 130.4 107.1 L 131.7 109.1 L 133.0 111.2 L 134.2 113.1 L 135.5 115.1 L 136.8 117.0 L 138.1 118.8 L 139.4 120.6 L 140.7 122.4 L 142.0 124.1 L 143.3 125.7 L 144.6 127.3 L 145.9 128.8 L 147.2 130.2 L 148.5 131.5 L 149.8 132.8 L 151.1 134.0 L 152.4 135.1 L 153.7 136.1 L 155.0 137.1 L 156.3 137.9 L 157.6 138.6 L 158.9 139.3 L 160.2 139.8 L 161.4 140.2 L 162.7 140.5 L 164.0 140.7 L 165.3 140.7 L 166.6 140.7 L 167.9 140.5 L 169.2 140.2 L 170.5 139.7 L 171.8 139.1 L 173.1 138.4 L 174.4 137.5 L 175.7 136.5 L 177.0 135.3 L 178.3 133.9 L 179.6 132.4 L 180.9 130.8 L 182.2 128.9 L 183.5 126.9 L 184.8 124.8 L 186.1 122.4 L 187.4 119.9 L 188.6 117.2 L 189.9 114.3 L 191.2 111.2 L 192.5 107.9 L 193.8 104.4 L 195.1 100.7 L 196.4 96.8 L 197.7 92.7 L 199.0 88.3 L 200.3 83.8 L 201.6 79.0 L 202.9 74.1 L 204.2 68.8 L 205.5 63.4 L 206.8 57.7 L 208.1 51.8 L 209.4 45.7 L 210.7 39.3\" class=\"svg-curve\" fill=\"none\"/><text x=\"203.9\" y=\"37.1\" class=\"svg-func-label\">f</text></svg>",
    "options": [
      "$[-2, 0] \\cup [2, +\\infty[$",
      "$]-\\infty, -2] \\cup [0, 2]$",
      "$]-\\infty, 0] \\cup [2, +\\infty[$",
      "$]-\\infty, -2] \\cup [0, +\\infty[$"
    ],
    "correctIndex": 0,
    "explanation": "$f'(x)$ é positiva em $]-\\infty,-2[ \\cup ]2,+\\infty[$ e negativa em $]-2,2[$. $f''(x)$ é negativa em $]-\\infty,0[$ e positiva em $]0,+\\infty[$. O produto $f'(x)f''(x) \\ge 0$ quando têm o mesmo sinal ou algum se anula, ou seja, em $[-2, 0] \\cup [2, +\\infty[$."
  },
  {
    "id": 46,
    "topic": "2.ª Derivada (12.º ano)",
    "source": "Ficha 3 · Ex. 14 (Exame 2017)",
    "question": "Seja $f$ uma função de domínio $\\mathbb{R}$ cuja segunda derivada $f''$ tem o seguinte quadro de sinais:\n- $f''(x) < 0$ em $]-\\infty, -10[$ e em $]0, 10[$\n- $f''(x) > 0$ em $]-10, 0[$ e em $]10, +\\infty[$\nSeja $g(x) = -f(x-5)$. Em qual dos intervalos seguintes o gráfico de $g$ tem concavidade voltada para baixo?",
    "options": [
      "$]-15, -5[$",
      "$]0, 10[$",
      "$]-5, 5[$",
      "$]5, 15[$"
    ],
    "correctIndex": 2,
    "explanation": "$g''(x) = -f''(x-5) < 0 \\Leftrightarrow f''(x-5) > 0 \\Leftrightarrow x-5 \\in ]-10, 0[ \\cup ]10, +\\infty[ \\Leftrightarrow x \\in ]-5, 5[ \\cup ]15, +\\infty[$. Logo em $]-5, 5[$."
  },
  {
    "id": 47,
    "topic": "2.ª Derivada (12.º ano)",
    "source": "Ficha 3 · Ex. 15 (Exame 2017)",
    "question": "Na figura está representada parte do gráfico de uma função polinomial $f$, cujo único ponto de inflexão tem abcissa $0$. Qual das afirmações seguintes é verdadeira?",
    "svg": "<svg viewBox=\"0 0 240 180\" class=\"math-svg\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\"><line x1=\"14\" y1=\"94.9\" x2=\"228\" y2=\"94.9\" class=\"svg-axis\"/><polygon points=\"230,94.9 224,91.9 224,97.9\" class=\"svg-axis-arrow\"/><text x=\"230\" y=\"106.9\" class=\"svg-axis-label\">x</text><line x1=\"120.0\" y1=\"168\" x2=\"120.0\" y2=\"10\" class=\"svg-axis\"/><polygon points=\"120.0,8 117.0,14 123.0,14\" class=\"svg-axis-arrow\"/><text x=\"127.0\" y=\"15\" class=\"svg-axis-label\">y</text><text x=\"110.0\" y=\"106.9\" class=\"svg-tick-label\">O</text><path d=\"M 30.8 144.5 L 32.0 139.8 L 33.3 135.4 L 34.6 131.1 L 35.9 126.9 L 37.1 122.9 L 38.4 119.1 L 39.7 115.4 L 41.0 111.8 L 42.2 108.4 L 43.5 105.2 L 44.8 102.1 L 46.1 99.1 L 47.3 96.3 L 48.6 93.6 L 49.9 91.0 L 51.2 88.6 L 52.4 86.3 L 53.7 84.1 L 55.0 82.1 L 56.3 80.1 L 57.5 78.3 L 58.8 76.6 L 60.1 75.0 L 61.4 73.6 L 62.6 72.2 L 63.9 70.9 L 65.2 69.8 L 66.5 68.7 L 67.7 67.8 L 69.0 66.9 L 70.3 66.1 L 71.6 65.5 L 72.8 64.9 L 74.1 64.4 L 75.4 64.0 L 76.7 63.7 L 77.9 63.4 L 79.2 63.3 L 80.5 63.2 L 81.8 63.2 L 83.0 63.2 L 84.3 63.3 L 85.6 63.5 L 86.9 63.8 L 88.1 64.1 L 89.4 64.5 L 90.7 64.9 L 92.0 65.4 L 93.2 65.9 L 94.5 66.5 L 95.8 67.2 L 97.1 67.8 L 98.3 68.6 L 99.6 69.3 L 100.9 70.1 L 102.1 71.0 L 103.4 71.8 L 104.7 72.7 L 106.0 73.7 L 107.2 74.6 L 108.5 75.6 L 109.8 76.6 L 111.1 77.6 L 112.4 78.6 L 113.6 79.7 L 114.9 80.8 L 116.2 81.8 L 117.5 82.9 L 118.7 84.0 L 120.0 85.1 L 121.3 86.2 L 122.5 87.2 L 123.8 88.3 L 125.1 89.4 L 126.4 90.4 L 127.6 91.5 L 128.9 92.5 L 130.2 93.5 L 131.5 94.5 L 132.8 95.5 L 134.0 96.5 L 135.3 97.4 L 136.6 98.3 L 137.9 99.2 L 139.1 100.0 L 140.4 100.8 L 141.7 101.6 L 142.9 102.3 L 144.2 103.0 L 145.5 103.6 L 146.8 104.2 L 148.0 104.7 L 149.3 105.2 L 150.6 105.7 L 151.9 106.0 L 153.2 106.3 L 154.4 106.6 L 155.7 106.8 L 157.0 106.9 L 158.2 107.0 L 159.5 107.0 L 160.8 106.9 L 162.1 106.7 L 163.3 106.5 L 164.6 106.1 L 165.9 105.7 L 167.2 105.2 L 168.4 104.7 L 169.7 104.0 L 171.0 103.2 L 172.3 102.4 L 173.5 101.4 L 174.8 100.4 L 176.1 99.2 L 177.4 97.9 L 178.7 96.6 L 179.9 95.1 L 181.2 93.5 L 182.5 91.8 L 183.8 90.0 L 185.0 88.1 L 186.3 86.0 L 187.6 83.8 L 188.8 81.5 L 190.1 79.1 L 191.4 76.5 L 192.7 73.8 L 194.0 71.0 L 195.2 68.0 L 196.5 64.9 L 197.8 61.7 L 199.0 58.3 L 200.3 54.8 L 201.6 51.1 L 202.9 47.2 L 204.2 43.2 L 205.4 39.1 L 206.7 34.8 L 208.0 30.3 L 209.2 25.7\" class=\"svg-curve\" fill=\"none\"/><text x=\"190.1\" y=\"33.3\" class=\"svg-func-label\">f</text></svg>",
    "options": [
      "$f''(1) + f''(2) < 0$",
      "$f''(-2) + f''(-1) > 0$",
      "$f''(-1) \\times f''(-2) < 0$",
      "$f''(1) \\times f''(2) > 0$"
    ],
    "correctIndex": 3,
    "explanation": "Para $x > 0$, a concavidade está voltada para cima, pelo que $f''(1) > 0$ e $f''(2) > 0$. Logo $f''(1) \\times f''(2) > 0$."
  },
  {
    "id": 48,
    "topic": "2.ª Derivada (12.º ano)",
    "source": "Ficha 3 · Ex. 17 (Exame 2015)",
    "question": "Na figura está representada parte do gráfico de uma função polinomial $f$. Em qual das opções seguintes pode estar representada parte do gráfico da função $f''$, segunda derivada de $f$?",
    "svg": "<svg viewBox=\"0 0 240 180\" class=\"math-svg\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\"><line x1=\"14\" y1=\"103.7\" x2=\"228\" y2=\"103.7\" class=\"svg-axis\"/><polygon points=\"230,103.7 224,100.7 224,106.7\" class=\"svg-axis-arrow\"/><text x=\"230\" y=\"115.7\" class=\"svg-axis-label\">x</text><line x1=\"120.0\" y1=\"168\" x2=\"120.0\" y2=\"10\" class=\"svg-axis\"/><polygon points=\"120.0,8 117.0,14 123.0,14\" class=\"svg-axis-arrow\"/><text x=\"127.0\" y=\"15\" class=\"svg-axis-label\">y</text><text x=\"110.0\" y=\"115.7\" class=\"svg-tick-label\">O</text><path d=\"M 39.9 130.2 L 41.0 126.6 L 42.1 123.1 L 43.3 119.7 L 44.4 116.4 L 45.6 113.3 L 46.7 110.3 L 47.9 107.3 L 49.0 104.5 L 50.2 101.9 L 51.3 99.3 L 52.5 96.8 L 53.6 94.4 L 54.7 92.2 L 55.9 90.0 L 57.0 87.9 L 58.2 86.0 L 59.3 84.1 L 60.5 82.3 L 61.6 80.7 L 62.8 79.1 L 63.9 77.6 L 65.0 76.2 L 66.2 74.8 L 67.3 73.6 L 68.5 72.4 L 69.6 71.3 L 70.8 70.3 L 71.9 69.4 L 73.1 68.6 L 74.2 67.8 L 75.3 67.1 L 76.5 66.5 L 77.6 65.9 L 78.8 65.4 L 79.9 64.9 L 81.1 64.6 L 82.2 64.3 L 83.4 64.0 L 84.5 63.8 L 85.7 63.7 L 86.8 63.6 L 87.9 63.5 L 89.1 63.6 L 90.2 63.6 L 91.4 63.7 L 92.5 63.9 L 93.7 64.1 L 94.8 64.3 L 96.0 64.6 L 97.1 64.9 L 98.2 65.2 L 99.4 65.6 L 100.5 66.0 L 101.7 66.5 L 102.8 67.0 L 104.0 67.5 L 105.1 68.0 L 106.3 68.5 L 107.4 69.1 L 108.6 69.7 L 109.7 70.3 L 110.8 70.9 L 112.0 71.6 L 113.1 72.2 L 114.3 72.9 L 115.4 73.6 L 116.6 74.2 L 117.7 74.9 L 118.9 75.6 L 120.0 76.3 L 121.1 77.0 L 122.3 77.7 L 123.4 78.4 L 124.6 79.0 L 125.7 79.7 L 126.9 80.4 L 128.0 81.0 L 129.2 81.7 L 130.3 82.3 L 131.4 82.9 L 132.6 83.5 L 133.7 84.1 L 134.9 84.6 L 136.0 85.1 L 137.2 85.6 L 138.3 86.1 L 139.5 86.5 L 140.6 87.0 L 141.8 87.3 L 142.9 87.7 L 144.0 88.0 L 145.2 88.3 L 146.3 88.5 L 147.5 88.7 L 148.6 88.9 L 149.8 89.0 L 150.9 89.0 L 152.1 89.1 L 153.2 89.0 L 154.3 88.9 L 155.5 88.8 L 156.6 88.6 L 157.8 88.3 L 158.9 88.0 L 160.1 87.6 L 161.2 87.2 L 162.4 86.7 L 163.5 86.1 L 164.7 85.5 L 165.8 84.8 L 166.9 84.0 L 168.1 83.2 L 169.2 82.3 L 170.4 81.2 L 171.5 80.2 L 172.7 79.0 L 173.8 77.8 L 175.0 76.4 L 176.1 75.0 L 177.2 73.5 L 178.4 71.9 L 179.5 70.3 L 180.7 68.5 L 181.8 66.6 L 183.0 64.7 L 184.1 62.6 L 185.3 60.4 L 186.4 58.2 L 187.5 55.8 L 188.7 53.3 L 189.8 50.7 L 191.0 48.0 L 192.1 45.2 L 193.3 42.3 L 194.4 39.3 L 195.6 36.2 L 196.7 32.9 L 197.9 29.5 L 199.0 26.0 L 200.1 22.4\" class=\"svg-curve\" fill=\"none\"/><text x=\"181.9\" y=\"35.2\" class=\"svg-func-label\">f</text></svg>",
    "options": [
      "<svg viewBox=\"0 0 190 135\" class=\"math-svg\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\"><line x1=\"14\" y1=\"67.5\" x2=\"178\" y2=\"67.5\" class=\"svg-axis\"/><polygon points=\"180,67.5 174,64.5 174,70.5\" class=\"svg-axis-arrow\"/><text x=\"180\" y=\"79.5\" class=\"svg-axis-label\">x</text><line x1=\"95.0\" y1=\"123\" x2=\"95.0\" y2=\"10\" class=\"svg-axis\"/><polygon points=\"95.0,8 92.0,14 98.0,14\" class=\"svg-axis-arrow\"/><text x=\"102.0\" y=\"15\" class=\"svg-axis-label\">y</text><text x=\"85.0\" y=\"79.5\" class=\"svg-tick-label\">O</text><path d=\"M 26.2 5.4 L 27.2 7.7 L 28.2 10.0 L 29.2 12.2 L 30.2 14.4 L 31.2 16.5 L 32.1 18.6 L 33.1 20.7 L 34.1 22.8 L 35.1 24.8 L 36.1 26.8 L 37.1 28.7 L 38.0 30.6 L 39.0 32.5 L 40.0 34.4 L 41.0 36.2 L 42.0 38.0 L 42.9 39.8 L 43.9 41.5 L 44.9 43.2 L 45.9 44.8 L 46.9 46.5 L 47.9 48.1 L 48.8 49.6 L 49.8 51.1 L 50.8 52.6 L 51.8 54.1 L 52.8 55.5 L 53.8 56.9 L 54.7 58.3 L 55.7 59.6 L 56.7 60.9 L 57.7 62.2 L 58.7 63.4 L 59.6 64.6 L 60.6 65.8 L 61.6 66.9 L 62.6 68.0 L 63.6 69.1 L 64.6 70.1 L 65.5 71.1 L 66.5 72.1 L 67.5 73.0 L 68.5 73.9 L 69.5 74.8 L 70.4 75.6 L 71.4 76.4 L 72.4 77.2 L 73.4 77.9 L 74.4 78.7 L 75.4 79.3 L 76.3 80.0 L 77.3 80.6 L 78.3 81.1 L 79.3 81.7 L 80.3 82.2 L 81.2 82.7 L 82.2 83.1 L 83.2 83.5 L 84.2 83.9 L 85.2 84.3 L 86.2 84.6 L 87.1 84.8 L 88.1 85.1 L 89.1 85.3 L 90.1 85.5 L 91.1 85.6 L 92.1 85.7 L 93.0 85.8 L 94.0 85.9 L 95.0 85.9 L 96.0 85.9 L 97.0 85.8 L 97.9 85.7 L 98.9 85.6 L 99.9 85.5 L 100.9 85.3 L 101.9 85.1 L 102.9 84.8 L 103.8 84.6 L 104.8 84.3 L 105.8 83.9 L 106.8 83.5 L 107.8 83.1 L 108.8 82.7 L 109.7 82.2 L 110.7 81.7 L 111.7 81.1 L 112.7 80.6 L 113.7 80.0 L 114.6 79.3 L 115.6 78.7 L 116.6 77.9 L 117.6 77.2 L 118.6 76.4 L 119.6 75.6 L 120.5 74.8 L 121.5 73.9 L 122.5 73.0 L 123.5 72.1 L 124.5 71.1 L 125.4 70.1 L 126.4 69.1 L 127.4 68.0 L 128.4 66.9 L 129.4 65.8 L 130.4 64.6 L 131.3 63.4 L 132.3 62.2 L 133.3 60.9 L 134.3 59.6 L 135.3 58.3 L 136.2 56.9 L 137.2 55.5 L 138.2 54.1 L 139.2 52.6 L 140.2 51.1 L 141.2 49.6 L 142.1 48.1 L 143.1 46.5 L 144.1 44.8 L 145.1 43.2 L 146.1 41.5 L 147.1 39.8 L 148.0 38.0 L 149.0 36.2 L 150.0 34.4 L 151.0 32.5 L 152.0 30.6 L 152.9 28.7 L 153.9 26.8 L 154.9 24.8 L 155.9 22.8 L 156.9 20.7 L 157.9 18.6 L 158.8 16.5 L 159.8 14.4 L 160.8 12.2 L 161.8 10.0 L 162.8 7.7 L 163.8 5.4\" class=\"svg-curve\" fill=\"none\"/></svg>",
      "<svg viewBox=\"0 0 190 135\" class=\"math-svg\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\"><line x1=\"14\" y1=\"67.5\" x2=\"178\" y2=\"67.5\" class=\"svg-axis\"/><polygon points=\"180,67.5 174,64.5 174,70.5\" class=\"svg-axis-arrow\"/><text x=\"180\" y=\"79.5\" class=\"svg-axis-label\">x</text><line x1=\"95.0\" y1=\"123\" x2=\"95.0\" y2=\"10\" class=\"svg-axis\"/><polygon points=\"95.0,8 92.0,14 98.0,14\" class=\"svg-axis-arrow\"/><text x=\"102.0\" y=\"15\" class=\"svg-axis-label\">y</text><text x=\"85.0\" y=\"79.5\" class=\"svg-tick-label\">O</text><path d=\"M 26.2 129.6 L 27.2 127.3 L 28.2 125.0 L 29.2 122.8 L 30.2 120.6 L 31.2 118.5 L 32.1 116.4 L 33.1 114.3 L 34.1 112.2 L 35.1 110.2 L 36.1 108.2 L 37.1 106.3 L 38.0 104.4 L 39.0 102.5 L 40.0 100.6 L 41.0 98.8 L 42.0 97.0 L 42.9 95.2 L 43.9 93.5 L 44.9 91.8 L 45.9 90.2 L 46.9 88.5 L 47.9 86.9 L 48.8 85.4 L 49.8 83.9 L 50.8 82.4 L 51.8 80.9 L 52.8 79.5 L 53.8 78.1 L 54.7 76.7 L 55.7 75.4 L 56.7 74.1 L 57.7 72.8 L 58.7 71.6 L 59.6 70.4 L 60.6 69.2 L 61.6 68.1 L 62.6 67.0 L 63.6 65.9 L 64.6 64.9 L 65.5 63.9 L 66.5 62.9 L 67.5 62.0 L 68.5 61.1 L 69.5 60.2 L 70.4 59.4 L 71.4 58.6 L 72.4 57.8 L 73.4 57.1 L 74.4 56.3 L 75.4 55.7 L 76.3 55.0 L 77.3 54.4 L 78.3 53.9 L 79.3 53.3 L 80.3 52.8 L 81.2 52.3 L 82.2 51.9 L 83.2 51.5 L 84.2 51.1 L 85.2 50.7 L 86.2 50.4 L 87.1 50.2 L 88.1 49.9 L 89.1 49.7 L 90.1 49.5 L 91.1 49.4 L 92.1 49.3 L 93.0 49.2 L 94.0 49.1 L 95.0 49.1 L 96.0 49.1 L 97.0 49.2 L 97.9 49.3 L 98.9 49.4 L 99.9 49.5 L 100.9 49.7 L 101.9 49.9 L 102.9 50.2 L 103.8 50.4 L 104.8 50.7 L 105.8 51.1 L 106.8 51.5 L 107.8 51.9 L 108.8 52.3 L 109.7 52.8 L 110.7 53.3 L 111.7 53.9 L 112.7 54.4 L 113.7 55.0 L 114.6 55.7 L 115.6 56.3 L 116.6 57.1 L 117.6 57.8 L 118.6 58.6 L 119.6 59.4 L 120.5 60.2 L 121.5 61.1 L 122.5 62.0 L 123.5 62.9 L 124.5 63.9 L 125.4 64.9 L 126.4 65.9 L 127.4 67.0 L 128.4 68.1 L 129.4 69.2 L 130.4 70.4 L 131.3 71.6 L 132.3 72.8 L 133.3 74.1 L 134.3 75.4 L 135.3 76.7 L 136.2 78.1 L 137.2 79.5 L 138.2 80.9 L 139.2 82.4 L 140.2 83.9 L 141.2 85.4 L 142.1 86.9 L 143.1 88.5 L 144.1 90.2 L 145.1 91.8 L 146.1 93.5 L 147.1 95.2 L 148.0 97.0 L 149.0 98.8 L 150.0 100.6 L 151.0 102.5 L 152.0 104.4 L 152.9 106.3 L 153.9 108.2 L 154.9 110.2 L 155.9 112.2 L 156.9 114.3 L 157.9 116.4 L 158.8 118.5 L 159.8 120.6 L 160.8 122.8 L 161.8 125.0 L 162.8 127.3 L 163.8 129.6\" class=\"svg-curve\" fill=\"none\"/></svg>",
      "<svg viewBox=\"0 0 190 135\" class=\"math-svg\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\"><line x1=\"14\" y1=\"67.5\" x2=\"178\" y2=\"67.5\" class=\"svg-axis\"/><polygon points=\"180,67.5 174,64.5 174,70.5\" class=\"svg-axis-arrow\"/><text x=\"180\" y=\"79.5\" class=\"svg-axis-label\">x</text><line x1=\"95.0\" y1=\"123\" x2=\"95.0\" y2=\"10\" class=\"svg-axis\"/><polygon points=\"95.0,8 92.0,14 98.0,14\" class=\"svg-axis-arrow\"/><text x=\"102.0\" y=\"15\" class=\"svg-axis-label\">y</text><text x=\"85.0\" y=\"79.5\" class=\"svg-tick-label\">O</text><path d=\"M 26.2 113.5 L 27.2 112.8 L 28.2 112.2 L 29.2 111.5 L 30.2 110.9 L 31.2 110.2 L 32.1 109.5 L 33.1 108.9 L 34.1 108.2 L 35.1 107.6 L 36.1 106.9 L 37.1 106.3 L 38.0 105.6 L 39.0 104.9 L 40.0 104.3 L 41.0 103.6 L 42.0 103.0 L 42.9 102.3 L 43.9 101.7 L 44.9 101.0 L 45.9 100.3 L 46.9 99.7 L 47.9 99.0 L 48.8 98.4 L 49.8 97.7 L 50.8 97.1 L 51.8 96.4 L 52.8 95.7 L 53.8 95.1 L 54.7 94.4 L 55.7 93.8 L 56.7 93.1 L 57.7 92.5 L 58.7 91.8 L 59.6 91.1 L 60.6 90.5 L 61.6 89.8 L 62.6 89.2 L 63.6 88.5 L 64.6 87.9 L 65.5 87.2 L 66.5 86.5 L 67.5 85.9 L 68.5 85.2 L 69.5 84.6 L 70.4 83.9 L 71.4 83.3 L 72.4 82.6 L 73.4 82.0 L 74.4 81.3 L 75.4 80.6 L 76.3 80.0 L 77.3 79.3 L 78.3 78.7 L 79.3 78.0 L 80.3 77.4 L 81.2 76.7 L 82.2 76.0 L 83.2 75.4 L 84.2 74.7 L 85.2 74.1 L 86.2 73.4 L 87.1 72.8 L 88.1 72.1 L 89.1 71.4 L 90.1 70.8 L 91.1 70.1 L 92.1 69.5 L 93.0 68.8 L 94.0 68.2 L 95.0 67.5 L 96.0 66.8 L 97.0 66.2 L 97.9 65.5 L 98.9 64.9 L 99.9 64.2 L 100.9 63.6 L 101.9 62.9 L 102.9 62.2 L 103.8 61.6 L 104.8 60.9 L 105.8 60.3 L 106.8 59.6 L 107.8 59.0 L 108.8 58.3 L 109.7 57.6 L 110.7 57.0 L 111.7 56.3 L 112.7 55.7 L 113.7 55.0 L 114.6 54.4 L 115.6 53.7 L 116.6 53.0 L 117.6 52.4 L 118.6 51.7 L 119.6 51.1 L 120.5 50.4 L 121.5 49.8 L 122.5 49.1 L 123.5 48.5 L 124.5 47.8 L 125.4 47.1 L 126.4 46.5 L 127.4 45.8 L 128.4 45.2 L 129.4 44.5 L 130.4 43.9 L 131.3 43.2 L 132.3 42.5 L 133.3 41.9 L 134.3 41.2 L 135.3 40.6 L 136.2 39.9 L 137.2 39.3 L 138.2 38.6 L 139.2 37.9 L 140.2 37.3 L 141.2 36.6 L 142.1 36.0 L 143.1 35.3 L 144.1 34.7 L 145.1 34.0 L 146.1 33.3 L 147.1 32.7 L 148.0 32.0 L 149.0 31.4 L 150.0 30.7 L 151.0 30.1 L 152.0 29.4 L 152.9 28.7 L 153.9 28.1 L 154.9 27.4 L 155.9 26.8 L 156.9 26.1 L 157.9 25.5 L 158.8 24.8 L 159.8 24.1 L 160.8 23.5 L 161.8 22.8 L 162.8 22.2 L 163.8 21.5\" class=\"svg-curve\" fill=\"none\"/></svg>",
      "<svg viewBox=\"0 0 190 135\" class=\"math-svg\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\"><line x1=\"14\" y1=\"67.5\" x2=\"178\" y2=\"67.5\" class=\"svg-axis\"/><polygon points=\"180,67.5 174,64.5 174,70.5\" class=\"svg-axis-arrow\"/><text x=\"180\" y=\"79.5\" class=\"svg-axis-label\">x</text><line x1=\"95.0\" y1=\"123\" x2=\"95.0\" y2=\"10\" class=\"svg-axis\"/><polygon points=\"95.0,8 92.0,14 98.0,14\" class=\"svg-axis-arrow\"/><text x=\"102.0\" y=\"15\" class=\"svg-axis-label\">y</text><text x=\"85.0\" y=\"79.5\" class=\"svg-tick-label\">O</text><path d=\"M 26.2 21.5 L 27.2 22.2 L 28.2 22.8 L 29.2 23.5 L 30.2 24.1 L 31.2 24.8 L 32.1 25.5 L 33.1 26.1 L 34.1 26.8 L 35.1 27.4 L 36.1 28.1 L 37.1 28.7 L 38.0 29.4 L 39.0 30.1 L 40.0 30.7 L 41.0 31.4 L 42.0 32.0 L 42.9 32.7 L 43.9 33.3 L 44.9 34.0 L 45.9 34.7 L 46.9 35.3 L 47.9 36.0 L 48.8 36.6 L 49.8 37.3 L 50.8 37.9 L 51.8 38.6 L 52.8 39.3 L 53.8 39.9 L 54.7 40.6 L 55.7 41.2 L 56.7 41.9 L 57.7 42.5 L 58.7 43.2 L 59.6 43.9 L 60.6 44.5 L 61.6 45.2 L 62.6 45.8 L 63.6 46.5 L 64.6 47.1 L 65.5 47.8 L 66.5 48.5 L 67.5 49.1 L 68.5 49.8 L 69.5 50.4 L 70.4 51.1 L 71.4 51.7 L 72.4 52.4 L 73.4 53.0 L 74.4 53.7 L 75.4 54.4 L 76.3 55.0 L 77.3 55.7 L 78.3 56.3 L 79.3 57.0 L 80.3 57.6 L 81.2 58.3 L 82.2 59.0 L 83.2 59.6 L 84.2 60.3 L 85.2 60.9 L 86.2 61.6 L 87.1 62.2 L 88.1 62.9 L 89.1 63.6 L 90.1 64.2 L 91.1 64.9 L 92.1 65.5 L 93.0 66.2 L 94.0 66.8 L 95.0 67.5 L 96.0 68.2 L 97.0 68.8 L 97.9 69.5 L 98.9 70.1 L 99.9 70.8 L 100.9 71.4 L 101.9 72.1 L 102.9 72.8 L 103.8 73.4 L 104.8 74.1 L 105.8 74.7 L 106.8 75.4 L 107.8 76.0 L 108.8 76.7 L 109.7 77.4 L 110.7 78.0 L 111.7 78.7 L 112.7 79.3 L 113.7 80.0 L 114.6 80.6 L 115.6 81.3 L 116.6 82.0 L 117.6 82.6 L 118.6 83.3 L 119.6 83.9 L 120.5 84.6 L 121.5 85.2 L 122.5 85.9 L 123.5 86.5 L 124.5 87.2 L 125.4 87.9 L 126.4 88.5 L 127.4 89.2 L 128.4 89.8 L 129.4 90.5 L 130.4 91.1 L 131.3 91.8 L 132.3 92.5 L 133.3 93.1 L 134.3 93.8 L 135.3 94.4 L 136.2 95.1 L 137.2 95.7 L 138.2 96.4 L 139.2 97.1 L 140.2 97.7 L 141.2 98.4 L 142.1 99.0 L 143.1 99.7 L 144.1 100.3 L 145.1 101.0 L 146.1 101.7 L 147.1 102.3 L 148.0 103.0 L 149.0 103.6 L 150.0 104.3 L 151.0 104.9 L 152.0 105.6 L 152.9 106.3 L 153.9 106.9 L 154.9 107.6 L 155.9 108.2 L 156.9 108.9 L 157.9 109.5 L 158.8 110.2 L 159.8 110.9 L 160.8 111.5 L 161.8 112.2 L 162.8 112.8 L 163.8 113.5\" class=\"svg-curve\" fill=\"none\"/></svg>"
    ],
    "correctIndex": 2,
    "explanation": "O gráfico de $f$ tem concavidade voltada para baixo em $]-\\infty, 0[$ ($f''(x) < 0$) e voltada para cima em $]0, +\\infty[$ ($f''(x) > 0$), com ponto de inflexão em $x=0$. Apenas a opção (C) satisfaz estas condições."
  },
  {
    "id": 49,
    "topic": "2.ª Derivada (12.º ano)",
    "source": "Ficha 3 · Ex. 19 (Exame 2015)",
    "question": "Seja $f$ a função, de domínio $\\mathbb{R}$, definida por $f(x) = 3\\operatorname{sen}^2(x)$. Qual das expressões seguintes define a função $f''$, segunda derivada de $f$?",
    "options": [
      "$-6\\operatorname{sen}(x)\\cos(x)$",
      "$6\\operatorname{sen}(x)\\cos(x)$",
      "$6(\\cos^2 x - \\operatorname{sen}^2 x)$",
      "$6(\\operatorname{sen}^2 x - \\cos^2 x)$"
    ],
    "correctIndex": 2,
    "explanation": "$f'(x) = 6\\operatorname{sen} x \\cos x = 3\\operatorname{sen}(2x)$, pelo que $f''(x) = 6\\cos(2x) = 6(\\cos^2 x - \\operatorname{sen}^2 x)$."
  },
  {
    "id": 50,
    "topic": "2.ª Derivada (12.º ano)",
    "source": "Ficha 3 · Ex. 21 (Exame 2014)",
    "question": "Seja $f$ uma função de domínio $]-5, 5[$. Sabe-se que o gráfico de $f$ tem exatamente dois pontos de inflexão. Em qual das opções seguintes pode estar representado o gráfico de $f''$?",
    "options": [
      "<svg viewBox=\"0 0 200 138\" class=\"math-svg\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\"><line x1=\"14\" y1=\"72.0\" x2=\"188\" y2=\"72.0\" class=\"svg-axis\"/><polygon points=\"190,72.0 184,69.0 184,75.0\" class=\"svg-axis-arrow\"/><text x=\"190\" y=\"84.0\" class=\"svg-axis-label\">x</text><line x1=\"100.0\" y1=\"126\" x2=\"100.0\" y2=\"10\" class=\"svg-axis\"/><polygon points=\"100.0,8 97.0,14 103.0,14\" class=\"svg-axis-arrow\"/><text x=\"107.0\" y=\"15\" class=\"svg-axis-label\">y</text><text x=\"90.0\" y=\"84.0\" class=\"svg-tick-label\">O</text><line x1=\"31.7\" y1=\"69.0\" x2=\"31.7\" y2=\"75.0\" class=\"svg-axis\"/><text x=\"31.7\" y=\"85.0\" text-anchor=\"middle\" class=\"svg-tick-label\">-5</text><line x1=\"168.3\" y1=\"69.0\" x2=\"168.3\" y2=\"75.0\" class=\"svg-axis\"/><text x=\"168.3\" y=\"85.0\" text-anchor=\"middle\" class=\"svg-tick-label\">5</text><line x1=\"31.7\" y1=\"72.0\" x2=\"31.7\" y2=\"27.2\" class=\"svg-dashed\"/><line x1=\"168.3\" y1=\"72.0\" x2=\"168.3\" y2=\"27.2\" class=\"svg-dashed\"/><path d=\"M 31.7 27.2 L 32.6 29.2 L 33.6 31.1 L 34.6 33.1 L 35.6 35.0 L 36.5 36.8 L 37.5 38.7 L 38.5 40.5 L 39.5 42.3 L 40.5 44.0 L 41.4 45.8 L 42.4 47.5 L 43.4 49.1 L 44.4 50.8 L 45.3 52.4 L 46.3 54.0 L 47.3 55.5 L 48.3 57.1 L 49.2 58.6 L 50.2 60.0 L 51.2 61.5 L 52.2 62.9 L 53.1 64.3 L 54.1 65.6 L 55.1 67.0 L 56.1 68.3 L 57.0 69.5 L 58.0 70.8 L 59.0 72.0 L 60.0 73.2 L 61.0 74.3 L 61.9 75.5 L 62.9 76.6 L 63.9 77.6 L 64.9 78.7 L 65.8 79.7 L 66.8 80.7 L 67.8 81.6 L 68.8 82.6 L 69.7 83.5 L 70.7 84.3 L 71.7 85.2 L 72.7 86.0 L 73.6 86.8 L 74.6 87.5 L 75.6 88.3 L 76.6 89.0 L 77.5 89.6 L 78.5 90.3 L 79.5 90.9 L 80.5 91.5 L 81.5 92.0 L 82.4 92.6 L 83.4 93.1 L 84.4 93.5 L 85.4 94.0 L 86.3 94.4 L 87.3 94.8 L 88.3 95.1 L 89.3 95.5 L 90.2 95.8 L 91.2 96.0 L 92.2 96.3 L 93.2 96.5 L 94.1 96.7 L 95.1 96.8 L 96.1 97.0 L 97.1 97.1 L 98.0 97.1 L 99.0 97.2 L 100.0 97.2 L 101.0 97.2 L 102.0 97.1 L 102.9 97.1 L 103.9 97.0 L 104.9 96.8 L 105.9 96.7 L 106.8 96.5 L 107.8 96.3 L 108.8 96.0 L 109.8 95.8 L 110.7 95.5 L 111.7 95.1 L 112.7 94.8 L 113.7 94.4 L 114.6 94.0 L 115.6 93.5 L 116.6 93.1 L 117.6 92.6 L 118.5 92.0 L 119.5 91.5 L 120.5 90.9 L 121.5 90.3 L 122.5 89.6 L 123.4 89.0 L 124.4 88.3 L 125.4 87.5 L 126.4 86.8 L 127.3 86.0 L 128.3 85.2 L 129.3 84.3 L 130.3 83.5 L 131.2 82.6 L 132.2 81.6 L 133.2 80.7 L 134.2 79.7 L 135.1 78.7 L 136.1 77.6 L 137.1 76.6 L 138.1 75.5 L 139.0 74.3 L 140.0 73.2 L 141.0 72.0 L 142.0 70.8 L 143.0 69.5 L 143.9 68.3 L 144.9 67.0 L 145.9 65.6 L 146.9 64.3 L 147.8 62.9 L 148.8 61.5 L 149.8 60.0 L 150.8 58.6 L 151.7 57.1 L 152.7 55.5 L 153.7 54.0 L 154.7 52.4 L 155.6 50.8 L 156.6 49.1 L 157.6 47.5 L 158.6 45.8 L 159.5 44.0 L 160.5 42.3 L 161.5 40.5 L 162.5 38.7 L 163.5 36.8 L 164.4 35.0 L 165.4 33.1 L 166.4 31.1 L 167.4 29.2 L 168.3 27.2\" class=\"svg-curve\" fill=\"none\"/><circle cx=\"31.7\" cy=\"27.2\" r=\"3.4\" class=\"svg-open-point\"/><circle cx=\"168.3\" cy=\"27.2\" r=\"3.4\" class=\"svg-open-point\"/></svg>",
      "<svg viewBox=\"0 0 200 138\" class=\"math-svg\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\"><line x1=\"14\" y1=\"72.0\" x2=\"188\" y2=\"72.0\" class=\"svg-axis\"/><polygon points=\"190,72.0 184,69.0 184,75.0\" class=\"svg-axis-arrow\"/><text x=\"190\" y=\"84.0\" class=\"svg-axis-label\">x</text><line x1=\"100.0\" y1=\"126\" x2=\"100.0\" y2=\"10\" class=\"svg-axis\"/><polygon points=\"100.0,8 97.0,14 103.0,14\" class=\"svg-axis-arrow\"/><text x=\"107.0\" y=\"15\" class=\"svg-axis-label\">y</text><text x=\"90.0\" y=\"84.0\" class=\"svg-tick-label\">O</text><line x1=\"31.7\" y1=\"69.0\" x2=\"31.7\" y2=\"75.0\" class=\"svg-axis\"/><text x=\"31.7\" y=\"85.0\" text-anchor=\"middle\" class=\"svg-tick-label\">-5</text><line x1=\"168.3\" y1=\"69.0\" x2=\"168.3\" y2=\"75.0\" class=\"svg-axis\"/><text x=\"168.3\" y=\"85.0\" text-anchor=\"middle\" class=\"svg-tick-label\">5</text><line x1=\"31.7\" y1=\"72.0\" x2=\"31.7\" y2=\"1.5\" class=\"svg-dashed\"/><line x1=\"168.3\" y1=\"72.0\" x2=\"168.3\" y2=\"1.5\" class=\"svg-dashed\"/><path d=\"M 31.7 1.5 L 32.6 8.4 L 33.6 15.0 L 34.6 21.2 L 35.6 26.9 L 36.5 32.4 L 37.5 37.5 L 38.5 42.2 L 39.5 46.7 L 40.5 50.8 L 41.4 54.6 L 42.4 58.2 L 43.4 61.4 L 44.4 64.4 L 45.3 67.2 L 46.3 69.7 L 47.3 72.0 L 48.3 74.0 L 49.2 75.9 L 50.2 77.5 L 51.2 79.0 L 52.2 80.2 L 53.1 81.3 L 54.1 82.2 L 55.1 83.0 L 56.1 83.6 L 57.0 84.1 L 58.0 84.5 L 59.0 84.7 L 60.0 84.8 L 61.0 84.8 L 61.9 84.7 L 62.9 84.6 L 63.9 84.3 L 64.9 83.9 L 65.8 83.5 L 66.8 83.1 L 67.8 82.5 L 68.8 81.9 L 69.7 81.3 L 70.7 80.6 L 71.7 79.9 L 72.7 79.2 L 73.6 78.4 L 74.6 77.7 L 75.6 76.9 L 76.6 76.1 L 77.5 75.3 L 78.5 74.5 L 79.5 73.7 L 80.5 73.0 L 81.5 72.2 L 82.4 71.4 L 83.4 70.7 L 84.4 70.0 L 85.4 69.3 L 86.3 68.7 L 87.3 68.1 L 88.3 67.5 L 89.3 67.0 L 90.2 66.5 L 91.2 66.0 L 92.2 65.6 L 93.2 65.2 L 94.1 64.9 L 95.1 64.6 L 96.1 64.4 L 97.1 64.2 L 98.0 64.1 L 99.0 64.0 L 100.0 64.0 L 101.0 64.0 L 102.0 64.1 L 102.9 64.2 L 103.9 64.4 L 104.9 64.6 L 105.9 64.9 L 106.8 65.2 L 107.8 65.6 L 108.8 66.0 L 109.8 66.5 L 110.7 67.0 L 111.7 67.5 L 112.7 68.1 L 113.7 68.7 L 114.6 69.3 L 115.6 70.0 L 116.6 70.7 L 117.6 71.4 L 118.5 72.2 L 119.5 73.0 L 120.5 73.7 L 121.5 74.5 L 122.5 75.3 L 123.4 76.1 L 124.4 76.9 L 125.4 77.7 L 126.4 78.4 L 127.3 79.2 L 128.3 79.9 L 129.3 80.6 L 130.3 81.3 L 131.2 81.9 L 132.2 82.5 L 133.2 83.1 L 134.2 83.5 L 135.1 83.9 L 136.1 84.3 L 137.1 84.6 L 138.1 84.7 L 139.0 84.8 L 140.0 84.8 L 141.0 84.7 L 142.0 84.5 L 143.0 84.1 L 143.9 83.6 L 144.9 83.0 L 145.9 82.2 L 146.9 81.3 L 147.8 80.2 L 148.8 79.0 L 149.8 77.5 L 150.8 75.9 L 151.7 74.0 L 152.7 72.0 L 153.7 69.7 L 154.7 67.2 L 155.6 64.4 L 156.6 61.4 L 157.6 58.2 L 158.6 54.6 L 159.5 50.8 L 160.5 46.7 L 161.5 42.2 L 162.5 37.5 L 163.5 32.4 L 164.4 26.9 L 165.4 21.2 L 166.4 15.0 L 167.4 8.4 L 168.3 1.5\" class=\"svg-curve\" fill=\"none\"/><circle cx=\"31.7\" cy=\"1.5\" r=\"3.4\" class=\"svg-open-point\"/><circle cx=\"168.3\" cy=\"1.5\" r=\"3.4\" class=\"svg-open-point\"/></svg>",
      "<svg viewBox=\"0 0 200 138\" class=\"math-svg\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\"><line x1=\"14\" y1=\"72.0\" x2=\"188\" y2=\"72.0\" class=\"svg-axis\"/><polygon points=\"190,72.0 184,69.0 184,75.0\" class=\"svg-axis-arrow\"/><text x=\"190\" y=\"84.0\" class=\"svg-axis-label\">x</text><line x1=\"100.0\" y1=\"126\" x2=\"100.0\" y2=\"10\" class=\"svg-axis\"/><polygon points=\"100.0,8 97.0,14 103.0,14\" class=\"svg-axis-arrow\"/><text x=\"107.0\" y=\"15\" class=\"svg-axis-label\">y</text><text x=\"90.0\" y=\"84.0\" class=\"svg-tick-label\">O</text><line x1=\"31.7\" y1=\"69.0\" x2=\"31.7\" y2=\"75.0\" class=\"svg-axis\"/><text x=\"31.7\" y=\"85.0\" text-anchor=\"middle\" class=\"svg-tick-label\">-5</text><line x1=\"168.3\" y1=\"69.0\" x2=\"168.3\" y2=\"75.0\" class=\"svg-axis\"/><text x=\"168.3\" y=\"85.0\" text-anchor=\"middle\" class=\"svg-tick-label\">5</text><line x1=\"31.7\" y1=\"72.0\" x2=\"31.7\" y2=\"48.5\" class=\"svg-dashed\"/><line x1=\"168.3\" y1=\"72.0\" x2=\"168.3\" y2=\"83.5\" class=\"svg-dashed\"/><path d=\"M 31.7 48.5 L 32.6 50.5 L 33.6 52.4 L 34.6 54.3 L 35.6 56.0 L 36.5 57.7 L 37.5 59.4 L 38.5 60.9 L 39.5 62.4 L 40.5 63.9 L 41.4 65.2 L 42.4 66.5 L 43.4 67.7 L 44.4 68.9 L 45.3 70.0 L 46.3 71.0 L 47.3 72.0 L 48.3 72.9 L 49.2 73.8 L 50.2 74.6 L 51.2 75.4 L 52.2 76.1 L 53.1 76.7 L 54.1 77.3 L 55.1 77.8 L 56.1 78.3 L 57.0 78.8 L 58.0 79.2 L 59.0 79.5 L 60.0 79.8 L 61.0 80.1 L 61.9 80.3 L 62.9 80.4 L 63.9 80.6 L 64.9 80.6 L 65.8 80.7 L 66.8 80.7 L 67.8 80.7 L 68.8 80.6 L 69.7 80.5 L 70.7 80.4 L 71.7 80.2 L 72.7 80.0 L 73.6 79.8 L 74.6 79.5 L 75.6 79.2 L 76.6 78.9 L 77.5 78.6 L 78.5 78.2 L 79.5 77.8 L 80.5 77.4 L 81.5 77.0 L 82.4 76.5 L 83.4 76.0 L 84.4 75.5 L 85.4 75.0 L 86.3 74.5 L 87.3 74.0 L 88.3 73.4 L 89.3 72.8 L 90.2 72.2 L 91.2 71.7 L 92.2 71.0 L 93.2 70.4 L 94.1 69.8 L 95.1 69.2 L 96.1 68.6 L 97.1 67.9 L 98.0 67.3 L 99.0 66.6 L 100.0 66.0 L 101.0 65.4 L 102.0 64.7 L 102.9 64.1 L 103.9 63.4 L 104.9 62.8 L 105.9 62.2 L 106.8 61.6 L 107.8 61.0 L 108.8 60.3 L 109.8 59.8 L 110.7 59.2 L 111.7 58.6 L 112.7 58.0 L 113.7 57.5 L 114.6 57.0 L 115.6 56.5 L 116.6 56.0 L 117.6 55.5 L 118.5 55.0 L 119.5 54.6 L 120.5 54.2 L 121.5 53.8 L 122.5 53.4 L 123.4 53.1 L 124.4 52.8 L 125.4 52.5 L 126.4 52.2 L 127.3 52.0 L 128.3 51.8 L 129.3 51.6 L 130.3 51.5 L 131.2 51.4 L 132.2 51.3 L 133.2 51.3 L 134.2 51.3 L 135.1 51.4 L 136.1 51.4 L 137.1 51.6 L 138.1 51.7 L 139.0 51.9 L 140.0 52.2 L 141.0 52.5 L 142.0 52.8 L 143.0 53.2 L 143.9 53.7 L 144.9 54.2 L 145.9 54.7 L 146.9 55.3 L 147.8 55.9 L 148.8 56.6 L 149.8 57.4 L 150.8 58.2 L 151.7 59.1 L 152.7 60.0 L 153.7 61.0 L 154.7 62.0 L 155.6 63.1 L 156.6 64.3 L 157.6 65.5 L 158.6 66.8 L 159.5 68.1 L 160.5 69.6 L 161.5 71.1 L 162.5 72.6 L 163.5 74.3 L 164.4 76.0 L 165.4 77.7 L 166.4 79.6 L 167.4 81.5 L 168.3 83.5\" class=\"svg-curve\" fill=\"none\"/><circle cx=\"31.7\" cy=\"48.5\" r=\"3.4\" class=\"svg-open-point\"/><circle cx=\"168.3\" cy=\"83.5\" r=\"3.4\" class=\"svg-open-point\"/></svg>",
      "<svg viewBox=\"0 0 200 138\" class=\"math-svg\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\"><line x1=\"14\" y1=\"72.0\" x2=\"188\" y2=\"72.0\" class=\"svg-axis\"/><polygon points=\"190,72.0 184,69.0 184,75.0\" class=\"svg-axis-arrow\"/><text x=\"190\" y=\"84.0\" class=\"svg-axis-label\">x</text><line x1=\"100.0\" y1=\"126\" x2=\"100.0\" y2=\"10\" class=\"svg-axis\"/><polygon points=\"100.0,8 97.0,14 103.0,14\" class=\"svg-axis-arrow\"/><text x=\"107.0\" y=\"15\" class=\"svg-axis-label\">y</text><text x=\"90.0\" y=\"84.0\" class=\"svg-tick-label\">O</text><line x1=\"31.7\" y1=\"69.0\" x2=\"31.7\" y2=\"75.0\" class=\"svg-axis\"/><text x=\"31.7\" y=\"85.0\" text-anchor=\"middle\" class=\"svg-tick-label\">-5</text><line x1=\"168.3\" y1=\"69.0\" x2=\"168.3\" y2=\"75.0\" class=\"svg-axis\"/><text x=\"168.3\" y=\"85.0\" text-anchor=\"middle\" class=\"svg-tick-label\">5</text><line x1=\"31.7\" y1=\"72.0\" x2=\"31.7\" y2=\"44.5\" class=\"svg-dashed\"/><line x1=\"168.3\" y1=\"72.0\" x2=\"168.3\" y2=\"79.5\" class=\"svg-dashed\"/><path d=\"M 31.7 44.5 L 32.6 46.5 L 33.6 48.4 L 34.6 50.3 L 35.6 52.0 L 36.5 53.7 L 37.5 55.4 L 38.5 56.9 L 39.5 58.4 L 40.5 59.9 L 41.4 61.2 L 42.4 62.5 L 43.4 63.7 L 44.4 64.9 L 45.3 66.0 L 46.3 67.0 L 47.3 68.0 L 48.3 68.9 L 49.2 69.8 L 50.2 70.6 L 51.2 71.4 L 52.2 72.1 L 53.1 72.7 L 54.1 73.3 L 55.1 73.8 L 56.1 74.3 L 57.0 74.8 L 58.0 75.2 L 59.0 75.5 L 60.0 75.8 L 61.0 76.1 L 61.9 76.3 L 62.9 76.4 L 63.9 76.6 L 64.9 76.6 L 65.8 76.7 L 66.8 76.7 L 67.8 76.7 L 68.8 76.6 L 69.7 76.5 L 70.7 76.4 L 71.7 76.2 L 72.7 76.0 L 73.6 75.8 L 74.6 75.5 L 75.6 75.2 L 76.6 74.9 L 77.5 74.6 L 78.5 74.2 L 79.5 73.8 L 80.5 73.4 L 81.5 73.0 L 82.4 72.5 L 83.4 72.0 L 84.4 71.5 L 85.4 71.0 L 86.3 70.5 L 87.3 70.0 L 88.3 69.4 L 89.3 68.8 L 90.2 68.2 L 91.2 67.7 L 92.2 67.0 L 93.2 66.4 L 94.1 65.8 L 95.1 65.2 L 96.1 64.6 L 97.1 63.9 L 98.0 63.3 L 99.0 62.6 L 100.0 62.0 L 101.0 61.4 L 102.0 60.7 L 102.9 60.1 L 103.9 59.4 L 104.9 58.8 L 105.9 58.2 L 106.8 57.6 L 107.8 57.0 L 108.8 56.3 L 109.8 55.8 L 110.7 55.2 L 111.7 54.6 L 112.7 54.0 L 113.7 53.5 L 114.6 53.0 L 115.6 52.5 L 116.6 52.0 L 117.6 51.5 L 118.5 51.0 L 119.5 50.6 L 120.5 50.2 L 121.5 49.8 L 122.5 49.4 L 123.4 49.1 L 124.4 48.8 L 125.4 48.5 L 126.4 48.2 L 127.3 48.0 L 128.3 47.8 L 129.3 47.6 L 130.3 47.5 L 131.2 47.4 L 132.2 47.3 L 133.2 47.3 L 134.2 47.3 L 135.1 47.4 L 136.1 47.4 L 137.1 47.6 L 138.1 47.7 L 139.0 47.9 L 140.0 48.2 L 141.0 48.5 L 142.0 48.8 L 143.0 49.2 L 143.9 49.7 L 144.9 50.2 L 145.9 50.7 L 146.9 51.3 L 147.8 51.9 L 148.8 52.6 L 149.8 53.4 L 150.8 54.2 L 151.7 55.1 L 152.7 56.0 L 153.7 57.0 L 154.7 58.0 L 155.6 59.1 L 156.6 60.3 L 157.6 61.5 L 158.6 62.8 L 159.5 64.1 L 160.5 65.6 L 161.5 67.1 L 162.5 68.6 L 163.5 70.3 L 164.4 72.0 L 165.4 73.7 L 166.4 75.6 L 167.4 77.5 L 168.3 79.5\" class=\"svg-curve\" fill=\"none\"/><circle cx=\"31.7\" cy=\"44.5\" r=\"3.4\" class=\"svg-open-point\"/><circle cx=\"168.3\" cy=\"79.5\" r=\"3.4\" class=\"svg-open-point\"/></svg>"
    ],
    "correctIndex": 0,
    "explanation": "Para existirem exatamente dois pontos de inflexão, $f''$ deve mudar de sinal exatamente duas vezes em $]-5, 5[$. A opção (A) tem dois zeros simples (muda de sinal duas vezes); (B) e (C) têm três mudanças de sinal; (D) tem um zero duplo sem mudança de sinal."
  },
  {
    "id": 51,
    "topic": "2.ª Derivada (12.º ano)",
    "source": "Ficha 3 · Ex. 22 (Exame 2014)",
    "question": "Na figura está representada parte do gráfico de $g''$, segunda derivada de $g$. Em qual das opções seguintes pode estar representada parte do gráfico da função $g$?",
    "svg": "<svg viewBox=\"0 0 240 180\" class=\"math-svg\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\"><line x1=\"14\" y1=\"114.7\" x2=\"228\" y2=\"114.7\" class=\"svg-axis\"/><polygon points=\"230,114.7 224,111.7 224,117.7\" class=\"svg-axis-arrow\"/><text x=\"230\" y=\"126.7\" class=\"svg-axis-label\">x</text><line x1=\"90.9\" y1=\"168\" x2=\"90.9\" y2=\"10\" class=\"svg-axis\"/><polygon points=\"90.9,8 87.9,14 93.9,14\" class=\"svg-axis-arrow\"/><text x=\"97.9\" y=\"15\" class=\"svg-axis-label\">y</text><text x=\"80.9\" y=\"126.7\" class=\"svg-tick-label\">O</text><path d=\"M 47.1 13.6 L 48.3 17.2 L 49.4 20.8 L 50.6 24.3 L 51.7 27.8 L 52.9 31.2 L 54.0 34.5 L 55.2 37.8 L 56.3 41.1 L 57.4 44.3 L 58.6 47.4 L 59.7 50.5 L 60.9 53.6 L 62.0 56.5 L 63.2 59.5 L 64.3 62.4 L 65.5 65.2 L 66.6 68.0 L 67.8 70.7 L 68.9 73.4 L 70.0 76.0 L 71.2 78.6 L 72.3 81.1 L 73.5 83.6 L 74.6 86.0 L 75.8 88.4 L 76.9 90.7 L 78.1 92.9 L 79.2 95.1 L 80.3 97.3 L 81.5 99.4 L 82.6 101.4 L 83.8 103.4 L 84.9 105.4 L 86.1 107.3 L 87.2 109.1 L 88.4 110.9 L 89.5 112.7 L 90.6 114.4 L 91.8 116.0 L 92.9 117.6 L 94.1 119.1 L 95.2 120.6 L 96.4 122.0 L 97.5 123.4 L 98.7 124.7 L 99.8 126.0 L 101.0 127.2 L 102.1 128.4 L 103.2 129.5 L 104.4 130.6 L 105.5 131.6 L 106.7 132.6 L 107.8 133.5 L 109.0 134.3 L 110.1 135.1 L 111.3 135.9 L 112.4 136.6 L 113.5 137.2 L 114.7 137.8 L 115.8 138.4 L 117.0 138.9 L 118.1 139.3 L 119.3 139.7 L 120.4 140.0 L 121.6 140.3 L 122.7 140.6 L 123.9 140.7 L 125.0 140.9 L 126.1 141.0 L 127.3 141.0 L 128.4 141.0 L 129.6 140.9 L 130.7 140.7 L 131.9 140.6 L 133.0 140.3 L 134.2 140.0 L 135.3 139.7 L 136.4 139.3 L 137.6 138.9 L 138.7 138.4 L 139.9 137.8 L 141.0 137.2 L 142.2 136.6 L 143.3 135.9 L 144.5 135.1 L 145.6 134.3 L 146.7 133.5 L 147.9 132.6 L 149.0 131.6 L 150.2 130.6 L 151.3 129.5 L 152.5 128.4 L 153.6 127.2 L 154.8 126.0 L 155.9 124.7 L 157.1 123.4 L 158.2 122.0 L 159.3 120.6 L 160.5 119.1 L 161.6 117.6 L 162.8 116.0 L 163.9 114.4 L 165.1 112.7 L 166.2 110.9 L 167.4 109.1 L 168.5 107.3 L 169.6 105.4 L 170.8 103.4 L 171.9 101.4 L 173.1 99.4 L 174.2 97.3 L 175.4 95.1 L 176.5 92.9 L 177.7 90.7 L 178.8 88.4 L 180.0 86.0 L 181.1 83.6 L 182.2 81.1 L 183.4 78.6 L 184.5 76.0 L 185.7 73.4 L 186.8 70.7 L 188.0 68.0 L 189.1 65.2 L 190.3 62.4 L 191.4 59.5 L 192.5 56.5 L 193.7 53.6 L 194.8 50.5 L 196.0 47.4 L 197.1 44.3 L 198.3 41.1 L 199.4 37.8 L 200.6 34.5 L 201.7 31.2 L 202.8 27.8 L 204.0 24.3 L 205.1 20.8 L 206.3 17.2 L 207.4 13.6\" class=\"svg-curve\" fill=\"none\"/><text x=\"189.2\" y=\"39.0\" class=\"svg-func-label\">g''</text></svg>",
    "options": [
      "<svg viewBox=\"0 0 195 135\" class=\"math-svg\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\"><line x1=\"14\" y1=\"71.8\" x2=\"183\" y2=\"71.8\" class=\"svg-axis\"/><polygon points=\"185,71.8 179,68.8 179,74.8\" class=\"svg-axis-arrow\"/><text x=\"185\" y=\"83.8\" class=\"svg-axis-label\">x</text><line x1=\"79.5\" y1=\"123\" x2=\"79.5\" y2=\"10\" class=\"svg-axis\"/><polygon points=\"79.5,8 76.5,14 82.5,14\" class=\"svg-axis-arrow\"/><text x=\"86.5\" y=\"15\" class=\"svg-axis-label\">y</text><text x=\"69.5\" y=\"83.8\" class=\"svg-tick-label\">O</text><path d=\"M 32.3 3.6 L 33.3 10.4 L 34.3 16.8 L 35.3 22.9 L 36.3 28.6 L 37.3 33.9 L 38.3 38.9 L 39.3 43.6 L 40.3 48.0 L 41.4 52.1 L 42.4 55.9 L 43.4 59.4 L 44.4 62.6 L 45.4 65.6 L 46.4 68.3 L 47.4 70.8 L 48.4 73.0 L 49.4 75.0 L 50.4 76.9 L 51.4 78.5 L 52.4 79.9 L 53.4 81.2 L 54.5 82.2 L 55.5 83.1 L 56.5 83.9 L 57.5 84.5 L 58.5 84.9 L 59.5 85.3 L 60.5 85.5 L 61.5 85.6 L 62.5 85.6 L 63.5 85.4 L 64.5 85.2 L 65.5 84.9 L 66.5 84.6 L 67.6 84.1 L 68.6 83.6 L 69.6 83.0 L 70.6 82.4 L 71.6 81.7 L 72.6 81.0 L 73.6 80.2 L 74.6 79.4 L 75.6 78.6 L 76.6 77.7 L 77.6 76.9 L 78.6 76.0 L 79.6 75.1 L 80.6 74.3 L 81.7 73.4 L 82.7 72.5 L 83.7 71.7 L 84.7 70.8 L 85.7 70.0 L 86.7 69.2 L 87.7 68.4 L 88.7 67.6 L 89.7 66.9 L 90.7 66.2 L 91.7 65.6 L 92.7 64.9 L 93.7 64.4 L 94.8 63.8 L 95.8 63.3 L 96.8 62.9 L 97.8 62.5 L 98.8 62.1 L 99.8 61.8 L 100.8 61.6 L 101.8 61.4 L 102.8 61.2 L 103.8 61.1 L 104.8 61.1 L 105.8 61.1 L 106.8 61.1 L 107.8 61.2 L 108.9 61.4 L 109.9 61.6 L 110.9 61.9 L 111.9 62.2 L 112.9 62.6 L 113.9 63.0 L 114.9 63.5 L 115.9 64.0 L 116.9 64.5 L 117.9 65.1 L 118.9 65.7 L 119.9 66.4 L 120.9 67.1 L 122.0 67.8 L 123.0 68.6 L 124.0 69.4 L 125.0 70.2 L 126.0 71.0 L 127.0 71.9 L 128.0 72.8 L 129.0 73.6 L 130.0 74.5 L 131.0 75.4 L 132.0 76.3 L 133.0 77.1 L 134.0 78.0 L 135.1 78.8 L 136.1 79.6 L 137.1 80.4 L 138.1 81.2 L 139.1 81.9 L 140.1 82.5 L 141.1 83.2 L 142.1 83.7 L 143.1 84.2 L 144.1 84.7 L 145.1 85.0 L 146.1 85.3 L 147.1 85.5 L 148.1 85.6 L 149.2 85.6 L 150.2 85.4 L 151.2 85.2 L 152.2 84.8 L 153.2 84.3 L 154.2 83.7 L 155.2 82.9 L 156.2 82.0 L 157.2 80.8 L 158.2 79.5 L 159.2 78.1 L 160.2 76.4 L 161.2 74.5 L 162.3 72.4 L 163.3 70.1 L 164.3 67.6 L 165.3 64.8 L 166.3 61.7 L 167.3 58.4 L 168.3 54.9 L 169.3 51.0\" class=\"svg-curve\" fill=\"none\"/></svg>",
      "<svg viewBox=\"0 0 195 135\" class=\"math-svg\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\"><line x1=\"14\" y1=\"71.8\" x2=\"183\" y2=\"71.8\" class=\"svg-axis\"/><polygon points=\"185,71.8 179,68.8 179,74.8\" class=\"svg-axis-arrow\"/><text x=\"185\" y=\"83.8\" class=\"svg-axis-label\">x</text><line x1=\"79.5\" y1=\"123\" x2=\"79.5\" y2=\"10\" class=\"svg-axis\"/><polygon points=\"79.5,8 76.5,14 82.5,14\" class=\"svg-axis-arrow\"/><text x=\"86.5\" y=\"15\" class=\"svg-axis-label\">y</text><text x=\"69.5\" y=\"83.8\" class=\"svg-tick-label\">O</text><path d=\"M 28.3 77.2 L 29.3 78.1 L 30.3 79.0 L 31.3 79.7 L 32.3 80.4 L 33.3 80.9 L 34.3 81.4 L 35.3 81.7 L 36.3 82.0 L 37.3 82.2 L 38.3 82.4 L 39.3 82.5 L 40.3 82.5 L 41.4 82.5 L 42.4 82.5 L 43.4 82.4 L 44.4 82.4 L 45.4 82.3 L 46.4 82.1 L 47.4 82.0 L 48.4 81.9 L 49.4 81.7 L 50.4 81.6 L 51.4 81.5 L 52.4 81.3 L 53.4 81.2 L 54.5 81.1 L 55.5 81.0 L 56.5 81.0 L 57.5 80.9 L 58.5 80.9 L 59.5 80.8 L 60.5 80.8 L 61.5 80.8 L 62.5 80.9 L 63.5 80.9 L 64.5 81.0 L 65.5 81.1 L 66.5 81.2 L 67.6 81.3 L 68.6 81.4 L 69.6 81.5 L 70.6 81.7 L 71.6 81.8 L 72.6 81.9 L 73.6 82.1 L 74.6 82.2 L 75.6 82.3 L 76.6 82.4 L 77.6 82.5 L 78.6 82.5 L 79.6 82.5 L 80.6 82.5 L 81.7 82.4 L 82.7 82.3 L 83.7 82.1 L 84.7 81.9 L 85.7 81.6 L 86.7 81.2 L 87.7 80.7 L 88.7 80.2 L 89.7 79.5 L 90.7 78.7 L 91.7 77.8 L 92.7 76.8 L 93.7 75.6 L 94.8 74.3 L 95.8 72.8 L 96.8 71.1 L 97.8 69.3 L 98.8 67.2 L 99.8 65.0 L 100.8 62.6 L 101.8 59.9 L 102.8 56.9 L 103.8 53.8 L 104.8 50.3 L 105.8 46.6 L 106.8 42.6 L 107.8 38.2 L 108.9 33.6 L 109.9 28.6 L 110.9 23.2 L 111.9 17.5 L 112.9 11.4 L 113.9 4.9\" class=\"svg-curve\" fill=\"none\"/></svg>",
      "<svg viewBox=\"0 0 195 135\" class=\"math-svg\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\"><line x1=\"14\" y1=\"71.8\" x2=\"183\" y2=\"71.8\" class=\"svg-axis\"/><polygon points=\"185,71.8 179,68.8 179,74.8\" class=\"svg-axis-arrow\"/><text x=\"185\" y=\"83.8\" class=\"svg-axis-label\">x</text><line x1=\"79.5\" y1=\"123\" x2=\"79.5\" y2=\"10\" class=\"svg-axis\"/><polygon points=\"79.5,8 76.5,14 82.5,14\" class=\"svg-axis-arrow\"/><text x=\"86.5\" y=\"15\" class=\"svg-axis-label\">y</text><text x=\"69.5\" y=\"83.8\" class=\"svg-tick-label\">O</text><path d=\"M 35.3 131.9 L 36.3 127.3 L 37.3 123.0 L 38.3 118.7 L 39.3 114.7 L 40.3 110.8 L 41.4 107.0 L 42.4 103.4 L 43.4 99.9 L 44.4 96.6 L 45.4 93.4 L 46.4 90.3 L 47.4 87.4 L 48.4 84.7 L 49.4 82.0 L 50.4 79.5 L 51.4 77.1 L 52.4 74.9 L 53.4 72.7 L 54.5 70.7 L 55.5 68.8 L 56.5 67.0 L 57.5 65.4 L 58.5 63.8 L 59.5 62.3 L 60.5 61.0 L 61.5 59.8 L 62.5 58.6 L 63.5 57.6 L 64.5 56.6 L 65.5 55.8 L 66.5 55.0 L 67.6 54.4 L 68.6 53.8 L 69.6 53.3 L 70.6 52.9 L 71.6 52.5 L 72.6 52.3 L 73.6 52.1 L 74.6 52.0 L 75.6 52.0 L 76.6 52.0 L 77.6 52.1 L 78.6 52.3 L 79.6 52.5 L 80.6 52.8 L 81.7 53.1 L 82.7 53.5 L 83.7 54.0 L 84.7 54.5 L 85.7 55.0 L 86.7 55.6 L 87.7 56.3 L 88.7 56.9 L 89.7 57.7 L 90.7 58.4 L 91.7 59.2 L 92.7 60.0 L 93.7 60.9 L 94.8 61.7 L 95.8 62.6 L 96.8 63.6 L 97.8 64.5 L 98.8 65.5 L 99.8 66.4 L 100.8 67.4 L 101.8 68.4 L 102.8 69.4 L 103.8 70.4 L 104.8 71.4 L 105.8 72.4 L 106.8 73.4 L 107.8 74.5 L 108.9 75.5 L 109.9 76.4 L 110.9 77.4 L 111.9 78.4 L 112.9 79.3 L 113.9 80.3 L 114.9 81.2 L 115.9 82.1 L 116.9 82.9 L 117.9 83.8 L 118.9 84.6 L 119.9 85.4 L 120.9 86.1 L 122.0 86.8 L 123.0 87.5 L 124.0 88.1 L 125.0 88.7 L 126.0 89.2 L 127.0 89.7 L 128.0 90.2 L 129.0 90.5 L 130.0 90.9 L 131.0 91.1 L 132.0 91.4 L 133.0 91.5 L 134.0 91.6 L 135.1 91.6 L 136.1 91.6 L 137.1 91.4 L 138.1 91.2 L 139.1 91.0 L 140.1 90.6 L 141.1 90.2 L 142.1 89.7 L 143.1 89.1 L 144.1 88.4 L 145.1 87.6 L 146.1 86.7 L 147.1 85.7 L 148.1 84.7 L 149.2 83.5 L 150.2 82.2 L 151.2 80.9 L 152.2 79.4 L 153.2 77.8 L 154.2 76.1 L 155.2 74.3 L 156.2 72.3 L 157.2 70.3 L 158.2 68.1 L 159.2 65.8 L 160.2 63.4 L 161.2 60.9 L 162.3 58.2 L 163.3 55.4 L 164.3 52.4 L 165.3 49.3 L 166.3 46.1 L 167.3 42.7 L 168.3 39.2 L 169.3 35.6\" class=\"svg-curve\" fill=\"none\"/></svg>",
      "<svg viewBox=\"0 0 195 135\" class=\"math-svg\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\"><line x1=\"14\" y1=\"71.8\" x2=\"183\" y2=\"71.8\" class=\"svg-axis\"/><polygon points=\"185,71.8 179,68.8 179,74.8\" class=\"svg-axis-arrow\"/><text x=\"185\" y=\"83.8\" class=\"svg-axis-label\">x</text><line x1=\"79.5\" y1=\"123\" x2=\"79.5\" y2=\"10\" class=\"svg-axis\"/><polygon points=\"79.5,8 76.5,14 82.5,14\" class=\"svg-axis-arrow\"/><text x=\"86.5\" y=\"15\" class=\"svg-axis-label\">y</text><text x=\"69.5\" y=\"83.8\" class=\"svg-tick-label\">O</text><path d=\"M 31.3 130.0 L 32.3 122.8 L 33.3 116.0 L 34.3 109.6 L 35.3 103.5 L 36.3 97.8 L 37.3 92.5 L 38.3 87.5 L 39.3 82.8 L 40.3 78.4 L 41.4 74.3 L 42.4 70.6 L 43.4 67.1 L 44.4 63.8 L 45.4 60.9 L 46.4 58.1 L 47.4 55.7 L 48.4 53.4 L 49.4 51.4 L 50.4 49.6 L 51.4 47.9 L 52.4 46.5 L 53.4 45.3 L 54.5 44.2 L 55.5 43.3 L 56.5 42.5 L 57.5 41.9 L 58.5 41.5 L 59.5 41.1 L 60.5 40.9 L 61.5 40.8 L 62.5 40.9 L 63.5 41.0 L 64.5 41.2 L 65.5 41.5 L 66.5 41.9 L 67.6 42.3 L 68.6 42.8 L 69.6 43.4 L 70.6 44.0 L 71.6 44.7 L 72.6 45.5 L 73.6 46.2 L 74.6 47.0 L 75.6 47.8 L 76.6 48.7 L 77.6 49.5 L 78.6 50.4 L 79.6 51.3 L 80.6 52.1 L 81.7 53.0 L 82.7 53.9 L 83.7 54.8 L 84.7 55.6 L 85.7 56.4 L 86.7 57.2 L 87.7 58.0 L 88.7 58.8 L 89.7 59.5 L 90.7 60.2 L 91.7 60.9 L 92.7 61.5 L 93.7 62.1 L 94.8 62.6 L 95.8 63.1 L 96.8 63.5 L 97.8 63.9 L 98.8 64.3 L 99.8 64.6 L 100.8 64.9 L 101.8 65.1 L 102.8 65.2 L 103.8 65.3 L 104.8 65.4 L 105.8 65.3 L 106.8 65.3 L 107.8 65.2 L 108.9 65.0 L 109.9 64.8 L 110.9 64.5 L 111.9 64.2 L 112.9 63.8 L 113.9 63.4 L 114.9 63.0 L 115.9 62.4 L 116.9 61.9 L 117.9 61.3 L 118.9 60.7 L 119.9 60.0 L 120.9 59.3 L 122.0 58.6 L 123.0 57.8 L 124.0 57.0 L 125.0 56.2 L 126.0 55.4 L 127.0 54.5 L 128.0 53.7 L 129.0 52.8 L 130.0 51.9 L 131.0 51.0 L 132.0 50.2 L 133.0 49.3 L 134.0 48.4 L 135.1 47.6 L 136.1 46.8 L 137.1 46.0 L 138.1 45.3 L 139.1 44.5 L 140.1 43.9 L 141.1 43.2 L 142.1 42.7 L 143.1 42.2 L 144.1 41.7 L 145.1 41.4 L 146.1 41.1 L 147.1 40.9 L 148.1 40.8 L 149.2 40.9 L 150.2 41.0 L 151.2 41.2 L 152.2 41.6 L 153.2 42.1 L 154.2 42.7 L 155.2 43.5 L 156.2 44.5 L 157.2 45.6 L 158.2 46.9 L 159.2 48.4 L 160.2 50.0 L 161.2 51.9 L 162.3 54.0 L 163.3 56.3 L 164.3 58.9 L 165.3 61.6 L 166.3 64.7 L 167.3 68.0 L 168.3 71.6 L 169.3 75.4\" class=\"svg-curve\" fill=\"none\"/></svg>"
    ],
    "correctIndex": 0,
    "explanation": "$g''(x) > 0$ para $x < 0$ e $x > a$ (concavidade para cima), e $g''(x) < 0$ para $0 < x < a$ (concavidade para baixo), com inflexões em $0$ e $a>0$. Apenas a opção (A) respeita estas concavidades."
  },
  {
    "id": 52,
    "topic": "2.ª Derivada (12.º ano)",
    "source": "Ficha 3 · Ex. 23 (TI 12.º 2014)",
    "question": "Seja $f$ uma função de domínio $\\mathbb{R}^+$ cuja derivada é $f'(x) = \\dfrac{1}{2}x^2 - \\ln x$. Quantos pontos de inflexão tem o gráfico da função $f$?",
    "options": [
      "Zero",
      "Um",
      "Dois",
      "Três"
    ],
    "correctIndex": 1,
    "explanation": "$f''(x) = x - \\dfrac{1}{x} = \\dfrac{x^2 - 1}{x}$. Em $\\mathbb{R}^+$, o único zero é $x = 1$, e $f''$ muda de sinal (de negativa para positiva) em $x=1$. Logo existe exatamente um ponto de inflexão."
  },
  {
    "id": 53,
    "topic": "2.ª Derivada (12.º ano)",
    "source": "Ficha 3 · Ex. 24 (Exame 2013)",
    "question": "Seja $f$ uma função cuja derivada, de domínio $\\mathbb{R}$, é $f'(x) = (4+x)^2$. Qual das afirmações seguintes é verdadeira?",
    "options": [
      "O gráfico de $f$ tem concavidade voltada para cima em $\\mathbb{R}$.",
      "A função $f$ tem um máximo relativo em $x = -4$.",
      "O gráfico de $f$ não tem pontos de inflexão.",
      "O gráfico de $f$ tem um ponto de inflexão de coordenadas $(-4, f(-4))$."
    ],
    "correctIndex": 3,
    "explanation": "$f''(x) = 2(4+x)$, que se anula em $x = -4$ e muda de sinal (negativa para $x<-4$ e positiva para $x>-4$). Logo $(-4, f(-4))$ é ponto de inflexão."
  },
  {
    "id": 54,
    "topic": "2.ª Derivada (12.º ano)",
    "source": "Ficha 3 · Ex. 26 (TI 12.º 2013)",
    "question": "Seja $f$ uma função de domínio $\\mathbb{R}$ cuja segunda derivada é definida por $f''(x) = e^{-x}x^2(x-1)$. Qual das afirmações seguintes é verdadeira?",
    "options": [
      "O gráfico de $f$ tem exatamente quatro pontos de inflexão.",
      "O gráfico de $f$ tem exatamente três pontos de inflexão.",
      "O gráfico de $f$ tem exatamente dois pontos de inflexão.",
      "O gráfico de $f$ tem exatamente um ponto de inflexão."
    ],
    "correctIndex": 3,
    "explanation": "Como $e^{-x} > 0$ e $x^2 \\ge 0$ (não muda de sinal em $x=0$), o sinal de $f''(x)$ depende apenas de $(x-1)$. Assim, $f''$ muda de sinal apenas em $x = 1$, pelo que existe exatamente um ponto de inflexão."
  },
  {
    "id": 55,
    "topic": "2.ª Derivada (12.º ano)",
    "source": "Ficha 3 · Ex. 27 (Exame 2012)",
    "question": "Na figura está representada parte do gráfico de $h''$, segunda derivada de $h$. Em qual das opções seguintes pode estar representada parte do gráfico de $h$?",
    "svg": "<svg viewBox=\"0 0 240 180\" class=\"math-svg\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\"><line x1=\"14\" y1=\"103.7\" x2=\"228\" y2=\"103.7\" class=\"svg-axis\"/><polygon points=\"230,103.7 224,100.7 224,106.7\" class=\"svg-axis-arrow\"/><text x=\"230\" y=\"115.7\" class=\"svg-axis-label\">x</text><line x1=\"120.0\" y1=\"168\" x2=\"120.0\" y2=\"10\" class=\"svg-axis\"/><polygon points=\"120.0,8 117.0,14 123.0,14\" class=\"svg-axis-arrow\"/><text x=\"127.0\" y=\"15\" class=\"svg-axis-label\">y</text><text x=\"110.0\" y=\"115.7\" class=\"svg-tick-label\">O</text><path d=\"M 30.8 140.0 L 31.8 140.0 L 32.9 139.9 L 34.0 139.9 L 35.1 139.8 L 36.2 139.7 L 37.3 139.7 L 38.4 139.6 L 39.5 139.5 L 40.6 139.5 L 41.7 139.4 L 42.8 139.3 L 43.9 139.2 L 45.0 139.2 L 46.1 139.1 L 47.1 139.0 L 48.2 138.9 L 49.3 138.8 L 50.4 138.7 L 51.5 138.6 L 52.6 138.5 L 53.7 138.4 L 54.8 138.3 L 55.9 138.2 L 57.0 138.1 L 58.1 138.0 L 59.2 137.9 L 60.3 137.8 L 61.4 137.7 L 62.4 137.5 L 63.5 137.4 L 64.6 137.3 L 65.7 137.2 L 66.8 137.0 L 67.9 136.9 L 69.0 136.7 L 70.1 136.6 L 71.2 136.4 L 72.3 136.3 L 73.4 136.1 L 74.5 136.0 L 75.6 135.8 L 76.7 135.6 L 77.7 135.4 L 78.8 135.2 L 79.9 135.1 L 81.0 134.9 L 82.1 134.7 L 83.2 134.5 L 84.3 134.2 L 85.4 134.0 L 86.5 133.8 L 87.6 133.6 L 88.7 133.3 L 89.8 133.1 L 90.9 132.8 L 92.0 132.6 L 93.0 132.3 L 94.1 132.0 L 95.2 131.8 L 96.3 131.5 L 97.4 131.2 L 98.5 130.9 L 99.6 130.6 L 100.7 130.3 L 101.8 129.9 L 102.9 129.6 L 104.0 129.2 L 105.1 128.9 L 106.2 128.5 L 107.2 128.1 L 108.3 127.8 L 109.4 127.4 L 110.5 126.9 L 111.6 126.5 L 112.7 126.1 L 113.8 125.7 L 114.9 125.2 L 116.0 124.7 L 117.1 124.2 L 118.2 123.7 L 119.3 123.2 L 120.4 122.7 L 121.5 122.2 L 122.5 121.6 L 123.6 121.1 L 124.7 120.5 L 125.8 119.9 L 126.9 119.2 L 128.0 118.6 L 129.1 118.0 L 130.2 117.3 L 131.3 116.6 L 132.4 115.9 L 133.5 115.2 L 134.6 114.4 L 135.7 113.6 L 136.8 112.9 L 137.9 112.0 L 138.9 111.2 L 140.0 110.4 L 141.1 109.5 L 142.2 108.6 L 143.3 107.6 L 144.4 106.7 L 145.5 105.7 L 146.6 104.7 L 147.7 103.6 L 148.8 102.6 L 149.9 101.5 L 151.0 100.3 L 152.1 99.2 L 153.2 98.0 L 154.2 96.8 L 155.3 95.5 L 156.4 94.2 L 157.5 92.9 L 158.6 91.5 L 159.7 90.1 L 160.8 88.7 L 161.9 87.2 L 163.0 85.6 L 164.1 84.1 L 165.2 82.5 L 166.3 80.8 L 167.4 79.1 L 168.4 77.3 L 169.5 75.5 L 170.6 73.7 L 171.7 71.8 L 172.8 69.8 L 173.9 67.8 L 175.0 65.8 L 176.1 63.6 L 177.2 61.5 L 178.3 59.2 L 179.4 56.9 L 180.5 54.6 L 181.6 52.1 L 182.7 49.6 L 183.8 47.0\" class=\"svg-curve\" fill=\"none\"/><text x=\"174.2\" y=\"37.9\" class=\"svg-func-label\">h''</text></svg>",
    "options": [
      "<svg viewBox=\"0 0 195 135\" class=\"math-svg\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\"><line x1=\"14\" y1=\"73.7\" x2=\"183\" y2=\"73.7\" class=\"svg-axis\"/><polygon points=\"185,73.7 179,70.7 179,76.7\" class=\"svg-axis-arrow\"/><text x=\"185\" y=\"85.7\" class=\"svg-axis-label\">x</text><line x1=\"94.9\" y1=\"123\" x2=\"94.9\" y2=\"10\" class=\"svg-axis\"/><polygon points=\"94.9,8 91.9,14 97.9,14\" class=\"svg-axis-arrow\"/><text x=\"101.9\" y=\"15\" class=\"svg-axis-label\">y</text><text x=\"84.9\" y=\"85.7\" class=\"svg-tick-label\">O</text><path d=\"M 49.3 132.6 L 50.2 128.5 L 51.2 124.4 L 52.2 120.6 L 53.2 116.8 L 54.1 113.2 L 55.1 109.8 L 56.1 106.5 L 57.0 103.3 L 58.0 100.3 L 59.0 97.4 L 59.9 94.6 L 60.9 91.9 L 61.9 89.4 L 62.9 87.0 L 63.8 84.7 L 64.8 82.6 L 65.8 80.5 L 66.7 78.6 L 67.7 76.8 L 68.7 75.1 L 69.7 73.5 L 70.6 72.0 L 71.6 70.6 L 72.6 69.3 L 73.5 68.1 L 74.5 67.0 L 75.5 66.0 L 76.5 65.1 L 77.4 64.3 L 78.4 63.5 L 79.4 62.9 L 80.3 62.3 L 81.3 61.8 L 82.3 61.4 L 83.2 61.0 L 84.2 60.7 L 85.2 60.5 L 86.2 60.4 L 87.1 60.3 L 88.1 60.3 L 89.1 60.3 L 90.0 60.4 L 91.0 60.6 L 92.0 60.8 L 93.0 61.1 L 93.9 61.4 L 94.9 61.7 L 95.9 62.1 L 96.8 62.6 L 97.8 63.0 L 98.8 63.5 L 99.8 64.1 L 100.7 64.7 L 101.7 65.3 L 102.7 65.9 L 103.6 66.6 L 104.6 67.3 L 105.6 68.0 L 106.5 68.7 L 107.5 69.4 L 108.5 70.2 L 109.5 70.9 L 110.4 71.7 L 111.4 72.5 L 112.4 73.3 L 113.3 74.0 L 114.3 74.8 L 115.3 75.6 L 116.3 76.4 L 117.2 77.1 L 118.2 77.9 L 119.2 78.6 L 120.1 79.3 L 121.1 80.0 L 122.1 80.7 L 123.1 81.4 L 124.0 82.0 L 125.0 82.6 L 126.0 83.2 L 126.9 83.8 L 127.9 84.3 L 128.9 84.8 L 129.8 85.2 L 130.8 85.6 L 131.8 86.0 L 132.8 86.3 L 133.7 86.6 L 134.7 86.8 L 135.7 86.9 L 136.6 87.0 L 137.6 87.1 L 138.6 87.1 L 139.6 87.0 L 140.5 86.9 L 141.5 86.7 L 142.5 86.4 L 143.4 86.0 L 144.4 85.6 L 145.4 85.1 L 146.4 84.5 L 147.3 83.9 L 148.3 83.1 L 149.3 82.3 L 150.2 81.4 L 151.2 80.4 L 152.2 79.3 L 153.1 78.1 L 154.1 76.8 L 155.1 75.4 L 156.1 74.0 L 157.0 72.4 L 158.0 70.7 L 159.0 68.9 L 159.9 66.9 L 160.9 64.9 L 161.9 62.7 L 162.9 60.5 L 163.8 58.1 L 164.8 55.6 L 165.8 52.9 L 166.7 50.2\" class=\"svg-curve\" fill=\"none\"/></svg>",
      "<svg viewBox=\"0 0 195 135\" class=\"math-svg\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\"><line x1=\"14\" y1=\"73.7\" x2=\"183\" y2=\"73.7\" class=\"svg-axis\"/><polygon points=\"185,73.7 179,70.7 179,76.7\" class=\"svg-axis-arrow\"/><text x=\"185\" y=\"85.7\" class=\"svg-axis-label\">x</text><line x1=\"94.9\" y1=\"123\" x2=\"94.9\" y2=\"10\" class=\"svg-axis\"/><polygon points=\"94.9,8 91.9,14 97.9,14\" class=\"svg-axis-arrow\"/><text x=\"101.9\" y=\"15\" class=\"svg-axis-label\">y</text><text x=\"84.9\" y=\"85.7\" class=\"svg-tick-label\">O</text><path d=\"M 30.8 84.3 L 31.8 84.2 L 32.8 84.2 L 33.7 84.1 L 34.7 84.0 L 35.7 84.0 L 36.6 83.9 L 37.6 83.9 L 38.6 83.8 L 39.6 83.8 L 40.5 83.7 L 41.5 83.6 L 42.5 83.6 L 43.4 83.5 L 44.4 83.4 L 45.4 83.4 L 46.4 83.3 L 47.3 83.2 L 48.3 83.2 L 49.3 83.1 L 50.2 83.0 L 51.2 82.9 L 52.2 82.8 L 53.2 82.7 L 54.1 82.7 L 55.1 82.6 L 56.1 82.5 L 57.0 82.4 L 58.0 82.3 L 59.0 82.2 L 59.9 82.1 L 60.9 82.0 L 61.9 81.9 L 62.9 81.7 L 63.8 81.6 L 64.8 81.5 L 65.8 81.4 L 66.7 81.3 L 67.7 81.1 L 68.7 81.0 L 69.7 80.9 L 70.6 80.7 L 71.6 80.6 L 72.6 80.4 L 73.5 80.3 L 74.5 80.1 L 75.5 80.0 L 76.5 79.8 L 77.4 79.7 L 78.4 79.5 L 79.4 79.3 L 80.3 79.1 L 81.3 78.9 L 82.3 78.7 L 83.2 78.6 L 84.2 78.4 L 85.2 78.1 L 86.2 77.9 L 87.1 77.7 L 88.1 77.5 L 89.1 77.3 L 90.0 77.0 L 91.0 76.8 L 92.0 76.5 L 93.0 76.3 L 93.9 76.0 L 94.9 75.8 L 95.9 75.5 L 96.8 75.2 L 97.8 74.9 L 98.8 74.6 L 99.8 74.3 L 100.7 74.0 L 101.7 73.7 L 102.7 73.3 L 103.6 73.0 L 104.6 72.6 L 105.6 72.3 L 106.5 71.9 L 107.5 71.5 L 108.5 71.1 L 109.5 70.7 L 110.4 70.3 L 111.4 69.9 L 112.4 69.5 L 113.3 69.0 L 114.3 68.6 L 115.3 68.1 L 116.3 67.6 L 117.2 67.1 L 118.2 66.6 L 119.2 66.1 L 120.1 65.5 L 121.1 65.0 L 122.1 64.4 L 123.1 63.8 L 124.0 63.3 L 125.0 62.6 L 126.0 62.0 L 126.9 61.4 L 127.9 60.7 L 128.9 60.0 L 129.8 59.3 L 130.8 58.6 L 131.8 57.9 L 132.8 57.1 L 133.7 56.3 L 134.7 55.5 L 135.7 54.7 L 136.6 53.9 L 137.6 53.0 L 138.6 52.1 L 139.6 51.2 L 140.5 50.3 L 141.5 49.3 L 142.5 48.3 L 143.4 47.3 L 144.4 46.3 L 145.4 45.2 L 146.4 44.1 L 147.3 43.0 L 148.3 41.8 L 149.3 40.7 L 150.2 39.4 L 151.2 38.2 L 152.2 36.9 L 153.1 35.6 L 154.1 34.2 L 155.1 32.8 L 156.1 31.4 L 157.0 29.9 L 158.0 28.4 L 159.0 26.9 L 159.9 25.3 L 160.9 23.7 L 161.9 22.0 L 162.9 20.3 L 163.8 18.5 L 164.8 16.7 L 165.8 14.8 L 166.7 12.9\" class=\"svg-curve\" fill=\"none\"/></svg>",
      "<svg viewBox=\"0 0 195 135\" class=\"math-svg\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\"><line x1=\"14\" y1=\"73.7\" x2=\"183\" y2=\"73.7\" class=\"svg-axis\"/><polygon points=\"185,73.7 179,70.7 179,76.7\" class=\"svg-axis-arrow\"/><text x=\"185\" y=\"85.7\" class=\"svg-axis-label\">x</text><line x1=\"94.9\" y1=\"123\" x2=\"94.9\" y2=\"10\" class=\"svg-axis\"/><polygon points=\"94.9,8 91.9,14 97.9,14\" class=\"svg-axis-arrow\"/><text x=\"101.9\" y=\"15\" class=\"svg-axis-label\">y</text><text x=\"84.9\" y=\"85.7\" class=\"svg-tick-label\">O</text><path d=\"M 40.5 0.0 L 41.5 2.6 L 42.5 5.2 L 43.4 7.8 L 44.4 10.3 L 45.4 12.8 L 46.4 15.2 L 47.3 17.6 L 48.3 20.0 L 49.3 22.3 L 50.2 24.6 L 51.2 26.9 L 52.2 29.1 L 53.2 31.3 L 54.1 33.5 L 55.1 35.6 L 56.1 37.7 L 57.0 39.8 L 58.0 41.8 L 59.0 43.8 L 59.9 45.7 L 60.9 47.6 L 61.9 49.5 L 62.9 51.4 L 63.8 53.2 L 64.8 54.9 L 65.8 56.7 L 66.7 58.4 L 67.7 60.1 L 68.7 61.7 L 69.7 63.3 L 70.6 64.8 L 71.6 66.4 L 72.6 67.9 L 73.5 69.3 L 74.5 70.7 L 75.5 72.1 L 76.5 73.5 L 77.4 74.8 L 78.4 76.0 L 79.4 77.3 L 80.3 78.5 L 81.3 79.7 L 82.3 80.8 L 83.2 81.9 L 84.2 83.0 L 85.2 84.0 L 86.2 85.0 L 87.1 85.9 L 88.1 86.9 L 89.1 87.7 L 90.0 88.6 L 91.0 89.4 L 92.0 90.2 L 93.0 90.9 L 93.9 91.6 L 94.9 92.3 L 95.9 93.0 L 96.8 93.6 L 97.8 94.1 L 98.8 94.7 L 99.8 95.2 L 100.7 95.6 L 101.7 96.0 L 102.7 96.4 L 103.6 96.8 L 104.6 97.1 L 105.6 97.4 L 106.5 97.6 L 107.5 97.9 L 108.5 98.0 L 109.5 98.2 L 110.4 98.3 L 111.4 98.4 L 112.4 98.4 L 113.3 98.4 L 114.3 98.4 L 115.3 98.3 L 116.3 98.2 L 117.2 98.0 L 118.2 97.9 L 119.2 97.7 L 120.1 97.4 L 121.1 97.1 L 122.1 96.8 L 123.1 96.5 L 124.0 96.1 L 125.0 95.6 L 126.0 95.2 L 126.9 94.7 L 127.9 94.2 L 128.9 93.6 L 129.8 93.0 L 130.8 92.4 L 131.8 91.7 L 132.8 91.0 L 133.7 90.2 L 134.7 89.5 L 135.7 88.6 L 136.6 87.8 L 137.6 86.9 L 138.6 86.0 L 139.6 85.0 L 140.5 84.0 L 141.5 83.0 L 142.5 82.0 L 143.4 80.9 L 144.4 79.7 L 145.4 78.6 L 146.4 77.4 L 147.3 76.1 L 148.3 74.8 L 149.3 73.5 L 150.2 72.2 L 151.2 70.8 L 152.2 69.4 L 153.1 67.9 L 154.1 66.4 L 155.1 64.9 L 156.1 63.4 L 157.0 61.8 L 158.0 60.1 L 159.0 58.5 L 159.9 56.8 L 160.9 55.0 L 161.9 53.3 L 162.9 51.5 L 163.8 49.6 L 164.8 47.8 L 165.8 45.8 L 166.7 43.9\" class=\"svg-curve\" fill=\"none\"/></svg>",
      "<svg viewBox=\"0 0 195 135\" class=\"math-svg\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\"><line x1=\"14\" y1=\"73.7\" x2=\"183\" y2=\"73.7\" class=\"svg-axis\"/><polygon points=\"185,73.7 179,70.7 179,76.7\" class=\"svg-axis-arrow\"/><text x=\"185\" y=\"85.7\" class=\"svg-axis-label\">x</text><line x1=\"94.9\" y1=\"123\" x2=\"94.9\" y2=\"10\" class=\"svg-axis\"/><polygon points=\"94.9,8 91.9,14 97.9,14\" class=\"svg-axis-arrow\"/><text x=\"101.9\" y=\"15\" class=\"svg-axis-label\">y</text><text x=\"84.9\" y=\"85.7\" class=\"svg-tick-label\">O</text><path d=\"M 30.8 94.3 L 31.8 91.8 L 32.8 89.4 L 33.7 87.1 L 34.7 85.0 L 35.7 82.9 L 36.6 81.0 L 37.6 79.2 L 38.6 77.5 L 39.6 75.9 L 40.5 74.4 L 41.5 73.0 L 42.5 71.6 L 43.4 70.4 L 44.4 69.3 L 45.4 68.3 L 46.4 67.4 L 47.3 66.5 L 48.3 65.8 L 49.3 65.1 L 50.2 64.5 L 51.2 64.0 L 52.2 63.5 L 53.2 63.1 L 54.1 62.8 L 55.1 62.6 L 56.1 62.4 L 57.0 62.3 L 58.0 62.2 L 59.0 62.2 L 59.9 62.3 L 60.9 62.4 L 61.9 62.6 L 62.9 62.8 L 63.8 63.1 L 64.8 63.4 L 65.8 63.7 L 66.7 64.1 L 67.7 64.5 L 68.7 65.0 L 69.7 65.5 L 70.6 66.0 L 71.6 66.6 L 72.6 67.2 L 73.5 67.8 L 74.5 68.4 L 75.5 69.0 L 76.5 69.7 L 77.4 70.3 L 78.4 71.0 L 79.4 71.7 L 80.3 72.4 L 81.3 73.1 L 82.3 73.8 L 83.2 74.5 L 84.2 75.2 L 85.2 75.9 L 86.2 76.6 L 87.1 77.3 L 88.1 77.9 L 89.1 78.6 L 90.0 79.2 L 91.0 79.8 L 92.0 80.4 L 93.0 81.0 L 93.9 81.5 L 94.9 82.0 L 95.9 82.5 L 96.8 83.0 L 97.8 83.4 L 98.8 83.8 L 99.8 84.1 L 100.7 81.7 L 101.7 82.3 L 102.7 82.8 L 103.6 83.2 L 104.6 83.5 L 105.6 83.8 L 106.5 83.9 L 107.5 84.0 L 108.5 84.0 L 109.5 83.8 L 110.4 83.6 L 111.4 83.4 L 112.4 83.0 L 113.3 82.5 L 114.3 82.0 L 115.3 81.3 L 116.3 80.6 L 117.2 79.8 L 118.2 78.9 L 119.2 77.9 L 120.1 76.8 L 121.1 75.6 L 122.1 74.3 L 123.1 73.0 L 124.0 71.5 L 125.0 70.0 L 126.0 68.4 L 126.9 66.7 L 127.9 64.9 L 128.9 63.0 L 129.8 61.1 L 130.8 59.0 L 131.8 56.8 L 132.8 54.6 L 133.7 52.3 L 134.7 49.9 L 135.7 47.4 L 136.6 44.8 L 137.6 42.1 L 138.6 39.3 L 139.6 36.5 L 140.5 33.5 L 141.5 30.5 L 142.5 27.4 L 143.4 24.2 L 144.4 20.9 L 145.4 17.5 L 146.4 14.0 L 147.3 10.4 L 148.3 6.8 L 149.3 3.0\" class=\"svg-curve\" fill=\"none\"/></svg>"
    ],
    "correctIndex": 0,
    "explanation": "$h''$ tem um único zero positivo $a > 0$, passando de negativa para positiva. Assim, $h$ tem concavidade para baixo em $]-\\infty, a[$ e para cima em $]a, +\\infty[$, com inflexão para $x = a > 0$."
  },
  {
    "id": 56,
    "topic": "2.ª Derivada (12.º ano)",
    "source": "Ficha 3 · Ex. 29 (Exame 2012)",
    "question": "Na figura está representada parte do gráfico de uma função $f$ de domínio $\\mathbb{R}$. Qual dos valores seguintes pode ser positivo?",
    "svg": "<svg viewBox=\"0 0 240 180\" class=\"math-svg\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\"><line x1=\"14\" y1=\"90.0\" x2=\"228\" y2=\"90.0\" class=\"svg-axis\"/><polygon points=\"230,90.0 224,87.0 224,93.0\" class=\"svg-axis-arrow\"/><text x=\"230\" y=\"102.0\" class=\"svg-axis-label\">x</text><line x1=\"149.1\" y1=\"168\" x2=\"149.1\" y2=\"10\" class=\"svg-axis\"/><polygon points=\"149.1,8 146.1,14 152.1,14\" class=\"svg-axis-arrow\"/><text x=\"156.1\" y=\"15\" class=\"svg-axis-label\">y</text><text x=\"139.1\" y=\"102.0\" class=\"svg-tick-label\">O</text><line x1=\"61.7\" y1=\"87.0\" x2=\"61.7\" y2=\"93.0\" class=\"svg-axis\"/><text x=\"61.7\" y=\"103.0\" text-anchor=\"middle\" class=\"svg-tick-label\">-3</text><line x1=\"90.9\" y1=\"87.0\" x2=\"90.9\" y2=\"93.0\" class=\"svg-axis\"/><text x=\"90.9\" y=\"103.0\" text-anchor=\"middle\" class=\"svg-tick-label\">-2</text><line x1=\"120.0\" y1=\"87.0\" x2=\"120.0\" y2=\"93.0\" class=\"svg-axis\"/><text x=\"120.0\" y=\"103.0\" text-anchor=\"middle\" class=\"svg-tick-label\">-1</text><line x1=\"178.3\" y1=\"87.0\" x2=\"178.3\" y2=\"93.0\" class=\"svg-axis\"/><text x=\"178.3\" y=\"103.0\" text-anchor=\"middle\" class=\"svg-tick-label\">1</text><line x1=\"146.1\" y1=\"123.6\" x2=\"152.1\" y2=\"123.6\" class=\"svg-axis\"/><text x=\"142.1\" y=\"127.1\" text-anchor=\"end\" class=\"svg-tick-label\">-1</text><line x1=\"146.1\" y1=\"56.4\" x2=\"152.1\" y2=\"56.4\" class=\"svg-axis\"/><text x=\"142.1\" y=\"59.9\" text-anchor=\"end\" class=\"svg-tick-label\">1</text><path d=\"M 39.5 -8.9 L 40.6 -4.3 L 41.8 0.1 L 42.9 4.4 L 44.0 8.5 L 45.1 12.5 L 46.3 16.4 L 47.4 20.1 L 48.5 23.7 L 49.6 27.1 L 50.8 30.4 L 51.9 33.6 L 53.0 36.7 L 54.1 39.6 L 55.3 42.5 L 56.4 45.1 L 57.5 47.7 L 58.6 50.2 L 59.8 52.5 L 60.9 54.8 L 62.0 56.9 L 63.1 58.9 L 64.3 60.8 L 65.4 62.7 L 66.5 64.4 L 67.6 66.0 L 68.8 67.5 L 69.9 68.9 L 71.0 70.2 L 72.1 71.5 L 73.2 72.6 L 74.4 73.7 L 75.5 74.6 L 76.6 75.5 L 77.7 76.4 L 78.9 77.1 L 80.0 77.7 L 81.1 78.3 L 82.2 78.8 L 83.4 79.3 L 84.5 79.7 L 85.6 80.0 L 86.7 80.2 L 87.9 80.4 L 89.0 80.5 L 90.1 80.6 L 91.2 80.6 L 92.4 80.5 L 93.5 80.4 L 94.6 80.3 L 95.7 80.1 L 96.9 79.9 L 98.0 79.6 L 99.1 79.3 L 100.2 78.9 L 101.3 78.5 L 102.5 78.1 L 103.6 77.6 L 104.7 77.1 L 105.8 76.6 L 107.0 76.1 L 108.1 75.5 L 109.2 74.9 L 110.3 74.3 L 111.5 73.6 L 112.6 73.0 L 113.7 72.3 L 114.8 71.7 L 116.0 71.0 L 117.1 70.3 L 118.2 69.6 L 119.3 68.9 L 120.5 68.2 L 121.6 67.5 L 122.7 66.8 L 123.8 66.1 L 125.0 65.4 L 126.1 64.7 L 127.2 64.1 L 128.3 63.4 L 129.5 62.8 L 130.6 62.2 L 131.7 61.6 L 132.8 61.0 L 133.9 60.4 L 135.1 59.9 L 136.2 59.4 L 137.3 58.9 L 138.4 58.5 L 139.6 58.1 L 140.7 57.7 L 141.8 57.4 L 142.9 57.1 L 144.1 56.9 L 145.2 56.7 L 146.3 56.5 L 147.4 56.4 L 148.6 56.4 L 149.7 56.4 L 150.8 56.4 L 151.9 56.5 L 153.1 56.7 L 154.2 56.9 L 155.3 57.2 L 156.4 57.6 L 157.6 58.0 L 158.7 58.5 L 159.8 59.1 L 160.9 59.7 L 162.0 60.5 L 163.2 61.2 L 164.3 62.1 L 165.4 63.1 L 166.5 64.1 L 167.7 65.3 L 168.8 66.5 L 169.9 67.8 L 171.0 69.2 L 172.2 70.7 L 173.3 72.3 L 174.4 74.0 L 175.5 75.8 L 176.7 77.7 L 177.8 79.7 L 178.9 81.8 L 180.0 84.0 L 181.2 86.3 L 182.3 88.8 L 183.4 91.3 L 184.5 94.0 L 185.7 96.8 L 186.8 99.7 L 187.9 102.7 L 189.0 105.9 L 190.2 109.2 L 191.3 112.6 L 192.4 116.2 L 193.5 119.9 L 194.6 123.7 L 195.8 127.7\" class=\"svg-curve\" fill=\"none\"/><text x=\"187.0\" y=\"147.2\" class=\"svg-func-label\">f</text></svg>",
    "options": [
      "$f'(1)$",
      "$f'(-3)$",
      "$f''(-3)$",
      "$f''(1)$"
    ],
    "correctIndex": 2,
    "explanation": "Em $x=-3$ e $x=1$ a função é decrescente ($f'(-3)<0, f'(1)<0$). Em $x=1$ a concavidade é voltada para baixo ($f''(1)<0$), enquanto em $x=-3$ está voltada para cima ($f''(-3) > 0$)."
  },
  {
    "id": 57,
    "topic": "2.ª Derivada (12.º ano)",
    "source": "Ficha 3 · Ex. 33 (Exame 2011)",
    "question": "Na figura está representada parte do gráfico de uma função polinomial $f$, de grau $4$. Qual das expressões seguintes pode definir a segunda derivada $f''$?",
    "svg": "<svg viewBox=\"0 0 240 180\" class=\"math-svg\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\"><line x1=\"14\" y1=\"83.3\" x2=\"228\" y2=\"83.3\" class=\"svg-axis\"/><polygon points=\"230,83.3 224,80.3 224,86.3\" class=\"svg-axis-arrow\"/><text x=\"230\" y=\"95.3\" class=\"svg-axis-label\">x</text><line x1=\"120.0\" y1=\"168\" x2=\"120.0\" y2=\"10\" class=\"svg-axis\"/><polygon points=\"120.0,8 117.0,14 123.0,14\" class=\"svg-axis-arrow\"/><text x=\"127.0\" y=\"15\" class=\"svg-axis-label\">y</text><text x=\"110.0\" y=\"95.3\" class=\"svg-tick-label\">O</text><path d=\"M 28.2 40.9 L 29.5 52.3 L 30.8 62.9 L 32.1 72.7 L 33.4 81.9 L 34.8 90.5 L 36.1 98.4 L 37.4 105.7 L 38.7 112.4 L 40.0 118.5 L 41.3 124.1 L 42.6 129.1 L 43.9 133.7 L 45.2 137.8 L 46.6 141.4 L 47.9 144.6 L 49.2 147.4 L 50.5 149.8 L 51.8 151.7 L 53.1 153.4 L 54.4 154.7 L 55.7 155.6 L 57.1 156.3 L 58.4 156.7 L 59.7 156.8 L 61.0 156.6 L 62.3 156.2 L 63.6 155.6 L 64.9 154.8 L 66.2 153.8 L 67.5 152.6 L 68.9 151.2 L 70.2 149.7 L 71.5 148.1 L 72.8 146.4 L 74.1 144.5 L 75.4 142.6 L 76.7 140.6 L 78.0 138.5 L 79.3 136.3 L 80.7 134.1 L 82.0 131.9 L 83.3 129.6 L 84.6 127.3 L 85.9 125.1 L 87.2 122.8 L 88.5 120.6 L 89.8 118.3 L 91.1 116.1 L 92.5 114.0 L 93.8 111.9 L 95.1 109.8 L 96.4 107.8 L 97.7 105.9 L 99.0 104.1 L 100.3 102.3 L 101.6 100.6 L 103.0 99.0 L 104.3 97.6 L 105.6 96.2 L 106.9 94.9 L 108.2 93.7 L 109.5 92.7 L 110.8 91.8 L 112.1 90.9 L 113.4 90.2 L 114.8 89.7 L 116.1 89.2 L 117.4 88.9 L 118.7 88.7 L 120.0 88.7 L 121.3 88.7 L 122.6 88.9 L 123.9 89.2 L 125.2 89.7 L 126.6 90.2 L 127.9 90.9 L 129.2 91.8 L 130.5 92.7 L 131.8 93.7 L 133.1 94.9 L 134.4 96.2 L 135.7 97.6 L 137.0 99.0 L 138.4 100.6 L 139.7 102.3 L 141.0 104.1 L 142.3 105.9 L 143.6 107.8 L 144.9 109.8 L 146.2 111.9 L 147.5 114.0 L 148.9 116.1 L 150.2 118.3 L 151.5 120.6 L 152.8 122.8 L 154.1 125.1 L 155.4 127.3 L 156.7 129.6 L 158.0 131.9 L 159.3 134.1 L 160.7 136.3 L 162.0 138.5 L 163.3 140.6 L 164.6 142.6 L 165.9 144.5 L 167.2 146.4 L 168.5 148.1 L 169.8 149.7 L 171.1 151.2 L 172.5 152.6 L 173.8 153.8 L 175.1 154.8 L 176.4 155.6 L 177.7 156.2 L 179.0 156.6 L 180.3 156.8 L 181.6 156.7 L 182.9 156.3 L 184.3 155.6 L 185.6 154.7 L 186.9 153.4 L 188.2 151.7 L 189.5 149.8 L 190.8 147.4 L 192.1 144.6 L 193.4 141.4 L 194.8 137.8 L 196.1 133.7 L 197.4 129.1 L 198.7 124.1 L 200.0 118.5 L 201.3 112.4 L 202.6 105.7 L 203.9 98.4 L 205.2 90.5 L 206.6 81.9 L 207.9 72.7 L 209.2 62.9 L 210.5 52.3 L 211.8 40.9\" class=\"svg-curve\" fill=\"none\"/><text x=\"41.0\" y=\"34.8\" class=\"svg-func-label\">f</text></svg>",
    "options": [
      "$(x-3)^2$",
      "$(x+3)^2$",
      "$9 - x^2$",
      "$x^2 - 9$"
    ],
    "correctIndex": 3,
    "explanation": "O gráfico tem concavidade para cima à esquerda e à direita, e para baixo numa vizinhança de $0$. Logo $f''$ deve ser negativa entre os dois zeros e positiva fora, como em $x^2 - 9$."
  },
  {
    "id": 58,
    "topic": "2.ª Derivada (12.º ano)",
    "source": "Ficha 3 · Ex. 37 (TI 12.º 2011)",
    "question": "Na figura está o gráfico de uma função $f$ de domínio $]1, 3[$, com primeira e segunda derivadas finitas em todo o domínio. Para qualquer $x \\in ]1, 3[$, qual das afirmações é verdadeira?",
    "svg": "<svg viewBox=\"0 0 240 180\" class=\"math-svg\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\"><line x1=\"14\" y1=\"144.0\" x2=\"228\" y2=\"144.0\" class=\"svg-axis\"/><polygon points=\"230,144.0 224,141.0 224,147.0\" class=\"svg-axis-arrow\"/><text x=\"230\" y=\"156.0\" class=\"svg-axis-label\">x</text><line x1=\"37.4\" y1=\"168\" x2=\"37.4\" y2=\"10\" class=\"svg-axis\"/><polygon points=\"37.4,8 34.4,14 40.4,14\" class=\"svg-axis-arrow\"/><text x=\"44.4\" y=\"15\" class=\"svg-axis-label\">y</text><text x=\"27.4\" y=\"156.0\" class=\"svg-tick-label\">O</text><line x1=\"86.0\" y1=\"141.0\" x2=\"86.0\" y2=\"147.0\" class=\"svg-axis\"/><text x=\"86.0\" y=\"157.0\" text-anchor=\"middle\" class=\"svg-tick-label\">1</text><line x1=\"183.1\" y1=\"141.0\" x2=\"183.1\" y2=\"147.0\" class=\"svg-axis\"/><text x=\"183.1\" y=\"157.0\" text-anchor=\"middle\" class=\"svg-tick-label\">3</text><line x1=\"86.0\" y1=\"144.0\" x2=\"86.0\" y2=\"96.7\" class=\"svg-dashed\"/><line x1=\"183.1\" y1=\"144.0\" x2=\"183.1\" y2=\"42.9\" class=\"svg-dashed\"/><path d=\"M 86.0 96.7 L 86.7 95.9 L 87.4 95.1 L 88.1 94.4 L 88.8 93.6 L 89.5 92.9 L 90.2 92.2 L 90.9 91.5 L 91.6 90.8 L 92.2 90.2 L 92.9 89.6 L 93.6 88.9 L 94.3 88.3 L 95.0 87.7 L 95.7 87.1 L 96.4 86.5 L 97.1 86.0 L 97.8 85.4 L 98.5 84.8 L 99.2 84.3 L 99.9 83.8 L 100.6 83.2 L 101.3 82.7 L 102.0 82.2 L 102.7 81.7 L 103.3 81.2 L 104.0 80.7 L 104.7 80.2 L 105.4 79.7 L 106.1 79.2 L 106.8 78.8 L 107.5 78.3 L 108.2 77.8 L 108.9 77.4 L 109.6 76.9 L 110.3 76.5 L 111.0 76.1 L 111.7 75.6 L 112.4 75.2 L 113.1 74.8 L 113.8 74.3 L 114.4 73.9 L 115.1 73.5 L 115.8 73.1 L 116.5 72.7 L 117.2 72.3 L 117.9 71.9 L 118.6 71.5 L 119.3 71.1 L 120.0 70.7 L 120.7 70.3 L 121.4 69.9 L 122.1 69.5 L 122.8 69.1 L 123.5 68.7 L 124.2 68.4 L 124.9 68.0 L 125.6 67.6 L 126.2 67.3 L 126.9 66.9 L 127.6 66.5 L 128.3 66.2 L 129.0 65.8 L 129.7 65.5 L 130.4 65.1 L 131.1 64.8 L 131.8 64.4 L 132.5 64.1 L 133.2 63.7 L 133.9 63.4 L 134.6 63.0 L 135.3 62.7 L 136.0 62.4 L 136.7 62.0 L 137.3 61.7 L 138.0 61.4 L 138.7 61.0 L 139.4 60.7 L 140.1 60.4 L 140.8 60.1 L 141.5 59.7 L 142.2 59.4 L 142.9 59.1 L 143.6 58.8 L 144.3 58.5 L 145.0 58.2 L 145.7 57.8 L 146.4 57.5 L 147.1 57.2 L 147.8 56.9 L 148.4 56.6 L 149.1 56.3 L 149.8 56.0 L 150.5 55.7 L 151.2 55.4 L 151.9 55.1 L 152.6 54.8 L 153.3 54.5 L 154.0 54.2 L 154.7 53.9 L 155.4 53.6 L 156.1 53.3 L 156.8 53.1 L 157.5 52.8 L 158.2 52.5 L 158.9 52.2 L 159.6 51.9 L 160.2 51.6 L 160.9 51.4 L 161.6 51.1 L 162.3 50.8 L 163.0 50.5 L 163.7 50.2 L 164.4 50.0 L 165.1 49.7 L 165.8 49.4 L 166.5 49.1 L 167.2 48.9 L 167.9 48.6 L 168.6 48.3 L 169.3 48.1 L 170.0 47.8 L 170.7 47.5 L 171.3 47.3 L 172.0 47.0 L 172.7 46.7 L 173.4 46.5 L 174.1 46.2 L 174.8 45.9 L 175.5 45.7 L 176.2 45.4 L 176.9 45.2 L 177.6 44.9 L 178.3 44.6 L 179.0 44.4 L 179.7 44.1 L 180.4 43.9 L 181.1 43.6 L 181.8 43.4 L 182.4 43.1 L 183.1 42.9\" class=\"svg-curve\" fill=\"none\"/><circle cx=\"86.0\" cy=\"96.7\" r=\"3.4\" class=\"svg-open-point\"/><circle cx=\"183.1\" cy=\"42.9\" r=\"3.4\" class=\"svg-open-point\"/><text x=\"134.6\" y=\"40.0\" class=\"svg-func-label\">f</text></svg>",
    "options": [
      "$f'(x) > 0 \\land f''(x) > 0$",
      "$f'(x) < 0 \\land f''(x) > 0$",
      "$f'(x) > 0 \\land f''(x) < 0$",
      "$f'(x) < 0 \\land f''(x) < 0$"
    ],
    "correctIndex": 2,
    "explanation": "A função é estritamente crescente ($f'(x) > 0$) e tem concavidade voltada para baixo ($f''(x) < 0$) em $]1, 3[$."
  },
  {
    "id": 59,
    "topic": "2.ª Derivada (12.º ano)",
    "source": "Ficha 3 · Ex. 43 (Exame 2006)",
    "question": "De uma certa função $f$, de domínio $\\mathbb{R}$, sabe-se que $f''(x) = (x^2 - 1)(x^2 + 5)(x + 6)^2$. Quantos pontos de inflexão tem o gráfico de $f$?",
    "options": [
      "$1$",
      "$2$",
      "$3$",
      "$4$"
    ],
    "correctIndex": 1,
    "explanation": "$x^2 + 5 > 0$ e $(x+6)^2 \\ge 0$ não mudam de sinal. Apenas $x^2 - 1 = (x-1)(x+1)$ muda de sinal nos seus dois zeros ($x=-1$ e $x=1$), logo há $2$ pontos de inflexão."
  },
  {
    "id": 60,
    "topic": "2.ª Derivada (12.º ano)",
    "source": "Ficha 3 · Ex. 56 (Exame 2002)",
    "question": "Na figura está representada parte do gráfico de uma função $f$. Em qual das opções constam os sinais corretos de $f'$ e de $f''$?",
    "svg": "<svg viewBox=\"0 0 240 180\" class=\"math-svg\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\"><line x1=\"14\" y1=\"141.8\" x2=\"228\" y2=\"141.8\" class=\"svg-axis\"/><polygon points=\"230,141.8 224,138.8 224,144.8\" class=\"svg-axis-arrow\"/><text x=\"230\" y=\"153.8\" class=\"svg-axis-label\">x</text><line x1=\"35.2\" y1=\"168\" x2=\"35.2\" y2=\"10\" class=\"svg-axis\"/><polygon points=\"35.2,8 32.2,14 38.2,14\" class=\"svg-axis-arrow\"/><text x=\"42.2\" y=\"15\" class=\"svg-axis-label\">y</text><text x=\"25.2\" y=\"153.8\" class=\"svg-tick-label\">O</text><line x1=\"64.0\" y1=\"138.8\" x2=\"64.0\" y2=\"144.8\" class=\"svg-axis\"/><text x=\"64.0\" y=\"154.8\" text-anchor=\"middle\" class=\"svg-tick-label\">a</text><line x1=\"88.4\" y1=\"138.8\" x2=\"88.4\" y2=\"144.8\" class=\"svg-axis\"/><text x=\"88.4\" y=\"154.8\" text-anchor=\"middle\" class=\"svg-tick-label\">b</text><line x1=\"121.4\" y1=\"138.8\" x2=\"121.4\" y2=\"144.8\" class=\"svg-axis\"/><text x=\"121.4\" y=\"154.8\" text-anchor=\"middle\" class=\"svg-tick-label\">c</text><line x1=\"154.5\" y1=\"138.8\" x2=\"154.5\" y2=\"144.8\" class=\"svg-axis\"/><text x=\"154.5\" y=\"154.8\" text-anchor=\"middle\" class=\"svg-tick-label\">d</text><line x1=\"178.9\" y1=\"138.8\" x2=\"178.9\" y2=\"144.8\" class=\"svg-axis\"/><text x=\"178.9\" y=\"154.8\" text-anchor=\"middle\" class=\"svg-tick-label\">e</text><line x1=\"64.0\" y1=\"141.8\" x2=\"64.0\" y2=\"122.6\" class=\"svg-dashed\"/><line x1=\"88.4\" y1=\"141.8\" x2=\"88.4\" y2=\"101.3\" class=\"svg-dashed\"/><line x1=\"121.4\" y1=\"141.8\" x2=\"121.4\" y2=\"75.2\" class=\"svg-dashed\"/><line x1=\"154.5\" y1=\"141.8\" x2=\"154.5\" y2=\"101.3\" class=\"svg-dashed\"/><line x1=\"178.9\" y1=\"141.8\" x2=\"178.9\" y2=\"122.6\" class=\"svg-dashed\"/><path d=\"M 41.0 78.9 L 42.1 83.8 L 43.3 88.4 L 44.4 92.6 L 45.6 96.5 L 46.7 100.0 L 47.9 103.3 L 49.0 106.2 L 50.2 108.9 L 51.3 111.3 L 52.5 113.4 L 53.6 115.3 L 54.8 116.9 L 55.9 118.3 L 57.1 119.5 L 58.2 120.5 L 59.4 121.2 L 60.5 121.8 L 61.7 122.2 L 62.8 122.5 L 64.0 122.6 L 65.1 122.5 L 66.3 122.3 L 67.4 121.9 L 68.6 121.4 L 69.7 120.9 L 70.9 120.1 L 72.0 119.3 L 73.2 118.5 L 74.3 117.5 L 75.5 116.4 L 76.6 115.3 L 77.8 114.1 L 78.9 112.9 L 80.1 111.6 L 81.2 110.2 L 82.4 108.9 L 83.5 107.5 L 84.7 106.1 L 85.8 104.6 L 87.0 103.2 L 88.1 101.7 L 89.3 100.2 L 90.4 98.8 L 91.6 97.3 L 92.7 95.9 L 93.9 94.5 L 95.0 93.1 L 96.2 91.8 L 97.3 90.4 L 98.5 89.1 L 99.6 87.9 L 100.7 86.7 L 101.9 85.5 L 103.0 84.4 L 104.2 83.3 L 105.3 82.3 L 106.5 81.4 L 107.6 80.5 L 108.8 79.7 L 109.9 78.9 L 111.1 78.2 L 112.2 77.6 L 113.4 77.0 L 114.5 76.6 L 115.7 76.1 L 116.8 75.8 L 118.0 75.5 L 119.1 75.4 L 120.3 75.2 L 121.4 75.2 L 122.6 75.2 L 123.7 75.4 L 124.9 75.5 L 126.0 75.8 L 127.2 76.1 L 128.3 76.6 L 129.5 77.0 L 130.6 77.6 L 131.8 78.2 L 132.9 78.9 L 134.1 79.7 L 135.2 80.5 L 136.4 81.4 L 137.5 82.3 L 138.7 83.3 L 139.8 84.4 L 141.0 85.5 L 142.1 86.7 L 143.3 87.9 L 144.4 89.1 L 145.6 90.4 L 146.7 91.8 L 147.9 93.1 L 149.0 94.5 L 150.2 95.9 L 151.3 97.3 L 152.5 98.8 L 153.6 100.2 L 154.8 101.7 L 155.9 103.2 L 157.1 104.6 L 158.2 106.1 L 159.4 107.5 L 160.5 108.9 L 161.7 110.2 L 162.8 111.6 L 164.0 112.9 L 165.1 114.1 L 166.3 115.3 L 167.4 116.4 L 168.6 117.5 L 169.7 118.5 L 170.9 119.3 L 172.0 120.1 L 173.2 120.9 L 174.3 121.4 L 175.5 121.9 L 176.6 122.3 L 177.8 122.5 L 178.9 122.6 L 180.1 122.5 L 181.2 122.2 L 182.3 121.8 L 183.5 121.2 L 184.6 120.5 L 185.8 119.5 L 186.9 118.3 L 188.1 116.9 L 189.2 115.3 L 190.4 113.4 L 191.5 111.3 L 192.7 108.9 L 193.8 106.2 L 195.0 103.3 L 196.1 100.0 L 197.3 96.5 L 198.4 92.6 L 199.6 88.4 L 200.7 83.8 L 201.9 78.9\" class=\"svg-curve\" fill=\"none\"/></svg>",
    "options": [
      "$f' < 0$ em $]0, a[ \\cup ]c, e[$; $f'' > 0$ em $]0, b[ \\cup ]d, +\\infty[$",
      "$f' > 0$ em $]0, a[ \\cup ]c, e[$; $f'' > 0$ em $]0, b[ \\cup ]d, +\\infty[$",
      "$f' < 0$ em $]0, a[ \\cup ]c, e[$; $f'' < 0$ em $]0, b[ \\cup ]d, +\\infty[$",
      "$f' > 0$ em $]0, a[ \\cup ]c, e[$; $f'' < 0$ em $]0, b[ \\cup ]d, +\\infty[$"
    ],
    "correctIndex": 0,
    "explanation": "$f$ decresce em $]0,a[$ e $]c,e[$ ($f'<0$) e cresce em $]a,c[$ e $]e,+\\infty[$ ($f'>0$). A concavidade é para cima em $]0,b[$ e $]d,+\\infty[$ ($f''>0$) e para baixo em $]b,d[$ ($f''<0$)."
  },
  {
    "id": 61,
    "topic": "Função Inversa e Composta",
    "source": "Ficha 4 · Ex. 1 (Exame 2019)",
    "question": "Sejam $f$ e $g$ duas funções de domínio $\\mathbb{R}$. Sabe-se que $f(x) = 2x + 1$ e que $(f \\circ g)(x) = 7$ para todo o $x \\in \\mathbb{R}$. Qual das expressões seguintes define a função $g$?",
    "options": [
      "$-3$",
      "$3$",
      "$x - 3$",
      "$x + 3$"
    ],
    "correctIndex": 1,
    "explanation": "$(f\\circ g)(x) = f(g(x)) = 2g(x) + 1 = 7 \\Leftrightarrow 2g(x) = 6 \\Leftrightarrow g(x) = 3$."
  },
  {
    "id": 62,
    "topic": "Função Inversa e Composta",
    "source": "Ficha 4 · Ex. 2 (Exame 2017)",
    "question": "Sejam $f$ e $g$ funções de domínio $\\mathbb{R}$ tais que $f - g$ admite inversa. Sabe-se que $f(3) = 4$ e $(f - g)^{-1}(2) = 3$. Qual é o valor de $g(3)$?",
    "options": [
      "$1$",
      "$2$",
      "$3$",
      "$4$"
    ],
    "correctIndex": 1,
    "explanation": "$(f-g)^{-1}(2) = 3 \\Leftrightarrow (f-g)(3) = 2 \\Leftrightarrow f(3) - g(3) = 2 \\Leftrightarrow 4 - g(3) = 2 \\Leftrightarrow g(3) = 2$."
  },
  {
    "id": 63,
    "topic": "Função Inversa e Composta",
    "source": "Ficha 4 · Ex. 3 (Exame 2017)",
    "question": "Nas figuras estão representados o gráfico de $f$, de domínio $[-1, 6]$, e parte do gráfico de $g$, de domínio $\\mathbb{R}$ (em ambas, objetos inteiros têm imagens inteiras). Quais são os zeros da função $g \\circ f$?",
    "svg": "<div class=\"svg-pair\"><svg viewBox=\"0 0 215 165\" class=\"math-svg\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\"><line x1=\"18.0\" y1=\"16\" x2=\"18.0\" y2=\"149\" class=\"svg-grid\"/><line x1=\"37.9\" y1=\"16\" x2=\"37.9\" y2=\"149\" class=\"svg-grid\"/><line x1=\"57.8\" y1=\"16\" x2=\"57.8\" y2=\"149\" class=\"svg-grid\"/><line x1=\"77.7\" y1=\"16\" x2=\"77.7\" y2=\"149\" class=\"svg-grid\"/><line x1=\"97.6\" y1=\"16\" x2=\"97.6\" y2=\"149\" class=\"svg-grid\"/><line x1=\"117.4\" y1=\"16\" x2=\"117.4\" y2=\"149\" class=\"svg-grid\"/><line x1=\"137.3\" y1=\"16\" x2=\"137.3\" y2=\"149\" class=\"svg-grid\"/><line x1=\"157.2\" y1=\"16\" x2=\"157.2\" y2=\"149\" class=\"svg-grid\"/><line x1=\"177.1\" y1=\"16\" x2=\"177.1\" y2=\"149\" class=\"svg-grid\"/><line x1=\"197.0\" y1=\"16\" x2=\"197.0\" y2=\"149\" class=\"svg-grid\"/><line x1=\"18\" y1=\"149.0\" x2=\"197\" y2=\"149.0\" class=\"svg-grid\"/><line x1=\"18\" y1=\"130.0\" x2=\"197\" y2=\"130.0\" class=\"svg-grid\"/><line x1=\"18\" y1=\"111.0\" x2=\"197\" y2=\"111.0\" class=\"svg-grid\"/><line x1=\"18\" y1=\"92.0\" x2=\"197\" y2=\"92.0\" class=\"svg-grid\"/><line x1=\"18\" y1=\"73.0\" x2=\"197\" y2=\"73.0\" class=\"svg-grid\"/><line x1=\"18\" y1=\"54.0\" x2=\"197\" y2=\"54.0\" class=\"svg-grid\"/><line x1=\"18\" y1=\"35.0\" x2=\"197\" y2=\"35.0\" class=\"svg-grid\"/><line x1=\"18\" y1=\"16.0\" x2=\"197\" y2=\"16.0\" class=\"svg-grid\"/><line x1=\"14\" y1=\"92.0\" x2=\"203\" y2=\"92.0\" class=\"svg-axis\"/><polygon points=\"205,92.0 199,89.0 199,95.0\" class=\"svg-axis-arrow\"/><text x=\"205\" y=\"104.0\" class=\"svg-axis-label\">x</text><line x1=\"57.8\" y1=\"153\" x2=\"57.8\" y2=\"10\" class=\"svg-axis\"/><polygon points=\"57.8,8 54.8,14 60.8,14\" class=\"svg-axis-arrow\"/><text x=\"64.8\" y=\"15\" class=\"svg-axis-label\">y</text><text x=\"47.8\" y=\"104.0\" class=\"svg-tick-label\">O</text><line x1=\"77.7\" y1=\"89.0\" x2=\"77.7\" y2=\"95.0\" class=\"svg-axis\"/><text x=\"77.7\" y=\"105.0\" text-anchor=\"middle\" class=\"svg-tick-label\">1</text><line x1=\"54.8\" y1=\"73.0\" x2=\"60.8\" y2=\"73.0\" class=\"svg-axis\"/><text x=\"50.8\" y=\"76.5\" text-anchor=\"end\" class=\"svg-tick-label\">1</text><path d=\"M 37.9 111.0 L 38.8 110.9 L 39.6 110.6 L 40.5 110.1 L 41.4 109.5 L 42.2 108.7 L 43.1 107.8 L 44.0 106.7 L 44.9 105.6 L 45.7 104.5 L 46.6 103.3 L 47.5 102.0 L 48.3 100.8 L 49.2 99.6 L 50.1 98.3 L 50.9 97.2 L 51.8 96.1 L 52.7 95.1 L 53.6 94.2 L 54.4 93.4 L 55.3 92.8 L 56.2 92.4 L 57.0 92.1 L 57.9 92.0 L 58.8 91.7 L 59.6 91.1 L 60.5 90.0 L 61.4 88.7 L 62.3 87.1 L 63.1 85.2 L 64.0 83.2 L 64.9 81.0 L 65.7 78.6 L 66.6 76.2 L 67.5 73.7 L 68.3 71.2 L 69.2 68.8 L 70.1 66.4 L 71.0 64.1 L 71.8 61.9 L 72.7 59.9 L 73.6 58.2 L 74.4 56.7 L 75.3 55.5 L 76.2 54.6 L 77.0 54.1 L 77.9 54.0 L 78.8 54.3 L 79.7 55.1 L 80.5 56.1 L 81.4 57.5 L 82.3 59.2 L 83.1 61.0 L 84.0 63.1 L 84.9 65.4 L 85.7 67.7 L 86.6 70.2 L 87.5 72.6 L 88.4 75.1 L 89.2 77.6 L 90.1 80.0 L 91.0 82.3 L 91.8 84.4 L 92.7 86.3 L 93.6 88.0 L 94.4 89.5 L 95.3 90.7 L 96.2 91.5 L 97.1 91.9 L 97.9 92.0 L 98.8 92.4 L 99.7 93.2 L 100.5 94.3 L 101.4 95.7 L 102.3 97.4 L 103.1 99.3 L 104.0 101.4 L 104.9 103.7 L 105.8 106.1 L 106.6 108.5 L 107.5 111.0 L 108.4 113.5 L 109.2 115.9 L 110.1 118.3 L 111.0 120.6 L 111.9 122.7 L 112.7 124.6 L 113.6 126.3 L 114.5 127.7 L 115.3 128.8 L 116.2 129.6 L 117.1 130.0 L 117.9 129.9 L 118.8 129.5 L 119.7 128.7 L 120.6 127.5 L 121.4 126.0 L 122.3 124.3 L 123.2 122.4 L 124.0 120.3 L 124.9 118.0 L 125.8 115.6 L 126.6 113.1 L 127.5 110.6 L 128.4 108.2 L 129.3 105.7 L 130.1 103.4 L 131.0 101.1 L 131.9 99.0 L 132.7 97.2 L 133.6 95.5 L 134.5 94.1 L 135.3 93.1 L 136.2 92.3 L 137.1 92.0 L 138.0 91.9 L 138.8 91.4 L 139.7 90.5 L 140.6 89.3 L 141.4 87.8 L 142.3 86.1 L 143.2 84.1 L 144.0 81.9 L 144.9 79.6 L 145.8 77.2 L 146.7 74.8 L 147.5 72.3 L 148.4 69.8 L 149.3 67.4 L 150.1 65.0 L 151.0 62.8 L 151.9 60.8 L 152.7 58.9 L 153.6 57.3 L 154.5 56.0 L 155.4 54.9 L 156.2 54.3 L 157.1 54.0 L 158.0 54.2 L 158.8 54.7 L 159.7 55.6 L 160.6 56.9 L 161.4 58.4 L 162.3 60.2 L 163.2 62.2 L 164.1 64.4 L 164.9 66.7 L 165.8 69.1 L 166.7 71.6 L 167.5 74.1 L 168.4 76.5 L 169.3 79.0 L 170.2 81.3 L 171.0 83.5 L 171.9 85.5 L 172.8 87.3 L 173.6 88.9 L 174.5 90.2 L 175.4 91.2 L 176.2 91.8 L 177.1 92.0\" class=\"svg-curve\" fill=\"none\"/><circle cx=\"37.9\" cy=\"111.0\" r=\"3.4\" class=\"svg-point\"/><circle cx=\"177.1\" cy=\"92.0\" r=\"3.4\" class=\"svg-point\"/><text x=\"151.3\" y=\"48.3\" class=\"svg-func-label\">f</text></svg><svg viewBox=\"0 0 200 165\" class=\"math-svg\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\"><line x1=\"18.0\" y1=\"16\" x2=\"18.0\" y2=\"149\" class=\"svg-grid\"/><line x1=\"38.5\" y1=\"16\" x2=\"38.5\" y2=\"149\" class=\"svg-grid\"/><line x1=\"59.0\" y1=\"16\" x2=\"59.0\" y2=\"149\" class=\"svg-grid\"/><line x1=\"79.5\" y1=\"16\" x2=\"79.5\" y2=\"149\" class=\"svg-grid\"/><line x1=\"100.0\" y1=\"16\" x2=\"100.0\" y2=\"149\" class=\"svg-grid\"/><line x1=\"120.5\" y1=\"16\" x2=\"120.5\" y2=\"149\" class=\"svg-grid\"/><line x1=\"141.0\" y1=\"16\" x2=\"141.0\" y2=\"149\" class=\"svg-grid\"/><line x1=\"161.5\" y1=\"16\" x2=\"161.5\" y2=\"149\" class=\"svg-grid\"/><line x1=\"182.0\" y1=\"16\" x2=\"182.0\" y2=\"149\" class=\"svg-grid\"/><line x1=\"18\" y1=\"149.0\" x2=\"182\" y2=\"149.0\" class=\"svg-grid\"/><line x1=\"18\" y1=\"132.4\" x2=\"182\" y2=\"132.4\" class=\"svg-grid\"/><line x1=\"18\" y1=\"115.8\" x2=\"182\" y2=\"115.8\" class=\"svg-grid\"/><line x1=\"18\" y1=\"99.1\" x2=\"182\" y2=\"99.1\" class=\"svg-grid\"/><line x1=\"18\" y1=\"82.5\" x2=\"182\" y2=\"82.5\" class=\"svg-grid\"/><line x1=\"18\" y1=\"65.9\" x2=\"182\" y2=\"65.9\" class=\"svg-grid\"/><line x1=\"18\" y1=\"49.2\" x2=\"182\" y2=\"49.2\" class=\"svg-grid\"/><line x1=\"18\" y1=\"32.6\" x2=\"182\" y2=\"32.6\" class=\"svg-grid\"/><line x1=\"18\" y1=\"16.0\" x2=\"182\" y2=\"16.0\" class=\"svg-grid\"/><line x1=\"14\" y1=\"82.5\" x2=\"188\" y2=\"82.5\" class=\"svg-axis\"/><polygon points=\"190,82.5 184,79.5 184,85.5\" class=\"svg-axis-arrow\"/><text x=\"190\" y=\"94.5\" class=\"svg-axis-label\">x</text><line x1=\"59.0\" y1=\"153\" x2=\"59.0\" y2=\"10\" class=\"svg-axis\"/><polygon points=\"59.0,8 56.0,14 62.0,14\" class=\"svg-axis-arrow\"/><text x=\"66.0\" y=\"15\" class=\"svg-axis-label\">y</text><text x=\"49.0\" y=\"94.5\" class=\"svg-tick-label\">O</text><line x1=\"79.5\" y1=\"79.5\" x2=\"79.5\" y2=\"85.5\" class=\"svg-axis\"/><text x=\"79.5\" y=\"95.5\" text-anchor=\"middle\" class=\"svg-tick-label\">1</text><line x1=\"56.0\" y1=\"65.9\" x2=\"62.0\" y2=\"65.9\" class=\"svg-axis\"/><text x=\"52.0\" y=\"69.4\" text-anchor=\"end\" class=\"svg-tick-label\">1</text><line x1=\"28.2\" y1=\"140.7\" x2=\"171.8\" y2=\"24.3\" class=\"svg-curve\"/><text x=\"130.8\" y=\"45.9\" class=\"svg-func-label\">g</text></svg></div>",
    "options": [
      "$0$ e $4$",
      "$1$ e $5$",
      "$-1$ e $3$",
      "$2$ e $6$"
    ],
    "correctIndex": 1,
    "explanation": "$(g\\circ f)(x) = 0 \\Leftrightarrow g(f(x)) = 0$. Pelo gráfico de $g$, o único zero de $g$ é $2$, logo $f(x) = 2$. Pelo gráfico de $f$, os objetos com imagem $2$ são $x = 1$ e $x = 5$."
  },
  {
    "id": 64,
    "topic": "Função Inversa e Composta",
    "source": "Ficha 4 · Ex. 4 (TI 11.º 2014)",
    "question": "Seja $f(x) = \\dfrac{2}{3}x^3 + 3x^2 - 13$ e $g(x) = kx + 2$ ($k \\in \\mathbb{R}$). Qual é o valor de $k$ para o qual se tem $(g \\circ f)(-3) = 6$?",
    "options": [
      "$-1$",
      "$1$",
      "$-2$",
      "$2$"
    ],
    "correctIndex": 0,
    "explanation": "$f(-3) = \\dfrac{2}{3}(-27) + 3(9) - 13 = -18 + 27 - 13 = -4$. Assim, $g(f(-3)) = g(-4) = -4k + 2 = 6 \\Leftrightarrow -4k = 4 \\Leftrightarrow k = -1$."
  },
  {
    "id": 65,
    "topic": "Função Inversa e Composta",
    "source": "Ficha 4 · Ex. 5 (TI 11.º 2013 - adaptado)",
    "question": "Sejam $f(x) = \\dfrac{6-x}{x-2}$ ($x \\ne 2$) e $g(x) = x^3$. Qual é a expressão analítica da função composta $(f \\circ g)(x)$?",
    "options": [
      "$\\dfrac{6 - x^3}{x^3 - 2}$",
      "$\\left(\\dfrac{6 - x}{x - 2}\\right)^3$",
      "$\\dfrac{6 - x}{x^3 - 2}$",
      "$\\dfrac{6x^3 - 1}{x^3 - 2}$"
    ],
    "correctIndex": 0,
    "explanation": "$(f\\circ g)(x) = f(g(x)) = f(x^3) = \\dfrac{6 - x^3}{x^3 - 2}$."
  },
  {
    "id": 66,
    "topic": "Função Inversa e Composta",
    "source": "Ficha 4 · Ex. 6 (TI 11.º 2011)",
    "question": "Seja $f$ a função, de domínio $[1, +\\infty[$, definida por $f(x) = \\sqrt{x - 1}$. Qual é o valor de $f^{-1}(3)$?",
    "options": [
      "$8$",
      "$9$",
      "$10$",
      "$11$"
    ],
    "correctIndex": 2,
    "explanation": "$f^{-1}(3) = a \\Leftrightarrow f(a) = 3 \\Leftrightarrow \\sqrt{a - 1} = 3 \\Leftrightarrow a - 1 = 9 \\Leftrightarrow a = 10$."
  },
  {
    "id": 67,
    "topic": "Função Inversa e Composta",
    "source": "Ficha 4 · Ex. 7 (TI 11.º 2011)",
    "question": "Sejam $h(x) = x + 1$ e $g(x) = \\dfrac{1}{x}$ ($x \\ne 0$). Para um certo número real $a$, tem-se $(g \\circ h)(a) = \\dfrac{1}{9}$. Qual é o valor de $a$?",
    "options": [
      "$7$",
      "$8$",
      "$9$",
      "$10$"
    ],
    "correctIndex": 1,
    "explanation": "$(g\\circ h)(a) = g(h(a)) = \\dfrac{1}{a+1} = \\dfrac{1}{9} \\Leftrightarrow a + 1 = 9 \\Leftrightarrow a = 8$."
  },
  {
    "id": 68,
    "topic": "Função Inversa e Composta",
    "source": "Ficha 4 · Ex. 8 (TI 11.º 2010)",
    "question": "Seja $f$ a função cujo gráfico está representado na figura, e $f^{-1}$ a sua inversa. Qual é o valor de $f(-4) + f^{-1}(2)$?",
    "svg": "<svg viewBox=\"0 0 240 180\" class=\"math-svg\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\"><line x1=\"18.0\" y1=\"16\" x2=\"18.0\" y2=\"164\" class=\"svg-grid\"/><line x1=\"38.4\" y1=\"16\" x2=\"38.4\" y2=\"164\" class=\"svg-grid\"/><line x1=\"58.8\" y1=\"16\" x2=\"58.8\" y2=\"164\" class=\"svg-grid\"/><line x1=\"79.2\" y1=\"16\" x2=\"79.2\" y2=\"164\" class=\"svg-grid\"/><line x1=\"99.6\" y1=\"16\" x2=\"99.6\" y2=\"164\" class=\"svg-grid\"/><line x1=\"120.0\" y1=\"16\" x2=\"120.0\" y2=\"164\" class=\"svg-grid\"/><line x1=\"140.4\" y1=\"16\" x2=\"140.4\" y2=\"164\" class=\"svg-grid\"/><line x1=\"160.8\" y1=\"16\" x2=\"160.8\" y2=\"164\" class=\"svg-grid\"/><line x1=\"181.2\" y1=\"16\" x2=\"181.2\" y2=\"164\" class=\"svg-grid\"/><line x1=\"201.6\" y1=\"16\" x2=\"201.6\" y2=\"164\" class=\"svg-grid\"/><line x1=\"222.0\" y1=\"16\" x2=\"222.0\" y2=\"164\" class=\"svg-grid\"/><line x1=\"18\" y1=\"164.0\" x2=\"222\" y2=\"164.0\" class=\"svg-grid\"/><line x1=\"18\" y1=\"145.5\" x2=\"222\" y2=\"145.5\" class=\"svg-grid\"/><line x1=\"18\" y1=\"127.0\" x2=\"222\" y2=\"127.0\" class=\"svg-grid\"/><line x1=\"18\" y1=\"108.5\" x2=\"222\" y2=\"108.5\" class=\"svg-grid\"/><line x1=\"18\" y1=\"90.0\" x2=\"222\" y2=\"90.0\" class=\"svg-grid\"/><line x1=\"18\" y1=\"71.5\" x2=\"222\" y2=\"71.5\" class=\"svg-grid\"/><line x1=\"18\" y1=\"53.0\" x2=\"222\" y2=\"53.0\" class=\"svg-grid\"/><line x1=\"18\" y1=\"34.5\" x2=\"222\" y2=\"34.5\" class=\"svg-grid\"/><line x1=\"18\" y1=\"16.0\" x2=\"222\" y2=\"16.0\" class=\"svg-grid\"/><line x1=\"14\" y1=\"90.0\" x2=\"228\" y2=\"90.0\" class=\"svg-axis\"/><polygon points=\"230,90.0 224,87.0 224,93.0\" class=\"svg-axis-arrow\"/><text x=\"230\" y=\"102.0\" class=\"svg-axis-label\">x</text><line x1=\"120.0\" y1=\"168\" x2=\"120.0\" y2=\"10\" class=\"svg-axis\"/><polygon points=\"120.0,8 117.0,14 123.0,14\" class=\"svg-axis-arrow\"/><text x=\"127.0\" y=\"15\" class=\"svg-axis-label\">y</text><text x=\"110.0\" y=\"102.0\" class=\"svg-tick-label\">O</text><line x1=\"38.4\" y1=\"87.0\" x2=\"38.4\" y2=\"93.0\" class=\"svg-axis\"/><text x=\"38.4\" y=\"103.0\" text-anchor=\"middle\" class=\"svg-tick-label\">-4</text><line x1=\"79.2\" y1=\"87.0\" x2=\"79.2\" y2=\"93.0\" class=\"svg-axis\"/><text x=\"79.2\" y=\"103.0\" text-anchor=\"middle\" class=\"svg-tick-label\">-2</text><line x1=\"160.8\" y1=\"87.0\" x2=\"160.8\" y2=\"93.0\" class=\"svg-axis\"/><text x=\"160.8\" y=\"103.0\" text-anchor=\"middle\" class=\"svg-tick-label\">2</text><line x1=\"201.6\" y1=\"87.0\" x2=\"201.6\" y2=\"93.0\" class=\"svg-axis\"/><text x=\"201.6\" y=\"103.0\" text-anchor=\"middle\" class=\"svg-tick-label\">4</text><line x1=\"117.0\" y1=\"127.0\" x2=\"123.0\" y2=\"127.0\" class=\"svg-axis\"/><text x=\"113.0\" y=\"130.5\" text-anchor=\"end\" class=\"svg-tick-label\">-2</text><line x1=\"117.0\" y1=\"53.0\" x2=\"123.0\" y2=\"53.0\" class=\"svg-axis\"/><text x=\"113.0\" y=\"56.5\" text-anchor=\"end\" class=\"svg-tick-label\">2</text><path d=\"M 38.4 145.5 L 40.0 144.0 L 41.7 142.5 L 43.3 141.1 L 44.9 139.6 L 46.6 138.1 L 48.2 136.6 L 49.8 135.1 L 51.5 133.7 L 53.1 132.2 L 54.7 130.7 L 56.4 129.2 L 58.0 127.7 L 59.6 126.3 L 61.2 124.8 L 62.9 123.3 L 64.5 121.8 L 66.1 120.3 L 67.8 118.9 L 69.4 117.4 L 71.0 115.9 L 72.7 114.4 L 74.3 112.9 L 75.9 111.5 L 77.6 110.0 L 79.2 108.5 L 80.8 107.8 L 82.5 107.0 L 84.1 106.3 L 85.7 105.5 L 87.4 104.8 L 89.0 104.1 L 90.6 103.3 L 92.3 102.6 L 93.9 101.8 L 95.5 101.1 L 97.2 100.4 L 98.8 99.6 L 100.4 98.9 L 102.0 98.1 L 103.7 97.4 L 105.3 96.7 L 106.9 95.9 L 108.6 95.2 L 110.2 94.4 L 111.8 93.7 L 113.5 93.0 L 115.1 92.2 L 116.7 91.5 L 118.4 90.7 L 120.0 90.0 L 121.6 89.3 L 123.3 88.5 L 124.9 87.8 L 126.5 87.0 L 128.2 86.3 L 129.8 85.6 L 131.4 84.8 L 133.1 84.1 L 134.7 83.3 L 136.3 82.6 L 138.0 81.9 L 139.6 81.1 L 141.2 80.4 L 142.8 79.6 L 144.5 78.9 L 146.1 78.2 L 147.7 77.4 L 149.4 76.7 L 151.0 75.9 L 152.6 75.2 L 154.3 74.5 L 155.9 73.7 L 157.5 73.0 L 159.2 72.2 L 160.8 71.5 L 162.4 70.0 L 164.1 68.5 L 165.7 67.1 L 167.3 65.6 L 169.0 64.1 L 170.6 62.6 L 172.2 61.1 L 173.9 59.7 L 175.5 58.2 L 177.1 56.7 L 178.8 55.2 L 180.4 53.7 L 182.0 52.3 L 183.6 50.8 L 185.3 49.3 L 186.9 47.8 L 188.5 46.3 L 190.2 44.9 L 191.8 43.4 L 193.4 41.9 L 195.1 40.4 L 196.7 38.9 L 198.3 37.5 L 200.0 36.0 L 201.6 34.5\" class=\"svg-curve\" fill=\"none\"/><circle cx=\"38.4\" cy=\"145.5\" r=\"3.4\" class=\"svg-point\"/><circle cx=\"181.2\" cy=\"53.0\" r=\"3.4\" class=\"svg-point\"/><circle cx=\"201.6\" cy=\"34.5\" r=\"3.4\" class=\"svg-point\"/></svg>",
    "options": [
      "$-2$",
      "$0$",
      "$1$",
      "$2$"
    ],
    "correctIndex": 1,
    "explanation": "Pelo gráfico, $f(-4) = -3$ e $f(3) = 2$, pelo que $f^{-1}(2) = 3$. Assim, $f(-4) + f^{-1}(2) = -3 + 3 = 0$."
  },
  {
    "id": 69,
    "topic": "Função Inversa e Composta",
    "source": "Ficha 4 · Ex. 9 (TI 11.º 2010)",
    "question": "Seja $f$ a função cujo gráfico está representado na figura e $g(x) = -x + 3$. Qual é o valor de $(g \\circ f)(3)$?",
    "svg": "<svg viewBox=\"0 0 240 180\" class=\"math-svg\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\"><line x1=\"18.0\" y1=\"16\" x2=\"18.0\" y2=\"164\" class=\"svg-grid\"/><line x1=\"43.5\" y1=\"16\" x2=\"43.5\" y2=\"164\" class=\"svg-grid\"/><line x1=\"69.0\" y1=\"16\" x2=\"69.0\" y2=\"164\" class=\"svg-grid\"/><line x1=\"94.5\" y1=\"16\" x2=\"94.5\" y2=\"164\" class=\"svg-grid\"/><line x1=\"120.0\" y1=\"16\" x2=\"120.0\" y2=\"164\" class=\"svg-grid\"/><line x1=\"145.5\" y1=\"16\" x2=\"145.5\" y2=\"164\" class=\"svg-grid\"/><line x1=\"171.0\" y1=\"16\" x2=\"171.0\" y2=\"164\" class=\"svg-grid\"/><line x1=\"196.5\" y1=\"16\" x2=\"196.5\" y2=\"164\" class=\"svg-grid\"/><line x1=\"222.0\" y1=\"16\" x2=\"222.0\" y2=\"164\" class=\"svg-grid\"/><line x1=\"18\" y1=\"164.0\" x2=\"222\" y2=\"164.0\" class=\"svg-grid\"/><line x1=\"18\" y1=\"145.5\" x2=\"222\" y2=\"145.5\" class=\"svg-grid\"/><line x1=\"18\" y1=\"127.0\" x2=\"222\" y2=\"127.0\" class=\"svg-grid\"/><line x1=\"18\" y1=\"108.5\" x2=\"222\" y2=\"108.5\" class=\"svg-grid\"/><line x1=\"18\" y1=\"90.0\" x2=\"222\" y2=\"90.0\" class=\"svg-grid\"/><line x1=\"18\" y1=\"71.5\" x2=\"222\" y2=\"71.5\" class=\"svg-grid\"/><line x1=\"18\" y1=\"53.0\" x2=\"222\" y2=\"53.0\" class=\"svg-grid\"/><line x1=\"18\" y1=\"34.5\" x2=\"222\" y2=\"34.5\" class=\"svg-grid\"/><line x1=\"18\" y1=\"16.0\" x2=\"222\" y2=\"16.0\" class=\"svg-grid\"/><line x1=\"14\" y1=\"90.0\" x2=\"228\" y2=\"90.0\" class=\"svg-axis\"/><polygon points=\"230,90.0 224,87.0 224,93.0\" class=\"svg-axis-arrow\"/><text x=\"230\" y=\"102.0\" class=\"svg-axis-label\">x</text><line x1=\"120.0\" y1=\"168\" x2=\"120.0\" y2=\"10\" class=\"svg-axis\"/><polygon points=\"120.0,8 117.0,14 123.0,14\" class=\"svg-axis-arrow\"/><text x=\"127.0\" y=\"15\" class=\"svg-axis-label\">y</text><text x=\"110.0\" y=\"102.0\" class=\"svg-tick-label\">O</text><line x1=\"69.0\" y1=\"87.0\" x2=\"69.0\" y2=\"93.0\" class=\"svg-axis\"/><text x=\"69.0\" y=\"103.0\" text-anchor=\"middle\" class=\"svg-tick-label\">-2</text><line x1=\"171.0\" y1=\"87.0\" x2=\"171.0\" y2=\"93.0\" class=\"svg-axis\"/><text x=\"171.0\" y=\"103.0\" text-anchor=\"middle\" class=\"svg-tick-label\">2</text><line x1=\"117.0\" y1=\"127.0\" x2=\"123.0\" y2=\"127.0\" class=\"svg-axis\"/><text x=\"113.0\" y=\"130.5\" text-anchor=\"end\" class=\"svg-tick-label\">-2</text><line x1=\"117.0\" y1=\"53.0\" x2=\"123.0\" y2=\"53.0\" class=\"svg-axis\"/><text x=\"113.0\" y=\"56.5\" text-anchor=\"end\" class=\"svg-tick-label\">2</text><path d=\"M 43.5 145.5 L 45.0 139.9 L 46.6 134.4 L 48.1 128.8 L 49.6 123.3 L 51.1 117.8 L 52.7 112.2 L 54.2 106.7 L 55.7 101.1 L 57.3 95.5 L 58.8 90.0 L 60.3 84.4 L 61.9 78.9 L 63.4 73.3 L 64.9 67.8 L 66.4 62.2 L 68.0 56.7 L 69.5 53.4 L 71.0 54.5 L 72.6 55.6 L 74.1 56.7 L 75.6 57.8 L 77.2 58.9 L 78.7 60.0 L 80.2 61.1 L 81.8 62.2 L 83.3 63.4 L 84.8 64.5 L 86.3 65.6 L 87.9 66.7 L 89.4 67.8 L 90.9 68.9 L 92.5 70.0 L 94.0 71.1 L 95.5 72.2 L 97.0 73.3 L 98.6 74.5 L 100.1 75.6 L 101.6 76.7 L 103.2 77.8 L 104.7 78.9 L 106.2 80.0 L 107.8 81.1 L 109.3 82.2 L 110.8 83.3 L 112.4 84.5 L 113.9 85.6 L 115.4 86.7 L 116.9 87.8 L 118.5 88.9 L 120.0 90.0 L 121.5 91.1 L 123.1 92.2 L 124.6 93.3 L 126.1 94.4 L 127.6 95.5 L 129.2 96.7 L 130.7 97.8 L 132.2 98.9 L 133.8 100.0 L 135.3 101.1 L 136.8 102.2 L 138.4 103.3 L 139.9 104.4 L 141.4 105.5 L 142.9 106.7 L 144.5 107.8 L 146.0 108.9 L 147.5 110.0 L 149.1 111.1 L 150.6 112.2 L 152.1 113.3 L 153.7 114.4 L 155.2 115.5 L 156.7 116.6 L 158.2 117.8 L 159.8 118.9 L 161.3 120.0 L 162.8 121.1 L 164.4 122.2 L 165.9 123.3 L 167.4 124.4 L 169.0 125.5 L 170.5 126.6 L 172.0 124.8 L 173.5 121.5 L 175.1 118.1 L 176.6 114.8 L 178.1 111.5 L 179.7 108.1 L 181.2 104.8 L 182.7 101.5 L 184.3 98.1 L 185.8 94.8 L 187.3 91.5 L 188.8 88.1 L 190.4 84.8 L 191.9 81.5 L 193.4 78.2 L 195.0 74.8 L 196.5 71.5\" class=\"svg-curve\" fill=\"none\"/><circle cx=\"43.5\" cy=\"145.5\" r=\"3.4\" class=\"svg-point\"/><circle cx=\"69.0\" cy=\"53.0\" r=\"3.4\" class=\"svg-point\"/><circle cx=\"171.0\" cy=\"127.0\" r=\"3.4\" class=\"svg-point\"/><circle cx=\"196.5\" cy=\"71.5\" r=\"3.4\" class=\"svg-point\"/></svg>",
    "options": [
      "$-1$",
      "$0$",
      "$1$",
      "$2$"
    ],
    "correctIndex": 3,
    "explanation": "Pelo gráfico, $f(3) = 1$. Portanto, $(g\\circ f)(3) = g(f(3)) = g(1) = -1 + 3 = 2$."
  },
  {
    "id": 70,
    "topic": "Função Inversa e Composta",
    "source": "Ficha 4 · Ex. 10 (TI 11.º 2009)",
    "question": "Seja $f$ a função cujo gráfico está representado na figura e $g(x) = -2x + 1$. Qual é o valor de $(f \\circ g)(2)$?",
    "svg": "<svg viewBox=\"0 0 240 180\" class=\"math-svg\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\"><line x1=\"18.0\" y1=\"16\" x2=\"18.0\" y2=\"164\" class=\"svg-grid\"/><line x1=\"43.5\" y1=\"16\" x2=\"43.5\" y2=\"164\" class=\"svg-grid\"/><line x1=\"69.0\" y1=\"16\" x2=\"69.0\" y2=\"164\" class=\"svg-grid\"/><line x1=\"94.5\" y1=\"16\" x2=\"94.5\" y2=\"164\" class=\"svg-grid\"/><line x1=\"120.0\" y1=\"16\" x2=\"120.0\" y2=\"164\" class=\"svg-grid\"/><line x1=\"145.5\" y1=\"16\" x2=\"145.5\" y2=\"164\" class=\"svg-grid\"/><line x1=\"171.0\" y1=\"16\" x2=\"171.0\" y2=\"164\" class=\"svg-grid\"/><line x1=\"196.5\" y1=\"16\" x2=\"196.5\" y2=\"164\" class=\"svg-grid\"/><line x1=\"222.0\" y1=\"16\" x2=\"222.0\" y2=\"164\" class=\"svg-grid\"/><line x1=\"18\" y1=\"164.0\" x2=\"222\" y2=\"164.0\" class=\"svg-grid\"/><line x1=\"18\" y1=\"139.3\" x2=\"222\" y2=\"139.3\" class=\"svg-grid\"/><line x1=\"18\" y1=\"114.7\" x2=\"222\" y2=\"114.7\" class=\"svg-grid\"/><line x1=\"18\" y1=\"90.0\" x2=\"222\" y2=\"90.0\" class=\"svg-grid\"/><line x1=\"18\" y1=\"65.3\" x2=\"222\" y2=\"65.3\" class=\"svg-grid\"/><line x1=\"18\" y1=\"40.7\" x2=\"222\" y2=\"40.7\" class=\"svg-grid\"/><line x1=\"18\" y1=\"16.0\" x2=\"222\" y2=\"16.0\" class=\"svg-grid\"/><line x1=\"14\" y1=\"90.0\" x2=\"228\" y2=\"90.0\" class=\"svg-axis\"/><polygon points=\"230,90.0 224,87.0 224,93.0\" class=\"svg-axis-arrow\"/><text x=\"230\" y=\"102.0\" class=\"svg-axis-label\">x</text><line x1=\"120.0\" y1=\"168\" x2=\"120.0\" y2=\"10\" class=\"svg-axis\"/><polygon points=\"120.0,8 117.0,14 123.0,14\" class=\"svg-axis-arrow\"/><text x=\"127.0\" y=\"15\" class=\"svg-axis-label\">y</text><text x=\"110.0\" y=\"102.0\" class=\"svg-tick-label\">O</text><line x1=\"145.5\" y1=\"87.0\" x2=\"145.5\" y2=\"93.0\" class=\"svg-axis\"/><text x=\"145.5\" y=\"103.0\" text-anchor=\"middle\" class=\"svg-tick-label\">1</text><line x1=\"117.0\" y1=\"65.3\" x2=\"123.0\" y2=\"65.3\" class=\"svg-axis\"/><text x=\"113.0\" y=\"68.8\" text-anchor=\"end\" class=\"svg-tick-label\">1</text><path d=\"M 43.5 139.3 L 44.8 139.2 L 46.0 138.8 L 47.3 138.1 L 48.6 137.3 L 49.9 136.2 L 51.1 134.8 L 52.4 133.3 L 53.7 131.6 L 55.0 129.8 L 56.2 127.8 L 57.5 125.6 L 58.8 123.3 L 60.1 121.0 L 61.4 118.5 L 62.6 115.9 L 63.9 113.3 L 65.2 110.6 L 66.4 107.9 L 67.7 105.1 L 69.0 102.3 L 70.3 99.6 L 71.6 96.8 L 72.8 94.1 L 74.1 91.4 L 75.4 88.7 L 76.7 86.2 L 77.9 83.7 L 79.2 81.3 L 80.5 79.0 L 81.8 76.9 L 83.0 74.9 L 84.3 73.0 L 85.6 71.3 L 86.9 69.8 L 88.1 68.5 L 89.4 67.4 L 90.7 66.5 L 92.0 65.9 L 93.2 65.5 L 94.5 65.3 L 95.8 65.5 L 97.0 66.0 L 98.3 66.8 L 99.6 67.9 L 100.9 69.2 L 102.1 70.7 L 103.4 72.3 L 104.7 74.0 L 106.0 75.8 L 107.2 77.7 L 108.5 79.5 L 109.8 81.3 L 111.1 83.1 L 112.4 84.7 L 113.6 86.1 L 114.9 87.4 L 116.2 88.5 L 117.5 89.3 L 118.7 89.8 L 120.0 90.0 L 121.3 90.2 L 122.5 90.7 L 123.8 91.5 L 125.1 92.6 L 126.4 93.9 L 127.6 95.3 L 128.9 96.9 L 130.2 98.7 L 131.5 100.5 L 132.8 102.3 L 134.0 104.2 L 135.3 106.0 L 136.6 107.7 L 137.9 109.3 L 139.1 110.8 L 140.4 112.1 L 141.7 113.2 L 142.9 114.0 L 144.2 114.5 L 145.5 114.7 L 146.8 114.5 L 148.0 114.1 L 149.3 113.5 L 150.6 112.6 L 151.9 111.5 L 153.2 110.2 L 154.4 108.7 L 155.7 107.0 L 157.0 105.1 L 158.2 103.1 L 159.5 101.0 L 160.8 98.7 L 162.1 96.3 L 163.3 93.8 L 164.6 91.3 L 165.9 88.6 L 167.2 85.9 L 168.5 83.2 L 169.7 80.4 L 171.0 77.7 L 172.3 74.9 L 173.5 72.1 L 174.8 69.4 L 176.1 66.7 L 177.4 64.1 L 178.7 61.5 L 179.9 59.0 L 181.2 56.7 L 182.5 54.4 L 183.8 52.2 L 185.0 50.2 L 186.3 48.4 L 187.6 46.7 L 188.8 45.2 L 190.1 43.8 L 191.4 42.7 L 192.7 41.9 L 194.0 41.2 L 195.2 40.8 L 196.5 40.7\" class=\"svg-curve\" fill=\"none\"/><circle cx=\"43.5\" cy=\"139.3\" r=\"3.4\" class=\"svg-point\"/><circle cx=\"196.5\" cy=\"40.7\" r=\"3.4\" class=\"svg-point\"/></svg>",
    "options": [
      "$-2$",
      "$-1$",
      "$1$",
      "$2$"
    ],
    "correctIndex": 0,
    "explanation": "$g(2) = -2(2) + 1 = -3$. Pelo gráfico, $f(-3) = -2$, logo $(f\\circ g)(2) = f(-3) = -2$."
  },
  {
    "id": 71,
    "topic": "Função Inversa e Composta",
    "source": "Ficha 4 · Ex. 11 (Exame 2008)",
    "question": "Na figura está representada parte do gráfico de uma função $f$ e a reta $r$ de equação $y = x$. Qual das figuras seguintes pode representar parte do gráfico da função inversa $f^{-1}$?",
    "svg": "<svg viewBox=\"0 0 240 180\" class=\"math-svg\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\"><line x1=\"14\" y1=\"97.2\" x2=\"228\" y2=\"97.2\" class=\"svg-axis\"/><polygon points=\"230,97.2 224,94.2 224,100.2\" class=\"svg-axis-arrow\"/><text x=\"230\" y=\"109.2\" class=\"svg-axis-label\">x</text><line x1=\"120.0\" y1=\"168\" x2=\"120.0\" y2=\"10\" class=\"svg-axis\"/><polygon points=\"120.0,8 117.0,14 123.0,14\" class=\"svg-axis-arrow\"/><text x=\"127.0\" y=\"15\" class=\"svg-axis-label\">y</text><text x=\"110.0\" y=\"109.2\" class=\"svg-tick-label\">O</text><line x1=\"40.3\" y1=\"156.8\" x2=\"215.6\" y2=\"25.5\" class=\"svg-dashed\"/><path d=\"M 24.4 86.1 L 25.7 86.0 L 26.9 85.9 L 28.2 85.8 L 29.5 85.7 L 30.8 85.6 L 32.0 85.4 L 33.3 85.3 L 34.6 85.2 L 35.9 85.1 L 37.1 85.0 L 38.4 84.9 L 39.7 84.7 L 41.0 84.6 L 42.2 84.5 L 43.5 84.3 L 44.8 84.2 L 46.0 84.1 L 47.3 83.9 L 48.6 83.8 L 49.9 83.6 L 51.1 83.5 L 52.4 83.3 L 53.7 83.1 L 55.0 83.0 L 56.3 82.8 L 57.5 82.6 L 58.8 82.5 L 60.1 82.3 L 61.4 82.1 L 62.6 81.9 L 63.9 81.7 L 65.2 81.5 L 66.4 81.3 L 67.7 81.1 L 69.0 80.9 L 70.3 80.6 L 71.6 80.4 L 72.8 80.2 L 74.1 79.9 L 75.4 79.7 L 76.7 79.4 L 77.9 79.2 L 79.2 78.9 L 80.5 78.7 L 81.8 78.4 L 83.0 78.1 L 84.3 77.8 L 85.6 77.5 L 86.9 77.2 L 88.1 76.9 L 89.4 76.6 L 90.7 76.3 L 91.9 75.9 L 93.2 75.6 L 94.5 75.2 L 95.8 74.9 L 97.0 74.5 L 98.3 74.1 L 99.6 73.7 L 100.9 73.3 L 102.1 72.9 L 103.4 72.5 L 104.7 72.1 L 106.0 71.7 L 107.2 71.2 L 108.5 70.8 L 109.8 70.3 L 111.1 69.8 L 112.3 69.3 L 113.6 68.8 L 114.9 68.3 L 116.2 67.8 L 117.4 67.2 L 118.7 66.7 L 120.0 66.1 L 121.3 65.5 L 122.5 65.0 L 123.8 64.3 L 125.1 63.7 L 126.4 63.1 L 127.6 62.4 L 128.9 61.8 L 130.2 61.1 L 131.5 60.4 L 132.7 59.7 L 134.0 58.9 L 135.3 58.2 L 136.6 57.4 L 137.9 56.6 L 139.1 55.8 L 140.4 55.0 L 141.7 54.1 L 142.9 53.2 L 144.2 52.3 L 145.5 51.4 L 146.8 50.5 L 148.0 49.5 L 149.3 48.5 L 150.6 47.5 L 151.9 46.5 L 153.1 45.4 L 154.4 44.4 L 155.7 43.3 L 157.0 42.1 L 158.2 41.0 L 159.5 39.8 L 160.8 38.5 L 162.1 37.3 L 163.3 36.0 L 164.6 34.7 L 165.9 33.4 L 167.2 32.0 L 168.4 30.6 L 169.7 29.1 L 171.0 27.7 L 172.3 26.1 L 173.5 24.6 L 174.8 23.0 L 176.1 21.4 L 177.4 19.7 L 178.6 18.0 L 179.9 16.3 L 181.2 14.5 L 182.5 12.6 L 183.8 10.7 L 185.0 8.8 L 186.3 6.8 L 187.6 4.8 L 188.8 2.8 L 190.1 0.6 L 191.4 -1.5\" class=\"svg-curve\" fill=\"none\"/><text x=\"174.2\" y=\"30.3\" class=\"svg-func-label\">f</text><text x=\"202.9\" y=\"42.3\" class=\"svg-func-label\">r</text></svg>",
    "options": [
      "<svg viewBox=\"0 0 190 135\" class=\"math-svg\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\"><line x1=\"14\" y1=\"67.5\" x2=\"178\" y2=\"67.5\" class=\"svg-axis\"/><polygon points=\"180,67.5 174,64.5 174,70.5\" class=\"svg-axis-arrow\"/><text x=\"180\" y=\"79.5\" class=\"svg-axis-label\">x</text><line x1=\"95.0\" y1=\"123\" x2=\"95.0\" y2=\"10\" class=\"svg-axis\"/><polygon points=\"95.0,8 92.0,14 98.0,14\" class=\"svg-axis-arrow\"/><text x=\"102.0\" y=\"15\" class=\"svg-axis-label\">y</text><text x=\"85.0\" y=\"79.5\" class=\"svg-tick-label\">O</text><line x1=\"34.8\" y1=\"27.3\" x2=\"162.4\" y2=\"112.6\" class=\"svg-dashed\"/><path d=\"M 22.8 75.0 L 23.8 75.1 L 24.7 75.1 L 25.7 75.2 L 26.7 75.3 L 27.6 75.3 L 28.6 75.4 L 29.5 75.5 L 30.5 75.6 L 31.5 75.6 L 32.4 75.7 L 33.4 75.8 L 34.4 75.9 L 35.3 76.0 L 36.3 76.1 L 37.2 76.1 L 38.2 76.2 L 39.2 76.3 L 40.1 76.4 L 41.1 76.5 L 42.1 76.6 L 43.0 76.7 L 44.0 76.8 L 45.0 76.9 L 45.9 77.1 L 46.9 77.2 L 47.8 77.3 L 48.8 77.4 L 49.8 77.5 L 50.7 77.7 L 51.7 77.8 L 52.6 77.9 L 53.6 78.1 L 54.6 78.2 L 55.5 78.3 L 56.5 78.5 L 57.5 78.6 L 58.4 78.8 L 59.4 79.0 L 60.3 79.1 L 61.3 79.3 L 62.3 79.4 L 63.2 79.6 L 64.2 79.8 L 65.2 80.0 L 66.1 80.2 L 67.1 80.4 L 68.1 80.5 L 69.0 80.7 L 70.0 81.0 L 70.9 81.2 L 71.9 81.4 L 72.9 81.6 L 73.8 81.8 L 74.8 82.1 L 75.8 82.3 L 76.7 82.5 L 77.7 82.8 L 78.6 83.0 L 79.6 83.3 L 80.6 83.6 L 81.5 83.8 L 82.5 84.1 L 83.4 84.4 L 84.4 84.7 L 85.4 85.0 L 86.3 85.3 L 87.3 85.6 L 88.3 85.9 L 89.2 86.3 L 90.2 86.6 L 91.1 86.9 L 92.1 87.3 L 93.1 87.7 L 94.0 88.0 L 95.0 88.4 L 96.0 88.8 L 96.9 89.2 L 97.9 89.6 L 98.8 90.0 L 99.8 90.5 L 100.8 90.9 L 101.7 91.4 L 102.7 91.8 L 103.7 92.3 L 104.6 92.8 L 105.6 93.3 L 106.5 93.8 L 107.5 94.3 L 108.5 94.8 L 109.4 95.4 L 110.4 96.0 L 111.4 96.5 L 112.3 97.1 L 113.3 97.7 L 114.2 98.3 L 115.2 99.0 L 116.2 99.6 L 117.1 100.3 L 118.1 101.0 L 119.1 101.7 L 120.0 102.4 L 121.0 103.1 L 122.0 103.8 L 122.9 104.6 L 123.9 105.4 L 124.8 106.2 L 125.8 107.0 L 126.8 107.9 L 127.7 108.7 L 128.7 109.6 L 129.6 110.5 L 130.6 111.4 L 131.6 112.4 L 132.5 113.4 L 133.5 114.4 L 134.5 115.4 L 135.4 116.4 L 136.4 117.5 L 137.3 118.6 L 138.3 119.7 L 139.3 120.9 L 140.2 122.0 L 141.2 123.3 L 142.2 124.5 L 143.1 125.8 L 144.1 127.1 L 145.0 128.4 L 146.0 129.8 L 147.0 131.1\" class=\"svg-curve\" fill=\"none\"/></svg>",
      "<svg viewBox=\"0 0 190 135\" class=\"math-svg\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\"><line x1=\"14\" y1=\"67.5\" x2=\"178\" y2=\"67.5\" class=\"svg-axis\"/><polygon points=\"180,67.5 174,64.5 174,70.5\" class=\"svg-axis-arrow\"/><text x=\"180\" y=\"79.5\" class=\"svg-axis-label\">x</text><line x1=\"95.0\" y1=\"123\" x2=\"95.0\" y2=\"10\" class=\"svg-axis\"/><polygon points=\"95.0,8 92.0,14 98.0,14\" class=\"svg-axis-arrow\"/><text x=\"102.0\" y=\"15\" class=\"svg-axis-label\">y</text><text x=\"85.0\" y=\"79.5\" class=\"svg-tick-label\">O</text><line x1=\"34.8\" y1=\"27.3\" x2=\"162.4\" y2=\"112.6\" class=\"svg-dashed\"/><path d=\"M 43.0 131.1 L 44.0 129.8 L 45.0 128.4 L 45.9 127.1 L 46.9 125.8 L 47.8 124.5 L 48.8 123.3 L 49.8 122.0 L 50.7 120.9 L 51.7 119.7 L 52.6 118.6 L 53.6 117.5 L 54.6 116.4 L 55.5 115.4 L 56.5 114.4 L 57.5 113.4 L 58.4 112.4 L 59.4 111.4 L 60.3 110.5 L 61.3 109.6 L 62.3 108.7 L 63.2 107.9 L 64.2 107.0 L 65.2 106.2 L 66.1 105.4 L 67.1 104.6 L 68.1 103.8 L 69.0 103.1 L 70.0 102.4 L 70.9 101.7 L 71.9 101.0 L 72.9 100.3 L 73.8 99.6 L 74.8 99.0 L 75.8 98.3 L 76.7 97.7 L 77.7 97.1 L 78.6 96.5 L 79.6 96.0 L 80.6 95.4 L 81.5 94.8 L 82.5 94.3 L 83.4 93.8 L 84.4 93.3 L 85.4 92.8 L 86.3 92.3 L 87.3 91.8 L 88.3 91.4 L 89.2 90.9 L 90.2 90.5 L 91.1 90.0 L 92.1 89.6 L 93.1 89.2 L 94.0 88.8 L 95.0 88.4 L 96.0 88.0 L 96.9 87.7 L 97.9 87.3 L 98.8 86.9 L 99.8 86.6 L 100.8 86.3 L 101.7 85.9 L 102.7 85.6 L 103.7 85.3 L 104.6 85.0 L 105.6 84.7 L 106.5 84.4 L 107.5 84.1 L 108.5 83.8 L 109.4 83.6 L 110.4 83.3 L 111.4 83.0 L 112.3 82.8 L 113.3 82.5 L 114.2 82.3 L 115.2 82.1 L 116.2 81.8 L 117.1 81.6 L 118.1 81.4 L 119.1 81.2 L 120.0 81.0 L 121.0 80.7 L 122.0 80.5 L 122.9 80.4 L 123.9 80.2 L 124.8 80.0 L 125.8 79.8 L 126.8 79.6 L 127.7 79.4 L 128.7 79.3 L 129.6 79.1 L 130.6 79.0 L 131.6 78.8 L 132.5 78.6 L 133.5 78.5 L 134.5 78.3 L 135.4 78.2 L 136.4 78.1 L 137.3 77.9 L 138.3 77.8 L 139.3 77.7 L 140.2 77.5 L 141.2 77.4 L 142.2 77.3 L 143.1 77.2 L 144.1 77.1 L 145.0 76.9 L 146.0 76.8 L 147.0 76.7 L 147.9 76.6 L 148.9 76.5 L 149.9 76.4 L 150.8 76.3 L 151.8 76.2 L 152.7 76.1 L 153.7 76.1 L 154.7 76.0 L 155.6 75.9 L 156.6 75.8 L 157.6 75.7 L 158.5 75.6 L 159.5 75.6 L 160.4 75.5 L 161.4 75.4 L 162.4 75.3 L 163.3 75.3 L 164.3 75.2 L 165.3 75.1 L 166.2 75.1 L 167.2 75.0\" class=\"svg-curve\" fill=\"none\"/></svg>",
      "<svg viewBox=\"0 0 190 135\" class=\"math-svg\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\"><line x1=\"14\" y1=\"67.5\" x2=\"178\" y2=\"67.5\" class=\"svg-axis\"/><polygon points=\"180,67.5 174,64.5 174,70.5\" class=\"svg-axis-arrow\"/><text x=\"180\" y=\"79.5\" class=\"svg-axis-label\">x</text><line x1=\"95.0\" y1=\"123\" x2=\"95.0\" y2=\"10\" class=\"svg-axis\"/><polygon points=\"95.0,8 92.0,14 98.0,14\" class=\"svg-axis-arrow\"/><text x=\"102.0\" y=\"15\" class=\"svg-axis-label\">y</text><text x=\"85.0\" y=\"79.5\" class=\"svg-tick-label\">O</text><line x1=\"34.8\" y1=\"107.7\" x2=\"167.2\" y2=\"19.2\" class=\"svg-dashed\"/><path d=\"M 22.8 99.5 L 23.4 99.3 L 23.9 99.2 L 24.5 99.0 L 25.0 98.8 L 25.6 98.6 L 26.1 98.4 L 26.7 98.2 L 27.2 98.0 L 27.8 97.8 L 28.3 97.6 L 28.9 97.4 L 29.4 97.2 L 30.0 97.0 L 30.5 96.8 L 31.1 96.6 L 31.6 96.4 L 32.2 96.2 L 32.7 96.0 L 33.3 95.7 L 33.8 95.5 L 34.4 95.3 L 34.9 95.1 L 35.5 94.9 L 36.0 94.6 L 36.6 94.4 L 37.1 94.2 L 37.7 94.0 L 38.2 93.7 L 38.8 93.5 L 39.3 93.3 L 39.9 93.0 L 40.4 92.8 L 41.0 92.6 L 41.5 92.3 L 42.1 92.1 L 42.6 91.8 L 43.2 91.6 L 43.7 91.3 L 44.3 91.1 L 44.8 90.8 L 45.4 90.6 L 45.9 90.3 L 46.5 90.0 L 47.0 89.8 L 47.6 89.5 L 48.1 89.2 L 48.7 89.0 L 49.2 88.7 L 49.8 88.4 L 50.3 88.1 L 50.9 87.8 L 51.4 87.5 L 52.0 87.3 L 52.5 87.0 L 53.1 86.7 L 53.6 86.4 L 54.2 86.1 L 54.7 85.7 L 55.3 85.4 L 55.8 85.1 L 56.4 84.8 L 56.9 84.5 L 57.5 84.1 L 58.0 83.8 L 58.6 83.5 L 59.1 83.1 L 59.7 82.8 L 60.2 82.4 L 60.8 82.1 L 61.3 81.7 L 61.9 81.4 L 62.4 81.0 L 63.0 80.6 L 63.5 80.3 L 64.1 79.9 L 64.6 79.5 L 65.2 79.1 L 65.7 78.7 L 66.3 78.3 L 66.8 77.9 L 67.4 77.4 L 67.9 77.0 L 68.5 76.6 L 69.0 76.1 L 69.6 75.7 L 70.1 75.2 L 70.7 74.8 L 71.2 74.3 L 71.8 73.8 L 72.3 73.3 L 72.9 72.8 L 73.4 72.3 L 74.0 71.8 L 74.5 71.3 L 75.1 70.7 L 75.6 70.2 L 76.2 69.6 L 76.7 69.1 L 77.3 68.5 L 77.8 67.9 L 78.4 67.3 L 78.9 66.6 L 79.5 66.0 L 80.0 65.3 L 80.6 64.7 L 81.1 64.0 L 81.7 63.3 L 82.2 62.5 L 82.8 61.8 L 83.3 61.0 L 83.9 60.2 L 84.4 59.4 L 85.0 58.6 L 85.5 57.7 L 86.1 56.8 L 86.6 55.9 L 87.2 54.9 L 87.7 53.9 L 88.3 52.9 L 88.8 51.8 L 89.4 50.7 L 89.9 49.5 L 90.5 48.3 L 91.0 47.0 L 91.6 45.7 L 92.1 44.2 L 92.7 42.7 L 93.2 41.1 L 93.8 39.4 L 94.3 37.6 L 94.9 35.7 L 95.4 33.6 L 96.0 31.4 L 96.5 28.9 L 97.1 26.2 L 97.6 23.2 L 98.2 19.7 L 98.7 15.8 L 99.3 11.3 L 99.8 5.7\" class=\"svg-curve\" fill=\"none\"/></svg>",
      "<svg viewBox=\"0 0 190 135\" class=\"math-svg\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\"><line x1=\"14\" y1=\"67.5\" x2=\"178\" y2=\"67.5\" class=\"svg-axis\"/><polygon points=\"180,67.5 174,64.5 174,70.5\" class=\"svg-axis-arrow\"/><text x=\"180\" y=\"79.5\" class=\"svg-axis-label\">x</text><line x1=\"95.0\" y1=\"123\" x2=\"95.0\" y2=\"10\" class=\"svg-axis\"/><polygon points=\"95.0,8 92.0,14 98.0,14\" class=\"svg-axis-arrow\"/><text x=\"102.0\" y=\"15\" class=\"svg-axis-label\">y</text><text x=\"85.0\" y=\"79.5\" class=\"svg-tick-label\">O</text><line x1=\"34.8\" y1=\"107.7\" x2=\"167.2\" y2=\"19.2\" class=\"svg-dashed\"/><path d=\"M 104.6 129.2 L 105.1 124.3 L 105.6 120.2 L 106.1 116.6 L 106.6 113.4 L 107.1 110.6 L 107.5 108.0 L 108.0 105.7 L 108.5 103.5 L 109.0 101.5 L 109.5 99.7 L 110.0 97.9 L 110.4 96.3 L 110.9 94.8 L 111.4 93.3 L 111.9 91.9 L 112.4 90.6 L 112.9 89.4 L 113.4 88.2 L 113.8 87.0 L 114.3 85.9 L 114.8 84.9 L 115.3 83.9 L 115.8 82.9 L 116.3 81.9 L 116.7 81.0 L 117.2 80.2 L 117.7 79.3 L 118.2 78.5 L 118.7 77.7 L 119.2 76.9 L 119.7 76.1 L 120.1 75.4 L 120.6 74.7 L 121.1 74.0 L 121.6 73.3 L 122.1 72.7 L 122.6 72.0 L 123.0 71.4 L 123.5 70.8 L 124.0 70.2 L 124.5 69.6 L 125.0 69.0 L 125.5 68.4 L 126.0 67.9 L 126.4 67.3 L 126.9 66.8 L 127.4 66.3 L 127.9 65.8 L 128.4 65.3 L 128.9 64.8 L 129.3 64.3 L 129.8 63.8 L 130.3 63.3 L 130.8 62.9 L 131.3 62.4 L 131.8 62.0 L 132.3 61.6 L 132.7 61.1 L 133.2 60.7 L 133.7 60.3 L 134.2 59.9 L 134.7 59.5 L 135.2 59.1 L 135.6 58.7 L 136.1 58.3 L 136.6 57.9 L 137.1 57.5 L 137.6 57.2 L 138.1 56.8 L 138.6 56.4 L 139.0 56.1 L 139.5 55.7 L 140.0 55.4 L 140.5 55.0 L 141.0 54.7 L 141.5 54.4 L 141.9 54.0 L 142.4 53.7 L 142.9 53.4 L 143.4 53.1 L 143.9 52.8 L 144.4 52.5 L 144.9 52.2 L 145.3 51.9 L 145.8 51.6 L 146.3 51.3 L 146.8 51.0 L 147.3 50.7 L 147.8 50.4 L 148.3 50.1 L 148.7 49.8 L 149.2 49.5 L 149.7 49.3 L 150.2 49.0 L 150.7 48.7 L 151.2 48.5 L 151.6 48.2 L 152.1 47.9 L 152.6 47.7 L 153.1 47.4 L 153.6 47.2 L 154.1 46.9 L 154.6 46.7 L 155.0 46.4 L 155.5 46.2 L 156.0 45.9 L 156.5 45.7 L 157.0 45.4 L 157.5 45.2 L 157.9 45.0 L 158.4 44.7 L 158.9 44.5 L 159.4 44.3 L 159.9 44.1 L 160.4 43.8 L 160.9 43.6 L 161.3 43.4 L 161.8 43.2 L 162.3 43.0 L 162.8 42.7 L 163.3 42.5 L 163.8 42.3 L 164.2 42.1 L 164.7 41.9 L 165.2 41.7 L 165.7 41.5 L 166.2 41.3 L 166.7 41.1 L 167.2 40.9 L 167.6 40.7 L 168.1 40.5 L 168.6 40.3 L 169.1 40.1 L 169.6 39.9 L 170.1 39.7 L 170.5 39.5 L 171.0 39.3 L 171.5 39.1 L 172.0 38.9\" class=\"svg-curve\" fill=\"none\"/></svg>"
    ],
    "correctIndex": 3,
    "explanation": "Os gráficos de $f$ e $f^{-1}$ são simétricos relativamente à reta $y = x$. Apenas a opção (D) é simétrica do gráfico de $f$ em relação à reta $r$."
  },
  {
    "id": 72,
    "topic": "Função Inversa e Composta",
    "source": "Ficha 4 · Ex. 12 (TI 11.º 2008)",
    "question": "Na figura está representada parte do gráfico de uma função $g$, e seja $f(x) = |x|$. Qual é o valor de $(f \\circ g)(-3)$?",
    "svg": "<svg viewBox=\"0 0 240 180\" class=\"math-svg\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\"><line x1=\"14\" y1=\"62.5\" x2=\"228\" y2=\"62.5\" class=\"svg-axis\"/><polygon points=\"230,62.5 224,59.5 224,65.5\" class=\"svg-axis-arrow\"/><text x=\"230\" y=\"74.5\" class=\"svg-axis-label\">x</text><line x1=\"116.7\" y1=\"168\" x2=\"116.7\" y2=\"10\" class=\"svg-axis\"/><polygon points=\"116.7,8 113.7,14 119.7,14\" class=\"svg-axis-arrow\"/><text x=\"123.7\" y=\"15\" class=\"svg-axis-label\">y</text><text x=\"106.7\" y=\"74.5\" class=\"svg-tick-label\">O</text><line x1=\"50.9\" y1=\"59.5\" x2=\"50.9\" y2=\"65.5\" class=\"svg-axis\"/><text x=\"50.9\" y=\"75.5\" text-anchor=\"middle\" class=\"svg-tick-label\">-3</text><line x1=\"182.5\" y1=\"59.5\" x2=\"182.5\" y2=\"65.5\" class=\"svg-axis\"/><text x=\"182.5\" y=\"75.5\" text-anchor=\"middle\" class=\"svg-tick-label\">3</text><line x1=\"113.7\" y1=\"147.1\" x2=\"119.7\" y2=\"147.1\" class=\"svg-axis\"/><text x=\"109.7\" y=\"150.6\" text-anchor=\"end\" class=\"svg-tick-label\">-4</text><line x1=\"50.9\" y1=\"62.5\" x2=\"50.9\" y2=\"147.1\" class=\"svg-dashed\"/><line x1=\"116.7\" y1=\"147.1\" x2=\"50.9\" y2=\"147.1\" class=\"svg-dashed\"/><path d=\"M 41.1 177.3 L 42.3 173.5 L 43.5 169.7 L 44.6 166.0 L 45.8 162.3 L 47.0 158.7 L 48.2 155.2 L 49.3 151.7 L 50.5 148.2 L 51.7 144.8 L 52.9 141.5 L 54.0 138.2 L 55.2 135.0 L 56.4 131.8 L 57.6 128.7 L 58.7 125.6 L 59.9 122.6 L 61.1 119.7 L 62.3 116.8 L 63.4 113.9 L 64.6 111.1 L 65.8 108.4 L 67.0 105.7 L 68.1 103.1 L 69.3 100.5 L 70.5 97.9 L 71.7 95.5 L 72.8 93.1 L 74.0 90.7 L 75.2 88.4 L 76.4 86.1 L 77.5 83.9 L 78.7 81.8 L 79.9 79.7 L 81.1 77.6 L 82.2 75.7 L 83.4 73.7 L 84.6 71.8 L 85.8 70.0 L 86.9 68.2 L 88.1 66.5 L 89.3 64.9 L 90.5 63.3 L 91.6 61.7 L 92.8 60.2 L 94.0 58.8 L 95.2 57.4 L 96.3 56.0 L 97.5 54.7 L 98.7 53.5 L 99.9 52.3 L 101.0 51.2 L 102.2 50.1 L 103.4 49.1 L 104.6 48.2 L 105.7 47.2 L 106.9 46.4 L 108.1 45.6 L 109.3 44.8 L 110.4 44.2 L 111.6 43.5 L 112.8 42.9 L 114.0 42.4 L 115.1 41.9 L 116.3 41.5 L 117.5 41.1 L 118.7 40.8 L 119.8 40.6 L 121.0 40.3 L 122.2 40.2 L 123.4 40.1 L 124.5 40.1 L 125.7 40.1 L 126.9 40.1 L 128.1 40.2 L 129.2 40.4 L 130.4 40.6 L 131.6 40.9 L 132.8 41.2 L 133.9 41.6 L 135.1 42.1 L 136.3 42.6 L 137.5 43.1 L 138.6 43.7 L 139.8 44.4 L 141.0 45.1 L 142.2 45.9 L 143.3 46.7 L 144.5 47.5 L 145.7 48.5 L 146.9 49.4 L 148.0 50.5 L 149.2 51.6 L 150.4 52.7 L 151.6 53.9 L 152.7 55.2 L 153.9 56.5 L 155.1 57.8 L 156.3 59.2 L 157.4 60.7 L 158.6 62.2 L 159.8 63.8 L 161.0 65.4 L 162.1 67.1 L 163.3 68.8 L 164.5 70.6 L 165.7 72.5 L 166.8 74.4 L 168.0 76.3 L 169.2 78.3 L 170.4 80.4 L 171.5 82.5 L 172.7 84.6 L 173.9 86.9 L 175.1 89.1 L 176.2 91.5 L 177.4 93.9 L 178.6 96.3 L 179.8 98.8 L 180.9 101.3 L 182.1 103.9 L 183.3 106.6 L 184.5 109.3 L 185.6 112.0 L 186.8 114.9 L 188.0 117.7 L 189.2 120.6 L 190.4 123.6 L 191.5 126.6 L 192.7 129.7 L 193.9 132.9 L 195.1 136.1 L 196.2 139.3 L 197.4 142.6 L 198.6 146.0 L 199.8 149.4 L 200.9 152.8 L 202.1 156.3 L 203.3 159.9 L 204.5 163.5\" class=\"svg-curve\" fill=\"none\"/><circle cx=\"50.9\" cy=\"147.1\" r=\"3.4\" class=\"svg-point\"/><text x=\"193.5\" y=\"113.3\" class=\"svg-func-label\">g</text></svg>",
    "options": [
      "$-4$",
      "$0$",
      "$3$",
      "$4$"
    ],
    "correctIndex": 3,
    "explanation": "Pelo gráfico, $g(-3) = -4$. Assim, $(f\\circ g)(-3) = f(-4) = |-4| = 4$."
  },
  {
    "id": 73,
    "topic": "Função Inversa e Composta",
    "source": "Ficha 4 · Ex. 13 (TI 11.º 2007)",
    "question": "Considere as funções $f$ (tabela), $g(x) = 2x + 1$ e $h$ (gráfico). Qual é o valor de $f^{-1}(2) + (g \\circ h)(\\sqrt{2})$?",
    "svg": "<div class=\"svg-pair\"><table class=\"math-table\"><thead><tr><th>$x$</th><th>$1$</th><th>$2$</th><th>$3$</th></tr></thead><tbody><tr><td>$f(x)$</td><td>$3$</td><td>$1$</td><td>$2$</td></tr></tbody></table><svg viewBox=\"0 0 215 155\" class=\"math-svg\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\"><line x1=\"14\" y1=\"117.6\" x2=\"203\" y2=\"117.6\" class=\"svg-axis\"/><polygon points=\"205,117.6 199,114.6 199,120.6\" class=\"svg-axis-arrow\"/><text x=\"205\" y=\"129.6\" class=\"svg-axis-label\">x</text><line x1=\"43.6\" y1=\"143\" x2=\"43.6\" y2=\"10\" class=\"svg-axis\"/><polygon points=\"43.6,8 40.6,14 46.6,14\" class=\"svg-axis-arrow\"/><text x=\"50.6\" y=\"15\" class=\"svg-axis-label\">y</text><text x=\"33.6\" y=\"129.6\" class=\"svg-tick-label\">O</text><line x1=\"75.5\" y1=\"114.6\" x2=\"75.5\" y2=\"120.6\" class=\"svg-axis\"/><text x=\"75.5\" y=\"130.6\" text-anchor=\"middle\" class=\"svg-tick-label\">1</text><line x1=\"139.5\" y1=\"114.6\" x2=\"139.5\" y2=\"120.6\" class=\"svg-axis\"/><text x=\"139.5\" y=\"130.6\" text-anchor=\"middle\" class=\"svg-tick-label\">3</text><line x1=\"171.4\" y1=\"114.6\" x2=\"171.4\" y2=\"120.6\" class=\"svg-axis\"/><text x=\"171.4\" y=\"130.6\" text-anchor=\"middle\" class=\"svg-tick-label\">4</text><line x1=\"40.6\" y1=\"90.9\" x2=\"46.6\" y2=\"90.9\" class=\"svg-axis\"/><text x=\"36.6\" y=\"94.4\" text-anchor=\"end\" class=\"svg-tick-label\">1</text><line x1=\"40.6\" y1=\"64.1\" x2=\"46.6\" y2=\"64.1\" class=\"svg-axis\"/><text x=\"36.6\" y=\"67.6\" text-anchor=\"end\" class=\"svg-tick-label\">2</text><line x1=\"40.6\" y1=\"37.4\" x2=\"46.6\" y2=\"37.4\" class=\"svg-axis\"/><text x=\"36.6\" y=\"40.9\" text-anchor=\"end\" class=\"svg-tick-label\">3</text><line x1=\"75.5\" y1=\"117.6\" x2=\"75.5\" y2=\"37.4\" class=\"svg-dashed\"/><line x1=\"139.5\" y1=\"117.6\" x2=\"139.5\" y2=\"64.1\" class=\"svg-dashed\"/><line x1=\"171.4\" y1=\"117.6\" x2=\"171.4\" y2=\"64.1\" class=\"svg-dashed\"/><line x1=\"43.6\" y1=\"64.1\" x2=\"139.5\" y2=\"64.1\" class=\"svg-dashed\"/><line x1=\"43.6\" y1=\"90.9\" x2=\"75.5\" y2=\"90.9\" class=\"svg-dashed\"/><line x1=\"43.6\" y1=\"37.4\" x2=\"75.5\" y2=\"37.4\" class=\"svg-curve\"/><line x1=\"75.5\" y1=\"90.9\" x2=\"139.5\" y2=\"90.9\" class=\"svg-curve\"/><line x1=\"139.5\" y1=\"64.1\" x2=\"171.4\" y2=\"64.1\" class=\"svg-curve\"/><circle cx=\"43.6\" cy=\"37.4\" r=\"3.4\" class=\"svg-point\"/><circle cx=\"75.5\" cy=\"37.4\" r=\"3.4\" class=\"svg-point\"/><circle cx=\"139.5\" cy=\"64.1\" r=\"3.4\" class=\"svg-point\"/><circle cx=\"171.4\" cy=\"64.1\" r=\"3.4\" class=\"svg-point\"/><circle cx=\"75.5\" cy=\"90.9\" r=\"3.4\" class=\"svg-open-point\"/><circle cx=\"139.5\" cy=\"90.9\" r=\"3.4\" class=\"svg-open-point\"/><text x=\"181.0\" y=\"56.1\" class=\"svg-func-label\">h</text></svg></div>",
    "options": [
      "$4$",
      "$5$",
      "$6$",
      "$7$"
    ],
    "correctIndex": 2,
    "explanation": "Da tabela, $f(3) = 2 \\Rightarrow f^{-1}(2) = 3$. Como $1 < \\sqrt{2} < 3$, pelo gráfico $h(\\sqrt{2}) = 1$, logo $g(1) = 2(1)+1 = 3$. A soma é $3 + 3 = 6$."
  },
  {
    "id": 74,
    "topic": "Função Inversa e Composta",
    "source": "Ficha 4 · Ex. 14 (Exame 2005)",
    "question": "Na figura está representada parte do gráfico de uma função $f$, contínua em $\\mathbb{R}$, com apenas dois zeros: $-3$ e $1$. Seja $g(x) = \\sqrt{f(x)}$. Qual dos seguintes conjuntos pode ser o domínio de $g$?",
    "svg": "<svg viewBox=\"0 0 240 180\" class=\"math-svg\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\"><line x1=\"14\" y1=\"113.7\" x2=\"228\" y2=\"113.7\" class=\"svg-axis\"/><polygon points=\"230,113.7 224,110.7 224,116.7\" class=\"svg-axis-arrow\"/><text x=\"230\" y=\"125.7\" class=\"svg-axis-label\">x</text><line x1=\"130.7\" y1=\"168\" x2=\"130.7\" y2=\"10\" class=\"svg-axis\"/><polygon points=\"130.7,8 127.7,14 133.7,14\" class=\"svg-axis-arrow\"/><text x=\"137.7\" y=\"15\" class=\"svg-axis-label\">y</text><text x=\"120.7\" y=\"125.7\" class=\"svg-tick-label\">O</text><line x1=\"50.2\" y1=\"110.7\" x2=\"50.2\" y2=\"116.7\" class=\"svg-axis\"/><text x=\"50.2\" y=\"126.7\" text-anchor=\"middle\" class=\"svg-tick-label\">-3</text><line x1=\"157.6\" y1=\"110.7\" x2=\"157.6\" y2=\"116.7\" class=\"svg-axis\"/><text x=\"157.6\" y=\"126.7\" text-anchor=\"middle\" class=\"svg-tick-label\">1</text><path d=\"M 31.4 182.8 L 32.7 176.9 L 34.0 171.1 L 35.2 165.6 L 36.5 160.2 L 37.7 155.1 L 39.0 150.1 L 40.3 145.3 L 41.5 140.7 L 42.8 136.3 L 44.1 132.0 L 45.3 127.9 L 46.6 124.0 L 47.9 120.2 L 49.1 116.7 L 50.4 113.2 L 51.7 110.0 L 52.9 106.8 L 54.2 103.9 L 55.5 101.1 L 56.7 98.4 L 58.0 95.9 L 59.3 93.5 L 60.5 91.3 L 61.8 89.2 L 63.1 87.2 L 64.3 85.4 L 65.6 83.7 L 66.9 82.1 L 68.1 80.6 L 69.4 79.3 L 70.6 78.1 L 71.9 76.9 L 73.2 75.9 L 74.4 75.0 L 75.7 74.3 L 77.0 73.6 L 78.2 73.0 L 79.5 72.5 L 80.8 72.1 L 82.0 71.8 L 83.3 71.6 L 84.6 71.4 L 85.8 71.4 L 87.1 71.4 L 88.4 71.5 L 89.6 71.7 L 90.9 71.9 L 92.2 72.3 L 93.4 72.6 L 94.7 73.1 L 96.0 73.6 L 97.2 74.2 L 98.5 74.8 L 99.8 75.5 L 101.0 76.2 L 102.3 77.0 L 103.5 77.8 L 104.8 78.6 L 106.1 79.5 L 107.3 80.4 L 108.6 81.4 L 109.9 82.4 L 111.1 83.4 L 112.4 84.4 L 113.7 85.5 L 114.9 86.5 L 116.2 87.6 L 117.5 88.7 L 118.7 89.8 L 120.0 91.0 L 121.3 92.1 L 122.5 93.2 L 123.8 94.3 L 125.1 95.5 L 126.3 96.6 L 127.6 97.7 L 128.9 98.7 L 130.1 99.8 L 131.4 100.9 L 132.7 101.9 L 133.9 102.9 L 135.2 103.9 L 136.5 104.8 L 137.7 105.8 L 139.0 106.6 L 140.2 107.5 L 141.5 108.3 L 142.8 109.1 L 144.0 109.8 L 145.3 110.4 L 146.6 111.0 L 147.8 111.6 L 149.1 112.1 L 150.4 112.5 L 151.6 112.9 L 152.9 113.2 L 154.2 113.5 L 155.4 113.6 L 156.7 113.7 L 158.0 113.7 L 159.2 113.7 L 160.5 113.5 L 161.8 113.3 L 163.0 113.0 L 164.3 112.5 L 165.6 112.0 L 166.8 111.4 L 168.1 110.7 L 169.4 109.9 L 170.6 109.0 L 171.9 108.0 L 173.1 106.9 L 174.4 105.6 L 175.7 104.2 L 176.9 102.8 L 178.2 101.2 L 179.5 99.4 L 180.7 97.6 L 182.0 95.6 L 183.3 93.4 L 184.5 91.2 L 185.8 88.8 L 187.1 86.2 L 188.3 83.6 L 189.6 80.7 L 190.9 77.7 L 192.1 74.6 L 193.4 71.3 L 194.7 67.9 L 195.9 64.2 L 197.2 60.5 L 198.5 56.5 L 199.7 52.4 L 201.0 48.1 L 202.3 43.6 L 203.5 39.0 L 204.8 34.2 L 206.0 29.2 L 207.3 24.0 L 208.6 18.6\" class=\"svg-curve\" fill=\"none\"/><text x=\"197.8\" y=\"35.5\" class=\"svg-func-label\">f</text></svg>",
    "options": [
      "$]-\\infty, 1]$",
      "$\\mathbb{R} \\setminus \\{-3, 1\\}$",
      "$]-\\infty, -3]$",
      "$[-3, +\\infty[$"
    ],
    "correctIndex": 3,
    "explanation": "$g(x) = \\sqrt{f(x)}$ está definida quando $f(x) \\ge 0$. Pelo gráfico, $f(x) \\ge 0$ para $x \\in [-3, +\\infty[$."
  },
  {
    "id": 75,
    "topic": "Função Inversa e Composta",
    "source": "Ficha 4 · Ex. 14-var (Exame 2002 / Ficha 4)",
    "question": "Seja $f$ a função bijetiva definida em $\\mathbb{R}$ por $f(x) = 2x^3 - 1$. Qual das expressões seguintes define a função inversa $f^{-1}$?",
    "options": [
      "$\\sqrt[3]{\\dfrac{x + 1}{2}}$",
      "$\\sqrt[3]{\\dfrac{x - 1}{2}}$",
      "$\\dfrac{\\sqrt[3]{x} + 1}{2}$",
      "$\\dfrac{1}{2x^3 - 1}$"
    ],
    "correctIndex": 0,
    "explanation": "$y = 2x^3 - 1 \\Leftrightarrow x^3 = \\dfrac{y+1}{2} \\Leftrightarrow x = \\sqrt[3]{\\dfrac{y+1}{2}}$, pelo que $f^{-1}(x) = \\sqrt[3]{\\dfrac{x+1}{2}}$."
  },
  {
    "id": 76,
    "topic": "Exponenciais e Logaritmos",
    "source": "Ficha 5 · Ex. 1 (Exame 2026)",
    "question": "Para $x \\ge -2$, a função $f$ é definida por $f(x) = 2e^{x+2} + 3e^{-x-2}$. No intervalo $[0, +\\infty[$, qual é a solução da equação $f(x-2) = 7$?",
    "options": [
      "$\\ln 3$",
      "$\\ln 2$",
      "$\\ln\\left(\\dfrac{3}{2}\\right)$",
      "$0$"
    ],
    "correctIndex": 0,
    "explanation": "Para $x \\ge 0$, $x - 2 \\ge -2$, logo $f(x-2) = 2e^x + 3e^{-x} = 7$. Multiplicando por $e^x$: $2(e^x)^2 - 7e^x + 3 = 0 \\Leftrightarrow e^x = 3 \\lor e^x = \\dfrac{1}{2}$. Como $x \\ge 0$, $e^x \\ge 1$, pelo que $e^x = 3 \\Leftrightarrow x = \\ln 3$."
  },
  {
    "id": 77,
    "topic": "Exponenciais e Logaritmos",
    "source": "Ficha 5 · Ex. 2 (Exame 2026)",
    "question": "Para certos valores de $a$ e $b$ ($a > 1$ e $b > 1$), tem-se $\\log_a(b^2) = 16$. Qual é o valor de $\\log_a\\left(\\dfrac{a}{b}\\right)$?",
    "options": [
      "$-7$",
      "$-3$",
      "$5$",
      "$9$"
    ],
    "correctIndex": 0,
    "explanation": "$\\log_a(b^2) = 2\\log_a b = 16 \\Rightarrow \\log_a b = 8$. Assim, $\\log_a\\left(\\dfrac{a}{b}\\right) = \\log_a a - \\log_a b = 1 - 8 = -7$."
  },
  {
    "id": 78,
    "topic": "Exponenciais e Logaritmos",
    "source": "Ficha 5 · Ex. 5 (Exame 2024)",
    "question": "Qual é a solução real da equação $\\dfrac{1}{2}\\log_2 x - \\log_2\\sqrt{x+1} = -1$?",
    "options": [
      "$\\dfrac{1}{3}$",
      "$3$",
      "$\\dfrac{1}{4}$",
      "$2$"
    ],
    "correctIndex": 0,
    "explanation": "Domínio: $x > 0$. A equação equivale a $\\dfrac{1}{2}\\left(\\log_2 x - \\log_2(x+1)\\right) = -1 \\Leftrightarrow \\log_2\\left(\\dfrac{x}{x+1}\\right) = -2 \\Leftrightarrow \\dfrac{x}{x+1} = \\dfrac{1}{4} \\Leftrightarrow 4x = x+1 \\Leftrightarrow x = \\dfrac{1}{3}$."
  },
  {
    "id": 79,
    "topic": "Exponenciais e Logaritmos",
    "source": "Ficha 5 · Ex. 7 (Exame 2023)",
    "question": "Para certos valores de $a > 1$ e $b > 1$, tem-se $\\log_a\\left(\\dfrac{b}{a}\\right) = 2$. Qual é o valor de $\\log_a\\left(\\sqrt{a^3} \\times b^2\\right)$?",
    "options": [
      "$\\dfrac{13}{2}$",
      "$\\dfrac{15}{2}$",
      "$\\dfrac{19}{2}$",
      "$\\dfrac{21}{2}$"
    ],
    "correctIndex": 1,
    "explanation": "$\\log_a b - \\log_a a = 2 \\Rightarrow \\log_a b = 3$. Assim, $\\log_a\\left(\\sqrt{a^3} \\times b^2\\right) = \\log_a(a^{3/2}) + 2\\log_a b = \\dfrac{3}{2} + 2(3) = \\dfrac{15}{2}$."
  },
  {
    "id": 80,
    "topic": "Exponenciais e Logaritmos",
    "source": "Ficha 5 · Ex. 8 (Exame 2023)",
    "question": "Qual é a solução real da equação $\\dfrac{e^x - e^{-x}}{e^x + e^{-x}} = \\dfrac{1}{3}$?",
    "options": [
      "$\\dfrac{\\ln 2}{2}$",
      "$\\ln 2$",
      "$\\ln 3$",
      "$\\dfrac{\\ln 3}{2}$"
    ],
    "correctIndex": 0,
    "explanation": "$3(e^x - e^{-x}) = e^x + e^{-x} \\Leftrightarrow 2e^x = 4e^{-x} \\Leftrightarrow e^{2x} = 2 \\Leftrightarrow 2x = \\ln 2 \\Leftrightarrow x = \\dfrac{\\ln 2}{2}$."
  },
  {
    "id": 81,
    "topic": "Exponenciais e Logaritmos",
    "source": "Ficha 5 · Ex. 14 (Exame 2021)",
    "question": "A temperatura de uma substância após $t$ minutos é $T(t) = 20 + 100e^{-kt}$. No instante $t_1 > 0$, a temperatura foi $30^\\circ\\text{C}$. Qual é o valor de $k$?",
    "options": [
      "$\\ln\\dfrac{10}{t_1}$",
      "$t_1 - \\ln 10$",
      "$\\dfrac{\\ln 10}{t_1}$",
      "$t_1 + \\ln 10$"
    ],
    "correctIndex": 2,
    "explanation": "$20 + 100e^{-kt_1} = 30 \\Leftrightarrow e^{-kt_1} = \\dfrac{1}{10} \\Leftrightarrow -kt_1 = -\\ln 10 \\Leftrightarrow k = \\dfrac{\\ln 10}{t_1}$."
  },
  {
    "id": 82,
    "topic": "Exponenciais e Logaritmos",
    "source": "Ficha 5 · Ex. 16 (Exame 2021)",
    "question": "Qual é o conjunto solução da equação $\\ln\\left((1-x)e^{x-1}\\right) = x$?",
    "options": [
      "$\\{1 - e\\}$",
      "$\\{e - 1\\}$",
      "$\\{1\\}$",
      "$\\{-e\\}$"
    ],
    "correctIndex": 0,
    "explanation": "Para $1-x > 0$ ($x<1$), $\\ln(1-x) + x - 1 = x \\Leftrightarrow \\ln(1-x) = 1 \\Leftrightarrow 1-x = e \\Leftrightarrow x = 1 - e < 1$."
  },
  {
    "id": 83,
    "topic": "Exponenciais e Logaritmos",
    "source": "Ficha 5 · Ex. 17 (Exame 2020)",
    "question": "Dados dois números reais positivos, sabe-se que a soma dos seus logaritmos na base $8$ é igual a $\\dfrac{1}{3}$. A que é igual o produto desses dois números?",
    "options": [
      "$2$",
      "$3$",
      "$8$",
      "$9$"
    ],
    "correctIndex": 0,
    "explanation": "$\\log_8 a + \\log_8 b = \\log_8(ab) = \\dfrac{1}{3} \\Leftrightarrow ab = 8^{1/3} = 2$."
  },
  {
    "id": 84,
    "topic": "Exponenciais e Logaritmos",
    "source": "Ficha 5 · Ex. 18.2 (Exame 2020)",
    "question": "Seja $f(x) = x + \\ln(e^x + 1)$ e $h(x) = f(x) - x$, para $x \\in ]-\\infty, 2]$. Qual das expressões seguintes define a função inversa $h^{-1}$?",
    "options": [
      "$e^x - 1$",
      "$1 - e^x$",
      "$\\ln(e^x - 1)$",
      "$\\ln(1 - e^x)$"
    ],
    "correctIndex": 2,
    "explanation": "$h(x) = \\ln(e^x + 1)$. Fazendo $y = \\ln(e^x + 1) \\Leftrightarrow e^y = e^x + 1 \\Leftrightarrow e^x = e^y - 1 \\Leftrightarrow x = \\ln(e^y - 1)$."
  },
  {
    "id": 85,
    "topic": "Exponenciais e Logaritmos",
    "source": "Ficha 5 · Ex. 20 (Exame 2019)",
    "question": "Sejam $a$ e $b$ reais positivos tais que $a > b$ e $a + b = 2(a - b)$. Qual é o valor, arredondado às décimas, de $\\ln(a^2 - b^2) - 2\\ln(a + b)$?",
    "options": [
      "$0{,}7$",
      "$1{,}4$",
      "$-0{,}7$",
      "$-1{,}4$"
    ],
    "correctIndex": 2,
    "explanation": "$\\ln((a-b)(a+b)) - \\ln((a+b)^2) = \\ln\\left(\\dfrac{a-b}{a+b}\\right) = \\ln\\left(\\dfrac{1}{2}\\right) = -\\ln 2 \\approx -0{,}7$."
  },
  {
    "id": 86,
    "topic": "Exponenciais e Logaritmos",
    "source": "Ficha 5 · Ex. 21 (Exame 2018)",
    "question": "Seja $f(x) = \\begin{cases} 3 + \\dfrac{e^x}{1-x}, & x < 1 \\\\ \\dfrac{\\ln(x^2)+2}{x}, & x \\ge 1 \\end{cases}$ e $h(x) = x + 1$. Qual é o valor de $(f \\circ h^{-1})(2)$?",
    "options": [
      "$0$",
      "$1$",
      "$2$",
      "$3$"
    ],
    "correctIndex": 2,
    "explanation": "$h^{-1}(2) = 1$ (pois $h(1) = 2$). Logo $(f\\circ h^{-1})(2) = f(1) = \\dfrac{\\ln(1)+2}{1} = 2$."
  },
  {
    "id": 87,
    "topic": "Exponenciais e Logaritmos",
    "source": "Ficha 5 · Ex. 22 (Exame 2017)",
    "question": "Seja $a$ um número real superior a $1$. Qual é o valor de $4 + \\log_a\\left(5^{\\ln a}\\right)$?",
    "options": [
      "$\\ln(10e)$",
      "$\\ln(5e^4)$",
      "$\\ln(5e^2)$",
      "$\\ln(20e)$"
    ],
    "correctIndex": 1,
    "explanation": "$\\log_a(5^{\\ln a}) = \\ln a \\cdot \\dfrac{\\ln 5}{\\ln a} = \\ln 5$. Assim, $4 + \\ln 5 = \\ln(e^4) + \\ln 5 = \\ln(5e^4)$."
  },
  {
    "id": 88,
    "topic": "Exponenciais e Logaritmos",
    "source": "Ficha 5 · Ex. 25 (Exame 2016)",
    "question": "Sejam $a$ e $b$ reais superiores a $1$ tais que $a = b^3$. Qual é o valor de $\\log_a b + \\log_b a$?",
    "options": [
      "$\\dfrac{4}{3}$",
      "$1$",
      "$\\dfrac{10}{3}$",
      "$3$"
    ],
    "correctIndex": 2,
    "explanation": "$\\log_a b = \\log_{b^3} b = \\dfrac{1}{3}$ e $\\log_b a = \\log_b(b^3) = 3$. Logo $\\dfrac{1}{3} + 3 = \\dfrac{10}{3}$."
  },
  {
    "id": 89,
    "topic": "Exponenciais e Logaritmos",
    "source": "Ficha 5 · Ex. 26 (Exame 2016)",
    "question": "Na figura está representado o gráfico da função $f$, de domínio $[-3, 3]$, onde todos os objetos inteiros têm imagens inteiras. Seja $g(x) = \\ln x$ ($x > 0$). Quais são as soluções da equação $(f \\circ g)(x) = 0$?",
    "svg": "<svg viewBox=\"0 0 240 180\" class=\"math-svg\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\"><line x1=\"18.0\" y1=\"16\" x2=\"18.0\" y2=\"164\" class=\"svg-grid\"/><line x1=\"43.5\" y1=\"16\" x2=\"43.5\" y2=\"164\" class=\"svg-grid\"/><line x1=\"69.0\" y1=\"16\" x2=\"69.0\" y2=\"164\" class=\"svg-grid\"/><line x1=\"94.5\" y1=\"16\" x2=\"94.5\" y2=\"164\" class=\"svg-grid\"/><line x1=\"120.0\" y1=\"16\" x2=\"120.0\" y2=\"164\" class=\"svg-grid\"/><line x1=\"145.5\" y1=\"16\" x2=\"145.5\" y2=\"164\" class=\"svg-grid\"/><line x1=\"171.0\" y1=\"16\" x2=\"171.0\" y2=\"164\" class=\"svg-grid\"/><line x1=\"196.5\" y1=\"16\" x2=\"196.5\" y2=\"164\" class=\"svg-grid\"/><line x1=\"222.0\" y1=\"16\" x2=\"222.0\" y2=\"164\" class=\"svg-grid\"/><line x1=\"18\" y1=\"164.0\" x2=\"222\" y2=\"164.0\" class=\"svg-grid\"/><line x1=\"18\" y1=\"139.3\" x2=\"222\" y2=\"139.3\" class=\"svg-grid\"/><line x1=\"18\" y1=\"114.7\" x2=\"222\" y2=\"114.7\" class=\"svg-grid\"/><line x1=\"18\" y1=\"90.0\" x2=\"222\" y2=\"90.0\" class=\"svg-grid\"/><line x1=\"18\" y1=\"65.3\" x2=\"222\" y2=\"65.3\" class=\"svg-grid\"/><line x1=\"18\" y1=\"40.7\" x2=\"222\" y2=\"40.7\" class=\"svg-grid\"/><line x1=\"18\" y1=\"16.0\" x2=\"222\" y2=\"16.0\" class=\"svg-grid\"/><line x1=\"14\" y1=\"90.0\" x2=\"228\" y2=\"90.0\" class=\"svg-axis\"/><polygon points=\"230,90.0 224,87.0 224,93.0\" class=\"svg-axis-arrow\"/><text x=\"230\" y=\"102.0\" class=\"svg-axis-label\">x</text><line x1=\"120.0\" y1=\"168\" x2=\"120.0\" y2=\"10\" class=\"svg-axis\"/><polygon points=\"120.0,8 117.0,14 123.0,14\" class=\"svg-axis-arrow\"/><text x=\"127.0\" y=\"15\" class=\"svg-axis-label\">y</text><text x=\"110.0\" y=\"102.0\" class=\"svg-tick-label\">O</text><line x1=\"43.5\" y1=\"87.0\" x2=\"43.5\" y2=\"93.0\" class=\"svg-axis\"/><text x=\"43.5\" y=\"103.0\" text-anchor=\"middle\" class=\"svg-tick-label\">-3</text><line x1=\"94.5\" y1=\"87.0\" x2=\"94.5\" y2=\"93.0\" class=\"svg-axis\"/><text x=\"94.5\" y=\"103.0\" text-anchor=\"middle\" class=\"svg-tick-label\">-1</text><line x1=\"145.5\" y1=\"87.0\" x2=\"145.5\" y2=\"93.0\" class=\"svg-axis\"/><text x=\"145.5\" y=\"103.0\" text-anchor=\"middle\" class=\"svg-tick-label\">1</text><line x1=\"196.5\" y1=\"87.0\" x2=\"196.5\" y2=\"93.0\" class=\"svg-axis\"/><text x=\"196.5\" y=\"103.0\" text-anchor=\"middle\" class=\"svg-tick-label\">3</text><line x1=\"117.0\" y1=\"40.7\" x2=\"123.0\" y2=\"40.7\" class=\"svg-axis\"/><text x=\"113.0\" y=\"44.2\" text-anchor=\"end\" class=\"svg-tick-label\">2</text><path d=\"M 43.5 139.3 L 44.6 139.2 L 45.7 138.8 L 46.8 138.2 L 47.9 137.4 L 49.0 136.4 L 50.1 135.3 L 51.1 134.0 L 52.2 132.6 L 53.3 131.2 L 54.4 129.6 L 55.5 128.1 L 56.6 126.5 L 57.7 124.9 L 58.8 123.3 L 59.9 121.9 L 61.0 120.4 L 62.1 119.1 L 63.2 117.9 L 64.3 116.9 L 65.4 116.0 L 66.4 115.4 L 67.5 114.9 L 68.6 114.7 L 69.7 114.6 L 70.8 114.3 L 71.9 113.8 L 73.0 113.0 L 74.1 112.1 L 75.2 111.0 L 76.3 109.8 L 77.4 108.4 L 78.5 107.0 L 79.6 105.5 L 80.7 103.9 L 81.8 102.3 L 82.8 100.8 L 83.9 99.2 L 85.0 97.7 L 86.1 96.2 L 87.2 94.9 L 88.3 93.7 L 89.4 92.6 L 90.5 91.6 L 91.6 90.9 L 92.7 90.4 L 93.8 90.1 L 94.9 90.0 L 96.0 89.5 L 97.0 88.6 L 98.1 87.3 L 99.2 85.5 L 100.3 83.4 L 101.4 81.1 L 102.5 78.4 L 103.6 75.6 L 104.7 72.6 L 105.8 69.5 L 106.9 66.4 L 108.0 63.2 L 109.1 60.1 L 110.2 57.0 L 111.3 54.1 L 112.4 51.3 L 113.4 48.8 L 114.5 46.5 L 115.6 44.5 L 116.7 42.9 L 117.8 41.7 L 118.9 40.9 L 120.0 40.7 L 121.1 40.8 L 122.2 41.2 L 123.3 41.8 L 124.4 42.6 L 125.5 43.6 L 126.6 44.7 L 127.6 46.0 L 128.7 47.4 L 129.8 48.8 L 130.9 50.4 L 132.0 51.9 L 133.1 53.5 L 134.2 55.1 L 135.3 56.7 L 136.4 58.1 L 137.5 59.6 L 138.6 60.9 L 139.7 62.1 L 140.8 63.1 L 141.9 64.0 L 142.9 64.6 L 144.0 65.1 L 145.1 65.3 L 146.2 65.4 L 147.3 65.7 L 148.4 66.2 L 149.5 67.0 L 150.6 67.9 L 151.7 69.0 L 152.8 70.2 L 153.9 71.6 L 155.0 73.0 L 156.1 74.5 L 157.2 76.1 L 158.2 77.7 L 159.3 79.2 L 160.4 80.8 L 161.5 82.3 L 162.6 83.8 L 163.7 85.1 L 164.8 86.3 L 165.9 87.4 L 167.0 88.4 L 168.1 89.1 L 169.2 89.6 L 170.3 89.9 L 171.4 90.0 L 172.5 90.5 L 173.5 91.4 L 174.6 92.7 L 175.7 94.5 L 176.8 96.6 L 177.9 98.9 L 179.0 101.6 L 180.1 104.4 L 181.2 107.4 L 182.3 110.5 L 183.4 113.6 L 184.5 116.8 L 185.6 119.9 L 186.7 123.0 L 187.8 125.9 L 188.8 128.7 L 189.9 131.2 L 191.0 133.5 L 192.1 135.5 L 193.2 137.1 L 194.3 138.3 L 195.4 139.1 L 196.5 139.3\" class=\"svg-curve\" fill=\"none\"/><circle cx=\"43.5\" cy=\"139.3\" r=\"3.4\" class=\"svg-point\"/><circle cx=\"196.5\" cy=\"139.3\" r=\"3.4\" class=\"svg-point\"/></svg>",
    "options": [
      "$\\dfrac{1}{e}$; $e^2$",
      "$e$; $e^2$",
      "$1$; $e$",
      "$\\dfrac{1}{e}$; $e$"
    ],
    "correctIndex": 0,
    "explanation": "$(f\\circ g)(x) = 0 \\Leftrightarrow f(\\ln x) = 0$. Pelo gráfico, os zeros de $f$ são $-1$ e $2$, logo $\\ln x = -1 \\lor \\ln x = 2 \\Leftrightarrow x = \\dfrac{1}{e} \\lor x = e^2$."
  },
  {
    "id": 90,
    "topic": "Exponenciais e Logaritmos",
    "source": "Ficha 5 · Ex. 28 (Exame 2016)",
    "question": "Para certos valores de $a > 1$ e $b > 1$, tem-se $\\log_a(ab^3) = 5$. Qual é o valor de $\\log_b a$?",
    "options": [
      "$\\dfrac{5}{3}$",
      "$\\dfrac{3}{4}$",
      "$\\dfrac{3}{5}$",
      "$\\dfrac{1}{3}$"
    ],
    "correctIndex": 1,
    "explanation": "$\\log_a a + 3\\log_a b = 5 \\Rightarrow 1 + 3\\log_a b = 5 \\Rightarrow \\log_a b = \\dfrac{4}{3}$. Logo $\\log_b a = \\dfrac{1}{\\log_a b} = \\dfrac{3}{4}$."
  },
  {
    "id": 91,
    "topic": "Exponenciais e Logaritmos",
    "source": "Ficha 5 · Ex. 31 (Exame 2015)",
    "question": "Seja $f(x) = e^{a\\ln x}$ de domínio $\\mathbb{R}^+$. Sabe-se que o ponto $P(2, 8)$ pertence ao gráfico de $f$. Qual é o valor de $a$?",
    "options": [
      "$1$",
      "$2$",
      "$3$",
      "$4$"
    ],
    "correctIndex": 2,
    "explanation": "$f(x) = e^{\\ln(x^a)} = x^a$. Como $f(2) = 8$, temos $2^a = 8 \\Leftrightarrow a = 3$."
  },
  {
    "id": 92,
    "topic": "Exponenciais e Logaritmos",
    "source": "Ficha 5 · Ex. 33 (Exame 2015)",
    "question": "Para certos valores de $a > 1$ e $b > 1$, tem-se $\\log_b a = \\dfrac{1}{3}$. Qual é o valor de $\\log_a(a^2 b)$?",
    "options": [
      "$\\dfrac{2}{3}$",
      "$\\dfrac{5}{3}$",
      "$2$",
      "$5$"
    ],
    "correctIndex": 3,
    "explanation": "$\\log_b a = \\dfrac{1}{3} \\Rightarrow \\log_a b = 3$. Assim, $\\log_a(a^2 b) = 2 + \\log_a b = 2 + 3 = 5$."
  },
  {
    "id": 93,
    "topic": "Exponenciais e Logaritmos",
    "source": "Ficha 5 · Ex. 38 (Exame 2013)",
    "question": "Seja $a > 0$. Considere o conjunto $S = \\{x \\in \\mathbb{R} : \\ln(e^{-x} - a) \\le 0\\}$. Qual dos conjuntos seguintes é o conjunto $S$?",
    "options": [
      "$]-\\ln(1+a), -\\ln a[$",
      "$[-\\ln(1+a), -\\ln a[$",
      "$]-\\infty, -\\ln(1+a)]$",
      "$[-\\ln(1+a), +\\infty[$"
    ],
    "correctIndex": 1,
    "explanation": "Condição de existência e inequação: $0 < e^{-x} - a \\le 1 \\Leftrightarrow a < e^{-x} \\le 1 + a \\Leftrightarrow \\ln a < -x \\le \\ln(1+a) \\Leftrightarrow -\\ln(1+a) \\le x < -\\ln a$."
  },
  {
    "id": 94,
    "topic": "Exponenciais e Logaritmos",
    "source": "Ficha 5 · Ex. 39 (Exame 2013)",
    "question": "Sejam $1 < a < b$ e $\\log_a b = 3$. Qual é o valor de $\\log_a\\left(a^5 \\times \\sqrt[3]{b}\\right) + a^{\\log_a b}$?",
    "options": [
      "$6 + b$",
      "$8 + b$",
      "$6 + a^b$",
      "$8 + a^b$"
    ],
    "correctIndex": 0,
    "explanation": "$\\log_a(a^5 \\cdot b^{1/3}) + a^{\\log_a b} = 5 + \\dfrac{1}{3}(3) + b = 6 + b$."
  },
  {
    "id": 95,
    "topic": "Exponenciais e Logaritmos",
    "source": "Ficha 5 · Ex. 51 (TI 12.º 2011)",
    "question": "Na figura está representada parte do gráfico da função $f(x) = \\log_9(x)$. $P$ é o ponto do gráfico de $f$ com ordenada $\\dfrac{1}{2}$. Qual é a abcissa do ponto $P$?",
    "svg": "<svg viewBox=\"0 0 240 180\" class=\"math-svg\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\"><line x1=\"14\" y1=\"112.5\" x2=\"228\" y2=\"112.5\" class=\"svg-axis\"/><polygon points=\"230,112.5 224,109.5 224,115.5\" class=\"svg-axis-arrow\"/><text x=\"230\" y=\"124.5\" class=\"svg-axis-label\">x</text><line x1=\"46.1\" y1=\"168\" x2=\"46.1\" y2=\"10\" class=\"svg-axis\"/><polygon points=\"46.1,8 43.1,14 49.1,14\" class=\"svg-axis-arrow\"/><text x=\"53.1\" y=\"15\" class=\"svg-axis-label\">y</text><text x=\"36.1\" y=\"124.5\" class=\"svg-tick-label\">O</text><line x1=\"43.1\" y1=\"80.3\" x2=\"49.1\" y2=\"80.3\" class=\"svg-axis\"/><text x=\"39.1\" y=\"83.8\" text-anchor=\"end\" class=\"svg-tick-label\">1/2</text><line x1=\"46.1\" y1=\"80.3\" x2=\"151.7\" y2=\"80.3\" class=\"svg-dashed\"/><line x1=\"151.7\" y1=\"112.5\" x2=\"151.7\" y2=\"80.3\" class=\"svg-dashed\"/><path d=\"M 48.2 194.9 L 49.4 181.8 L 50.6 172.8 L 51.8 165.9 L 53.0 160.3 L 54.2 155.7 L 55.4 151.6 L 56.6 148.1 L 57.8 144.9 L 59.0 142.1 L 60.2 139.5 L 61.3 137.1 L 62.5 134.9 L 63.7 132.8 L 64.9 130.9 L 66.1 129.1 L 67.3 127.4 L 68.5 125.8 L 69.7 124.3 L 70.9 122.8 L 72.1 121.5 L 73.3 120.1 L 74.4 118.9 L 75.6 117.7 L 76.8 116.5 L 78.0 115.4 L 79.2 114.3 L 80.4 113.3 L 81.6 112.3 L 82.8 111.3 L 84.0 110.4 L 85.2 109.5 L 86.4 108.6 L 87.5 107.7 L 88.7 106.9 L 89.9 106.1 L 91.1 105.3 L 92.3 104.6 L 93.5 103.8 L 94.7 103.1 L 95.9 102.4 L 97.1 101.7 L 98.3 101.0 L 99.5 100.3 L 100.6 99.7 L 101.8 99.1 L 103.0 98.4 L 104.2 97.8 L 105.4 97.2 L 106.6 96.7 L 107.8 96.1 L 109.0 95.5 L 110.2 95.0 L 111.4 94.4 L 112.6 93.9 L 113.7 93.4 L 114.9 92.9 L 116.1 92.4 L 117.3 91.9 L 118.5 91.4 L 119.7 90.9 L 120.9 90.4 L 122.1 90.0 L 123.3 89.5 L 124.5 89.1 L 125.7 88.6 L 126.8 88.2 L 128.0 87.8 L 129.2 87.3 L 130.4 86.9 L 131.6 86.5 L 132.8 86.1 L 134.0 85.7 L 135.2 85.3 L 136.4 84.9 L 137.6 84.5 L 138.8 84.2 L 139.9 83.8 L 141.1 83.4 L 142.3 83.1 L 143.5 82.7 L 144.7 82.3 L 145.9 82.0 L 147.1 81.6 L 148.3 81.3 L 149.5 81.0 L 150.7 80.6 L 151.9 80.3 L 153.0 80.0 L 154.2 79.6 L 155.4 79.3 L 156.6 79.0 L 157.8 78.7 L 159.0 78.4 L 160.2 78.1 L 161.4 77.8 L 162.6 77.5 L 163.8 77.2 L 165.0 76.9 L 166.1 76.6 L 167.3 76.3 L 168.5 76.0 L 169.7 75.7 L 170.9 75.4 L 172.1 75.2 L 173.3 74.9 L 174.5 74.6 L 175.7 74.3 L 176.9 74.1 L 178.0 73.8 L 179.2 73.5 L 180.4 73.3 L 181.6 73.0 L 182.8 72.8 L 184.0 72.5 L 185.2 72.3 L 186.4 72.0 L 187.6 71.8 L 188.8 71.5 L 190.0 71.3 L 191.1 71.0 L 192.3 70.8 L 193.5 70.6 L 194.7 70.3 L 195.9 70.1 L 197.1 69.9 L 198.3 69.6 L 199.5 69.4 L 200.7 69.2 L 201.9 68.9 L 203.1 68.7 L 204.2 68.5 L 205.4 68.3 L 206.6 68.1 L 207.8 67.8 L 209.0 67.6 L 210.2 67.4 L 211.4 67.2 L 212.6 67.0 L 213.8 66.8 L 215.0 66.6\" class=\"svg-curve\" fill=\"none\"/><circle cx=\"151.7\" cy=\"80.3\" r=\"3.4\" class=\"svg-point\"/><text x=\"148.1\" y=\"66.2\" class=\"svg-label\">P</text><text x=\"200.9\" y=\"54.6\" class=\"svg-func-label\">f</text></svg>",
    "options": [
      "$\\dfrac{3}{2}$",
      "$2$",
      "$3$",
      "$\\dfrac{9}{2}$"
    ],
    "correctIndex": 2,
    "explanation": "$\\log_9(x) = \\dfrac{1}{2} \\Leftrightarrow x = 9^{1/2} = 3$."
  },
  {
    "id": 96,
    "topic": "Exponenciais e Logaritmos",
    "source": "Ficha 5 · Ex. 57 (TI 12.º 2010)",
    "question": "Qual é o valor de $\\log_5\\left(\\dfrac{5^{1000}}{25}\\right)$?",
    "options": [
      "$40$",
      "$500$",
      "$975$",
      "$998$"
    ],
    "correctIndex": 3,
    "explanation": "$\\log_5\\left(\\dfrac{5^{1000}}{5^2}\\right) = \\log_5(5^{998}) = 998$."
  },
  {
    "id": 97,
    "topic": "Exponenciais e Logaritmos",
    "source": "Ficha 5 · Ex. 60 (Exame 2009)",
    "question": "Na figura está representada parte do gráfico de $f(x) = e^x$. $P$ pertence ao semieixo positivo $Ox$ e $A$ pertence ao gráfico de $f$ com a mesma abcissa $x$ de $P$. Qual das expressões representa a área do triângulo $[OAP]$?",
    "svg": "<svg viewBox=\"0 0 240 180\" class=\"math-svg\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\"><polygon points=\"120.0,143.8 185.6,143.8 185.6,53.3\" fill=\"var(--svg-shade)\" stroke=\"none\"/><line x1=\"14\" y1=\"143.8\" x2=\"228\" y2=\"143.8\" class=\"svg-axis\"/><polygon points=\"230,143.8 224,140.8 224,146.8\" class=\"svg-axis-arrow\"/><text x=\"230\" y=\"155.8\" class=\"svg-axis-label\">x</text><line x1=\"120.0\" y1=\"168\" x2=\"120.0\" y2=\"10\" class=\"svg-axis\"/><polygon points=\"120.0,8 117.0,14 123.0,14\" class=\"svg-axis-arrow\"/><text x=\"127.0\" y=\"15\" class=\"svg-axis-label\">y</text><text x=\"110.0\" y=\"155.8\" class=\"svg-tick-label\">O</text><line x1=\"185.6\" y1=\"140.8\" x2=\"185.6\" y2=\"146.8\" class=\"svg-axis\"/><text x=\"185.6\" y=\"156.8\" text-anchor=\"middle\" class=\"svg-tick-label\">P</text><line x1=\"120.0\" y1=\"143.8\" x2=\"185.6\" y2=\"53.3\" class=\"svg-line-sec\"/><line x1=\"185.6\" y1=\"143.8\" x2=\"185.6\" y2=\"53.3\" class=\"svg-line-sec\"/><path d=\"M 28.9 135.3 L 30.2 135.1 L 31.5 135.0 L 32.8 134.8 L 34.0 134.6 L 35.3 134.5 L 36.6 134.3 L 37.9 134.1 L 39.1 133.9 L 40.4 133.7 L 41.7 133.5 L 43.0 133.3 L 44.2 133.1 L 45.5 132.9 L 46.8 132.7 L 48.1 132.5 L 49.3 132.2 L 50.6 132.0 L 51.9 131.8 L 53.2 131.6 L 54.4 131.3 L 55.7 131.1 L 57.0 130.8 L 58.3 130.6 L 59.5 130.3 L 60.8 130.1 L 62.1 129.8 L 63.4 129.5 L 64.6 129.2 L 65.9 129.0 L 67.2 128.7 L 68.5 128.4 L 69.7 128.1 L 71.0 127.8 L 72.3 127.5 L 73.6 127.1 L 74.8 126.8 L 76.1 126.5 L 77.4 126.1 L 78.7 125.8 L 79.9 125.5 L 81.2 125.1 L 82.5 124.7 L 83.8 124.4 L 85.0 124.0 L 86.3 123.6 L 87.6 123.2 L 88.9 122.8 L 90.1 122.4 L 91.4 122.0 L 92.7 121.6 L 94.0 121.1 L 95.2 120.7 L 96.5 120.2 L 97.8 119.8 L 99.1 119.3 L 100.3 118.8 L 101.6 118.3 L 102.9 117.8 L 104.2 117.3 L 105.4 116.8 L 106.7 116.3 L 108.0 115.8 L 109.3 115.2 L 110.5 114.7 L 111.8 114.1 L 113.1 113.5 L 114.4 112.9 L 115.6 112.3 L 116.9 111.7 L 118.2 111.1 L 119.5 110.5 L 120.7 109.8 L 122.0 109.1 L 123.3 108.5 L 124.6 107.8 L 125.8 107.1 L 127.1 106.4 L 128.4 105.6 L 129.7 104.9 L 130.9 104.1 L 132.2 103.4 L 133.5 102.6 L 134.8 101.8 L 136.0 101.0 L 137.3 100.1 L 138.6 99.3 L 139.9 98.4 L 141.1 97.5 L 142.4 96.6 L 143.7 95.7 L 145.0 94.8 L 146.2 93.8 L 147.5 92.9 L 148.8 91.9 L 150.1 90.9 L 151.3 89.8 L 152.6 88.8 L 153.9 87.7 L 155.2 86.6 L 156.4 85.5 L 157.7 84.4 L 159.0 83.2 L 160.3 82.1 L 161.5 80.9 L 162.8 79.6 L 164.1 78.4 L 165.4 77.1 L 166.6 75.8 L 167.9 74.5 L 169.2 73.1 L 170.5 71.8 L 171.7 70.4 L 173.0 68.9 L 174.3 67.5 L 175.6 66.0 L 176.8 64.5 L 178.1 62.9 L 179.4 61.4 L 180.7 59.8 L 181.9 58.1 L 183.2 56.5 L 184.5 54.8 L 185.8 53.0 L 187.0 51.3 L 188.3 49.5 L 189.6 47.6 L 190.9 45.8 L 192.1 43.9 L 193.4 41.9 L 194.7 40.0 L 196.0 37.9 L 197.2 35.9 L 198.5 33.8 L 199.8 31.6 L 201.1 29.5 L 202.3 27.2 L 203.6 25.0 L 204.9 22.7 L 206.2 20.3 L 207.4 17.9\" class=\"svg-curve\" fill=\"none\"/><circle cx=\"185.6\" cy=\"143.8\" r=\"3.4\" class=\"svg-point\"/><circle cx=\"185.6\" cy=\"53.3\" r=\"3.4\" class=\"svg-point\"/><text x=\"181.9\" y=\"44.9\" class=\"svg-label\">A</text><text x=\"196.5\" y=\"32.8\" class=\"svg-func-label\">f</text></svg>",
    "options": [
      "$x\\cdot e^x$",
      "$\\dfrac{x\\cdot e^x}{2}$",
      "$\\dfrac{x + e^x}{2}$",
      "$e^x$"
    ],
    "correctIndex": 1,
    "explanation": "A base $[OP]$ mede $x$ e a altura $[PA]$ mede $f(x) = e^x$. A área é $\\dfrac{x \\cdot e^x}{2}$."
  },
  {
    "id": 98,
    "topic": "Exponenciais e Logaritmos",
    "source": "Ficha 5 · Ex. 64 (Exame 2009)",
    "question": "Seja $x$ um número real positivo. Qual das expressões seguintes é igual a $e^{4\\ln x} - 10^{2\\log x}$?",
    "options": [
      "$\\ln x^4 - \\log x^2$",
      "$x^4 + x^2$",
      "$x^4 - x^2$",
      "$\\dfrac{\\ln x^4}{\\log x^2}$"
    ],
    "correctIndex": 2,
    "explanation": "$e^{4\\ln x} = e^{\\ln(x^4)} = x^4$ e $10^{2\\log x} = 10^{\\log(x^2)} = x^2$. Logo a diferença é $x^4 - x^2$."
  },
  {
    "id": 99,
    "topic": "Exponenciais e Logaritmos",
    "source": "Ficha 5 · Ex. 89 (TI 12.º 2006)",
    "question": "Na figura estão representados os gráficos de $f(x) = e^x$ e $g(x) = \\ln x$, com $A$ na interseção de $f$ com $Oy$, $B$ na interseção de $g$ com $Ox$, $BD \\parallel Oy$, $CE \\parallel Ox$ e $\\overline{AC} = \\overline{OA}$. Qual é a área do triângulo $[CDE]$?",
    "svg": "<svg viewBox=\"0 0 240 180\" class=\"math-svg\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\"><polygon points=\"53.7,74.1 73.5,55.2 200.0,74.1\" fill=\"var(--svg-shade)\" stroke=\"none\"/><line x1=\"14\" y1=\"127.0\" x2=\"228\" y2=\"127.0\" class=\"svg-axis\"/><polygon points=\"230,127.0 224,124.0 224,130.0\" class=\"svg-axis-arrow\"/><text x=\"230\" y=\"139.0\" class=\"svg-axis-label\">x</text><line x1=\"53.7\" y1=\"168\" x2=\"53.7\" y2=\"10\" class=\"svg-axis\"/><polygon points=\"53.7,8 50.7,14 56.7,14\" class=\"svg-axis-arrow\"/><text x=\"60.7\" y=\"15\" class=\"svg-axis-label\">y</text><text x=\"43.7\" y=\"139.0\" class=\"svg-tick-label\">O</text><line x1=\"73.5\" y1=\"127.0\" x2=\"73.5\" y2=\"55.2\" class=\"svg-dashed\"/><line x1=\"53.7\" y1=\"74.1\" x2=\"200.0\" y2=\"74.1\" class=\"svg-line-sec\"/><line x1=\"73.5\" y1=\"55.2\" x2=\"200.0\" y2=\"74.1\" class=\"svg-line-sec\"/><line x1=\"53.7\" y1=\"74.1\" x2=\"73.5\" y2=\"55.2\" class=\"svg-line-sec\"/><path d=\"M 18.0 122.6 L 18.5 122.5 L 18.9 122.4 L 19.4 122.3 L 19.8 122.2 L 20.3 122.1 L 20.7 122.0 L 21.2 121.9 L 21.6 121.8 L 22.1 121.6 L 22.5 121.5 L 23.0 121.4 L 23.4 121.3 L 23.9 121.1 L 24.3 121.0 L 24.8 120.8 L 25.2 120.7 L 25.7 120.6 L 26.1 120.4 L 26.6 120.3 L 27.1 120.1 L 27.5 119.9 L 28.0 119.8 L 28.4 119.6 L 28.9 119.4 L 29.3 119.3 L 29.8 119.1 L 30.2 118.9 L 30.7 118.7 L 31.1 118.5 L 31.6 118.3 L 32.0 118.1 L 32.5 117.9 L 32.9 117.7 L 33.4 117.5 L 33.8 117.3 L 34.3 117.1 L 34.8 116.8 L 35.2 116.6 L 35.7 116.3 L 36.1 116.1 L 36.6 115.8 L 37.0 115.6 L 37.5 115.3 L 37.9 115.1 L 38.4 114.8 L 38.8 114.5 L 39.3 114.2 L 39.7 113.9 L 40.2 113.6 L 40.6 113.3 L 41.1 113.0 L 41.5 112.7 L 42.0 112.3 L 42.4 112.0 L 42.9 111.6 L 43.4 111.3 L 43.8 110.9 L 44.3 110.6 L 44.7 110.2 L 45.2 109.8 L 45.6 109.4 L 46.1 109.0 L 46.5 108.6 L 47.0 108.1 L 47.4 107.7 L 47.9 107.3 L 48.3 106.8 L 48.8 106.3 L 49.2 105.9 L 49.7 105.4 L 50.1 104.9 L 50.6 104.3 L 51.0 103.8 L 51.5 103.3 L 52.0 102.7 L 52.4 102.2 L 52.9 101.6 L 53.3 101.0 L 53.8 100.4 L 54.2 99.8 L 54.7 99.2 L 55.1 98.5 L 55.6 97.9 L 56.0 97.2 L 56.5 96.5 L 56.9 95.8 L 57.4 95.1 L 57.8 94.3 L 58.3 93.6 L 58.7 92.8 L 59.2 92.0 L 59.6 91.2 L 60.1 90.4 L 60.6 89.5 L 61.0 88.7 L 61.5 87.8 L 61.9 86.9 L 62.4 86.0 L 62.8 85.0 L 63.3 84.0 L 63.7 83.1 L 64.2 82.0 L 64.6 81.0 L 65.1 79.9 L 65.5 78.8 L 66.0 77.7 L 66.4 76.6 L 66.9 75.4 L 67.3 74.2 L 67.8 73.0 L 68.3 71.8 L 68.7 70.5 L 69.2 69.2 L 69.6 67.8 L 70.1 66.5 L 70.5 65.1 L 71.0 63.6 L 71.4 62.2 L 71.9 60.7 L 72.3 59.1 L 72.8 57.6 L 73.2 56.0 L 73.7 54.3 L 74.1 52.7 L 74.6 50.9 L 75.0 49.2 L 75.5 47.4 L 75.9 45.5 L 76.4 43.7 L 76.9 41.7 L 77.3 39.8 L 77.8 37.7 L 78.2 35.7 L 78.7 33.6 L 79.1 31.4 L 79.6 29.2 L 80.0 26.9 L 80.5 24.6 L 80.9 22.2 L 81.4 19.8\" class=\"svg-curve\" fill=\"none\"/><path d=\"M 56.4 179.6 L 57.5 170.5 L 58.6 163.7 L 59.7 158.3 L 60.8 153.8 L 62.0 150.0 L 63.1 146.6 L 64.2 143.7 L 65.3 141.0 L 66.4 138.6 L 67.6 136.3 L 68.7 134.3 L 69.8 132.4 L 70.9 130.6 L 72.0 129.0 L 73.2 127.4 L 74.3 125.9 L 75.4 124.5 L 76.5 123.2 L 77.6 121.9 L 78.8 120.7 L 79.9 119.6 L 81.0 118.5 L 82.1 117.4 L 83.2 116.4 L 84.4 115.4 L 85.5 114.5 L 86.6 113.5 L 87.7 112.7 L 88.8 111.8 L 90.0 111.0 L 91.1 110.2 L 92.2 109.4 L 93.3 108.6 L 94.5 107.9 L 95.6 107.2 L 96.7 106.5 L 97.8 105.8 L 98.9 105.1 L 100.1 104.5 L 101.2 103.9 L 102.3 103.3 L 103.4 102.7 L 104.5 102.1 L 105.7 101.5 L 106.8 100.9 L 107.9 100.4 L 109.0 99.8 L 110.1 99.3 L 111.3 98.8 L 112.4 98.3 L 113.5 97.8 L 114.6 97.3 L 115.7 96.8 L 116.9 96.3 L 118.0 95.9 L 119.1 95.4 L 120.2 95.0 L 121.3 94.5 L 122.5 94.1 L 123.6 93.7 L 124.7 93.2 L 125.8 92.8 L 126.9 92.4 L 128.1 92.0 L 129.2 91.6 L 130.3 91.2 L 131.4 90.8 L 132.5 90.5 L 133.7 90.1 L 134.8 89.7 L 135.9 89.4 L 137.0 89.0 L 138.1 88.7 L 139.3 88.3 L 140.4 88.0 L 141.5 87.6 L 142.6 87.3 L 143.8 87.0 L 144.9 86.6 L 146.0 86.3 L 147.1 86.0 L 148.2 85.7 L 149.4 85.4 L 150.5 85.1 L 151.6 84.8 L 152.7 84.5 L 153.8 84.2 L 155.0 83.9 L 156.1 83.6 L 157.2 83.3 L 158.3 83.0 L 159.4 82.7 L 160.6 82.4 L 161.7 82.2 L 162.8 81.9 L 163.9 81.6 L 165.0 81.4 L 166.2 81.1 L 167.3 80.8 L 168.4 80.6 L 169.5 80.3 L 170.6 80.1 L 171.8 79.8 L 172.9 79.6 L 174.0 79.3 L 175.1 79.1 L 176.2 78.8 L 177.4 78.6 L 178.5 78.3 L 179.6 78.1 L 180.7 77.9 L 181.8 77.6 L 183.0 77.4 L 184.1 77.2 L 185.2 77.0 L 186.3 76.7 L 187.4 76.5 L 188.6 76.3 L 189.7 76.1 L 190.8 75.9 L 191.9 75.6 L 193.0 75.4 L 194.2 75.2 L 195.3 75.0 L 196.4 74.8 L 197.5 74.6 L 198.7 74.4 L 199.8 74.2 L 200.9 74.0 L 202.0 73.8 L 203.1 73.6 L 204.3 73.4 L 205.4 73.2 L 206.5 73.0 L 207.6 72.8 L 208.7 72.6 L 209.9 72.4 L 211.0 72.2 L 212.1 72.0\" class=\"svg-curve\" fill=\"none\"/><circle cx=\"53.7\" cy=\"100.6\" r=\"3.4\" class=\"svg-point\"/><circle cx=\"73.5\" cy=\"127.0\" r=\"3.4\" class=\"svg-point\"/><circle cx=\"53.7\" cy=\"74.1\" r=\"3.4\" class=\"svg-point\"/><circle cx=\"73.5\" cy=\"55.2\" r=\"3.4\" class=\"svg-point\"/><circle cx=\"200.0\" cy=\"74.1\" r=\"3.4\" class=\"svg-point\"/><text x=\"43.7\" y=\"103.2\" class=\"svg-label\">A</text><text x=\"71.5\" y=\"140.2\" class=\"svg-label\">B</text><text x=\"43.7\" y=\"71.5\" class=\"svg-label\">C</text><text x=\"70.5\" y=\"45.9\" class=\"svg-label\">D</text><text x=\"198.0\" y=\"66.7\" class=\"svg-label\">E</text><text x=\"77.4\" y=\"31.9\" class=\"svg-func-label\">f</text><text x=\"196.3\" y=\"84.7\" class=\"svg-func-label\">g</text></svg>",
    "options": [
      "$\\dfrac{(e-1)\\ln 2}{2}$",
      "$\\dfrac{(e^2-1)\\ln 2}{2}$",
      "$\\dfrac{e(e-2)}{2}$",
      "$\\dfrac{e^2(e-2)}{2}$"
    ],
    "correctIndex": 3,
    "explanation": "$A(0,1)$ e $B(1,0)$. Como $\\overline{AC} = \\overline{OA} = 1$, temos $C(0,2)$? Espera: $\\overline{AC}=\\overline{OA}=1 \\Rightarrow y_C = 2$! Com $y_C=2$, $E$ tem $y_E=2 \\Rightarrow \\ln x_E = 2 \\Rightarrow x_E = e^2$. E $D$ tem $x_D = x_B = 1 \\Rightarrow y_D = e^1 = e$. A base $CE$ mede $e^2$ e a altura relativa ao lado $[CE]$ mede $y_D - y_C = e - 2$. Logo a área é $\\dfrac{e^2(e - 2)}{2}$."
  },
  {
    "id": 100,
    "topic": "Exponenciais e Logaritmos",
    "source": "Ficha 5 · Ex. 99 (Exame 2003)",
    "question": "Para certos valores de $a$ e $b$, o gráfico de $f(x) = a + be^x$ tem assíntota horizontal $y = -1$ e interseta o eixo $Oy$ no ponto de ordenada $1$. Quais são os valores de $a$ e $b$?",
    "svg": "<svg viewBox=\"0 0 240 180\" class=\"math-svg\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\"><line x1=\"14\" y1=\"116.4\" x2=\"228\" y2=\"116.4\" class=\"svg-axis\"/><polygon points=\"230,116.4 224,113.4 224,119.4\" class=\"svg-axis-arrow\"/><text x=\"230\" y=\"128.4\" class=\"svg-axis-label\">x</text><line x1=\"124.6\" y1=\"168\" x2=\"124.6\" y2=\"10\" class=\"svg-axis\"/><polygon points=\"124.6,8 121.6,14 127.6,14\" class=\"svg-axis-arrow\"/><text x=\"131.6\" y=\"15\" class=\"svg-axis-label\">y</text><text x=\"114.6\" y=\"128.4\" class=\"svg-tick-label\">O</text><line x1=\"121.6\" y1=\"142.9\" x2=\"127.6\" y2=\"142.9\" class=\"svg-axis\"/><text x=\"117.6\" y=\"146.4\" text-anchor=\"end\" class=\"svg-tick-label\">-1</text><line x1=\"121.6\" y1=\"90.0\" x2=\"127.6\" y2=\"90.0\" class=\"svg-axis\"/><text x=\"117.6\" y=\"93.5\" text-anchor=\"end\" class=\"svg-tick-label\">1</text><line x1=\"18.0\" y1=\"142.9\" x2=\"222.0\" y2=\"142.9\" class=\"svg-dashed\"/><path d=\"M 27.1 137.2 L 28.1 137.1 L 29.1 137.0 L 30.1 136.8 L 31.0 136.7 L 32.0 136.6 L 33.0 136.4 L 34.0 136.3 L 35.0 136.1 L 35.9 136.0 L 36.9 135.8 L 37.9 135.6 L 38.9 135.5 L 39.9 135.3 L 40.8 135.1 L 41.8 135.0 L 42.8 134.8 L 43.8 134.6 L 44.8 134.4 L 45.7 134.2 L 46.7 134.0 L 47.7 133.8 L 48.7 133.6 L 49.6 133.4 L 50.6 133.2 L 51.6 133.0 L 52.6 132.8 L 53.6 132.5 L 54.5 132.3 L 55.5 132.1 L 56.5 131.8 L 57.5 131.6 L 58.5 131.3 L 59.4 131.0 L 60.4 130.8 L 61.4 130.5 L 62.4 130.2 L 63.3 129.9 L 64.3 129.6 L 65.3 129.3 L 66.3 129.0 L 67.3 128.7 L 68.2 128.4 L 69.2 128.1 L 70.2 127.7 L 71.2 127.4 L 72.2 127.0 L 73.1 126.7 L 74.1 126.3 L 75.1 125.9 L 76.1 125.5 L 77.0 125.1 L 78.0 124.7 L 79.0 124.3 L 80.0 123.9 L 81.0 123.5 L 81.9 123.0 L 82.9 122.6 L 83.9 122.1 L 84.9 121.6 L 85.9 121.2 L 86.8 120.7 L 87.8 120.2 L 88.8 119.6 L 89.8 119.1 L 90.7 118.6 L 91.7 118.0 L 92.7 117.4 L 93.7 116.9 L 94.7 116.3 L 95.6 115.7 L 96.6 115.1 L 97.6 114.4 L 98.6 113.8 L 99.6 113.1 L 100.5 112.4 L 101.5 111.7 L 102.5 111.0 L 103.5 110.3 L 104.4 109.6 L 105.4 108.8 L 106.4 108.0 L 107.4 107.2 L 108.4 106.4 L 109.3 105.6 L 110.3 104.8 L 111.3 103.9 L 112.3 103.0 L 113.3 102.1 L 114.2 101.2 L 115.2 100.2 L 116.2 99.3 L 117.2 98.3 L 118.2 97.2 L 119.1 96.2 L 120.1 95.1 L 121.1 94.1 L 122.1 93.0 L 123.0 91.8 L 124.0 90.7 L 125.0 89.5 L 126.0 88.3 L 127.0 87.0 L 127.9 85.7 L 128.9 84.4 L 129.9 83.1 L 130.9 81.8 L 131.9 80.4 L 132.8 78.9 L 133.8 77.5 L 134.8 76.0 L 135.8 74.5 L 136.7 72.9 L 137.7 71.3 L 138.7 69.7 L 139.7 68.0 L 140.7 66.3 L 141.6 64.6 L 142.6 62.8 L 143.6 61.0 L 144.6 59.1 L 145.6 57.2 L 146.5 55.3 L 147.5 53.3 L 148.5 51.2 L 149.5 49.2 L 150.4 47.0 L 151.4 44.8 L 152.4 42.6 L 153.4 40.3 L 154.4 38.0 L 155.3 35.6 L 156.3 33.2 L 157.3 30.7 L 158.3 28.1 L 159.3 25.5 L 160.2 22.8 L 161.2 20.1 L 162.2 17.3 L 163.2 14.5 L 164.1 11.5\" class=\"svg-curve\" fill=\"none\"/><circle cx=\"124.6\" cy=\"90.0\" r=\"3.4\" class=\"svg-point\"/><text x=\"158.1\" y=\"31.9\" class=\"svg-func-label\">f</text></svg>",
    "options": [
      "$a = -1$ e $b = 2$",
      "$a = -1$ e $b = 1$",
      "$a = 1$ e $b = -1$",
      "$a = 1$ e $b = -2$"
    ],
    "correctIndex": 0,
    "explanation": "Como $\\lim_{x\\to -\\infty} (a + be^x) = a$, a assíntota $y=-1$ dá $a = -1$. Como $f(0) = 1$, temos $-1 + b\\cdot e^0 = 1 \\Leftrightarrow b = 2$."
  }
];
