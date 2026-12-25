// Texto único usado pelas quatro traduções, exemplos e folhas de papel.
export const newRules={
 '31':['Place the stated number of crowns. From a crowned seat count clockwise to the next crown; from an empty seat count counterclockwise. Each clue is that distance in steps.','Coloque o total indicado de coroas. De um assento coroado, conte no sentido horário até a próxima coroa; de um vazio, conte no sentido anti-horário. Cada pista indica essa distância em passos.','Coloca el número indicado de coronas. Desde un asiento coronado, cuenta en sentido horario hasta la siguiente corona; desde uno vacío, en sentido antihorario. Cada pista indica esa distancia en pasos.','Placez le nombre indiqué de couronnes. Depuis un siège couronné, comptez dans le sens horaire jusqu’à la couronne suivante ; depuis un siège vide, dans le sens inverse. Chaque indice indique cette distance en pas.'],
 '32':['Route every symbol from top and left to the indicated exit. Different symbols may continue straight or swap; equal symbols must both advance one step in the cycle circle → triangle → square → circle.','Conduza os símbolos do topo e da esquerda às saídas indicadas. Símbolos diferentes seguem retos ou trocam de caminho; iguais devem avançar juntos no ciclo círculo → triângulo → quadrado → círculo.','Lleva los símbolos de arriba y de la izquierda a las salidas indicadas. Los diferentes siguen rectos o intercambian caminos; los iguales avanzan juntos en el ciclo círculo → triángulo → cuadrado → círculo.','Menez les symboles du haut et de gauche aux sorties indiquées. Les symboles différents continuent tout droit ou échangent leurs chemins ; les identiques avancent ensemble dans le cycle cercle → triangle → carré → cercle.']
};
export const newGameCopy={
 'rule-31':newRules['31'],'rule-32':newRules['32'],
 'guide-31':['Tap to crown, cross out or clear.','Toque para coroar, riscar ou apagar.','Toca para coronar, tachar o borrar.','Touchez pour couronner, barrer ou effacer.'],
 'guide-32':['Tap to cycle straight, bends, diamond or empty.','Toque para alternar cruz, curvas, losango ou vazio.','Toca para alternar cruz, curvas, rombo o vacío.','Touchez pour alterner croix, courbes, losange ou vide.'],
 'crown-piece':['crown','coroa','corona','couronne'],
 'silk-straight':['straight crossing','cruz','cruce recto','croix'],
 'silk-bend':['curves','curvas','curvas','courbes'],
 'silk-diamond':['diamond','losango','rombo','losange'],
 'silk-input':['input','entrada','entrada','entrée'],
 'silk-output':['output','saída','salida','sortie'],
 'circle':['circle','círculo','círculo','cercle'],
 'bh-why-31':['The crown count and directional distances must all agree.','O total de coroas e as distâncias direcionais precisam coincidir.','El total de coronas y las distancias direccionales deben coincidir.','Le nombre de couronnes et les distances orientées doivent correspondre.'],
 'bh-why-32':['The paths and the symbol cycle must match the border clues.','Os caminhos e o ciclo de símbolos precisam respeitar as pistas da borda.','Los caminos y el ciclo de símbolos deben respetar las pistas del borde.','Les chemins et le cycle des symboles doivent respecter les indices du bord.']
};
export const newCaptions={
 '31':[
 ['Match the crown total and every directional distance.','Distances agree','Wrong crown position','Crowned: clockwise. Empty: counterclockwise.'],
 ['Respeite o total de coroas e as distâncias.','Distâncias certas','Coroa deslocada','Coroado: horário. Vazio: anti-horário.'],
 ['Respeta el total de coronas y las distancias.','Distancias correctas','Corona desplazada','Coronado: horario. Vacío: antihorario.'],
 ['Respectez le total des couronnes et les distances.','Distances correctes','Couronne déplacée','Couronné : horaire. Vide : inverse.']],
 '32':[
 ['Match the symbols at every exit.','All exits match','Wrong exit','Equal symbols advance together; different symbols continue or swap.'],
 ['Faça coincidir os símbolos nas saídas.','Saídas certas','Saída incorreta','Iguais avançam juntos; diferentes seguem ou trocam.'],
 ['Haz coincidir los símbolos en las salidas.','Salidas correctas','Salida incorrecta','Iguales avanzan juntos; distintos siguen o intercambian.'],
 ['Faites correspondre les symboles aux sorties.','Sorties correctes','Sortie incorrecte','Identiques : avancent ensemble ; différents : continuent ou échangent.']]
};

const reasons={
 'silk-equal-input':['The incoming symbols are equal.','Os símbolos que chegam são iguais.','Los símbolos que llegan son iguales.','Les symboles entrants sont identiques.'],
 'silk-equal-output':['The equal outgoing symbols require a diamond.','A saída de símbolos iguais exige um losango.','Los símbolos iguales de salida exigen un rombo.','Les symboles sortants identiques exigent un losange.'],
 'silk-wire-constraint':['Only this route matches the neighbouring symbols.','Só este caminho respeita os símbolos vizinhos.','Solo este camino respeta los símbolos vecinos.','Seul ce chemin respecte les symboles voisins.'],
 'silk-global-constraint':['The other routes cannot reach the indicated exits.','Os outros caminhos não chegam às saídas indicadas.','Los otros caminos no llegan a las salidas indicadas.','Les autres chemins ne mènent pas aux sorties indiquées.'],
 'crown-count':['The required crown count forces this seat.','O total indicado de coroas determina este assento.','El total indicado de coronas determina este asiento.','Le nombre indiqué de couronnes détermine ce siège.'],
 'crown-clue':['The directional distance forces this seat.','A distância da pista determina este assento.','La distancia de la pista determina este asiento.','La distance de l’indice détermine ce siège.'],
 'crown-contradiction':['The other choice contradicts a distance or the crown total.','A outra escolha contradiz uma distância ou o total de coroas.','La otra elección contradice una distancia o el total de coronas.','L’autre choix contredit une distance ou le total des couronnes.']
};
for(const [key,value] of Object.entries(reasons))newGameCopy['bh-why-'+key]=value;
