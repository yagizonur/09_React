/*
 AltBilgi - sayfanın alt kısmı. Baslik.jsx ile aynı yapıda bir Lego parçası.

 return'DEN SONRA PARANTEZ NE ZAMAN GEREKİR?

 GERÇEK HAYATTAN
   Kargocuya "Teslim et:" deyip susarsan, eli boş gider. Paketi aynı anda uzatman gerekir.

 KODDA
   "return" satırda tek başına kalırsa JavaScript komutun bittiğini sanır ve eli boş döner:
     return                        ✗ alttaki JSX yok sayılır
       <footer>...</footer>;

     return <footer>...</footer>;  ✓ aynı satırda

     return (                      ✓ "(" işareti "devamı var" demektir
       <footer>...</footer>
     );
*/
function AltBilgi(){
    return <footer className="sonraki">Sonraki proje: 03_props</footer>
}

export default AltBilgi;