// Texto único usado pelas quatro traduções, exemplos e folhas de papel.
export const newRules={
 '31':[
  'Place exactly the number of crowns shown in the centre. Each numbered seat counts steps to the first other crown: clockwise if it has a crown, counterclockwise if it does not. Do not count the starting seat; × marks a seat without a crown.',
  'Coloque exatamente o total de coroas indicado no centro. Cada assento numerado conta os passos até a primeira outra coroa: no sentido horário se tiver coroa, anti-horário se não tiver. Não conte o próprio assento; o × marca um assento sem coroa.',
  'Coloca exactamente el total de coronas indicado en el centro. Cada asiento numerado cuenta los pasos hasta la primera otra corona: en sentido horario si tiene corona, antihorario si no. No cuentes el asiento de partida; × marca un asiento sin corona.',
  'Placez exactement le nombre de couronnes indiqué au centre. Chaque siège numéroté compte les pas jusqu’à la première autre couronne : dans le sens horaire s’il est couronné, dans le sens inverse sinon. Ne comptez pas le siège de départ ; × marque un siège sans couronne.'
 ],
 '32':[
  'Guide the symbols from the top and left to the matching exits (bottom and right). With different symbols, a cross sends each straight on and curves swap their paths. With equal symbols, a diamond is required: both change from circle to triangle, triangle to square, or square to circle. An empty tile is unfinished.',
  'Conduza os símbolos do topo e da esquerda às saídas correspondentes (embaixo e à direita). Com símbolos diferentes, a cruz segue reto e as curvas trocam os caminhos. Com símbolos iguais, o losango é obrigatório: os dois mudam de círculo para triângulo, triângulo para quadrado ou quadrado para círculo. Uma casa vazia ainda não foi resolvida.',
  'Guía los símbolos de arriba y de la izquierda a las salidas correspondientes (abajo y a la derecha). Con símbolos diferentes, la cruz sigue recto y las curvas intercambian caminos. Con símbolos iguales, el rombo es obligatorio: ambos cambian de círculo a triángulo, de triángulo a cuadrado o de cuadrado a círculo. Una casilla vacía aún no está resuelta.',
  'Guidez les symboles du haut et de gauche vers les sorties correspondantes (en bas et à droite). Avec des symboles différents, la croix les laisse aller tout droit et les courbes échangent leurs chemins. Avec des symboles identiques, le losange est obligatoire : tous deux passent du cercle au triangle, du triangle au carré ou du carré au cercle. Une case vide reste à résoudre.'
 ]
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
// Reutiliza a explicação completa nas regras rápidas, sem duplicar o texto.
for(const id of ['31','32'])newCaptions[id].forEach((caption,i)=>{caption[0]=newRules[id][i];});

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
