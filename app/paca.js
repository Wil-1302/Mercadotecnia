// Lo que dice Paca, con su propia voz. El contenido del curso NO va aquí: sigue en slides.js y c1.js a c4.js.
// Cada texto es [frase, gesto]. d = explicación por número de diapositiva; si falta una, se usa el tip original.
// Gestos: saludar, senalar, pensar, reir, guino, cabeza, sorpresa, celebrar, animar
window.PACA={
frases:{
 acierto:[['¡Bacán, la hiciste linda!','celebrar'],['¡Eso! Ni la dudaste.','guino'],['¡Asu mare, qué nivel!','sorpresa'],['Correcto. Esa ya no se te escapa.','celebrar'],['¡Golazo! Y al ángulo.','celebrar'],['Chévere, vas con todo.','reir'],['¡Así es, pe! Se nota que estudiaste.','guino'],['¡Buena, causa! Una menos para el examen.','celebrar'],['Exacto. Más claro que caldo de dieta.','reir'],['¡Bien ahí! Te ganaste tu yapa.','guino']],
 error:[['Uy, qué piña. Tranqui, mejor aquí que en el examen.','animar'],['Casi, casi. Mira el porqué y la próxima sale.','animar'],['Esa se te escapó. Léela otra vez con calma.','pensar'],['No pasa nada, para eso practicamos.','animar'],['Se te fue la combi, pero ahí viene otra.','reir'],['Ay, por poquito. Fíjate en la explicación.','cabeza'],['Tranqui, equivocarse aquí sale gratis.','guino'],['Nada de palta: esta la repasamos y listo.','animar'],['Esa no era, causa. Pero ya sabes cuál sí.','animar'],['Respira. Una mala no te malogra la nota.','animar']],
 pausa:[['Pausa activa. A ver si me estabas escuchando.','pensar'],['Alto ahí, que toca preguntita.','senalar'],['Estira los brazos y responde esta.','saludar'],['Sin copiar al de al lado, ¿ya? Va la pregunta.','guino'],['Antes de seguir, una al toque.','senalar'],['Te toca, causa. Piénsala bien.','pensar']],
 inicioExamen:[['Respira hondo y lee cada pregunta completa. ¡Tú puedes!','animar'],['Primero las que sabes al toque; las difíciles, después.','senalar'],['Tranqui, que esto ya lo practicamos juntos.','guino'],['Lapicero imaginario en mano. ¡Vamos con todo!','celebrar']],
 finalExcelente:[['¡Asu mare, qué notaza! Esta merece pollito a la brasa.','celebrar'],['¡La rompiste, causa! Guarda esa nota para presumir.','celebrar'],['¡Qué bárbaro! Hoy la profe Paca aprendió de ti.','sorpresa']],
 finalBien:[['¡Bacán, aprobaste con buena nota! Repasa las falladas y la dejas redonda.','celebrar'],['¡Muy bien! Te falta un empujoncito para la nota de lujo.','guino'],['¡Chévere! Chamba bien hecha. Revisa lo que se te escapó.','reir']],
 finalJusto:[['Vas bien encaminado, pero falta. Repasa las falladas y sube.','reir'],['Vas en camino. Una vuelta más a las falladas y esto mejora.','animar'],['Ya tienes la base, pe. Ahora toca afinar los detalles.','animar']],
 finalRepasar:[['Tranqui, hoy fue ensayo. Practica las falladas y me das la revancha.','animar'],['Qué piña, pero mejor hoy que el día del examen. Volvemos a la clase y sale.','animar'],['No te me desanimes. Empieza por las falladas, de a poquitos.','animar']],
 juego:[['¡Completaste el juego! Y sin hacer cola.','celebrar'],['¡Bacán! Jugando también se aprende.','reir'],['¡Todo en su sitio, como puesto de mercado un domingo temprano!','celebrar']],
 tarjetas:[['¡Todas dominadas! Tu memoria está como nueva.','celebrar'],['¡Chévere! Ya puedes explicárselo a tu grupo.','guino']]
},
1:{
 inicio:['¡Habla, causa! Soy Paca, tu pata de mercadotecnia. Acomódate, que hoy armamos la base de todo el curso. Primero te cuento lo esencial.','saludar'],
 cierre:['¡Bacán, llegaste al final de la sesión 1! Quédate con esto: primero entiendes al cliente y recién después vendes. Ahora juega un rato en el laboratorio y luego dale al examen. Tu yo del futuro te va a invitar un menú.','celebrar'],
 d:{
 2:['O sea: primero averiguas qué necesita la gente, con eso decides qué ofrecer, y al final el cliente queda contento y la empresa cumple sus metas. Si te saltas la primera parte, es como cocinar para un cumpleaños sin preguntar cuántos vienen: o falta torta o sobra arroz, pe.','reir'],
 3:['Piensa en una pichanga. Marketing es el equipo completo, ventas es el delantero que mete el gol y publicidad es la barra que hace bulla. La barra ayuda un montón, pero sola no gana el partido.','guino'],
 4:['Apréndete bien estos cinco, que son los que más se preguntan. Ojo con la demanda: no basta con querer, también hay que poder pagar y estar dispuesto a comprar.','senalar'],
 5:['Ahora en versión pollería. Tienes hambre: necesidad. Se te antoja un pollito a la brasa: deseo. Tienes tus luquitas y lo pides al toque: demanda. Si estás misio, causa, se quedó en deseo nomás. Y fíjate: el hambre ya estaba ahí, el marketing no la inventó.','reir'],
 6:['Imagina la balanza del mercado: en un platillo va lo que ganas y en el otro, todo lo que te cuesta. Y no es solo plata. Un menú puede ser barato, pero si haces cuarenta minutos de cola con la barriga sonando, esa cola también la pagas.','pensar'],
 7:['Acuérdate de tres que ganan: el cliente, la empresa y la sociedad. Suelen pedirte un beneficio de cada uno. Por ejemplo: el cliente encuentra más rápido lo que busca, la empresa logra que vuelva y la sociedad gana con un consumo más sostenible. ¡Chévere, alcanza para los tres!','senalar'],
 8:['Si alguna vez hiciste la cola del comedor con clase en cinco minutos, ya entendiste este caso. Mira el orden: problema, hallazgo, acción y valor. El pedido anticipado no fue una ocurrencia: salió de saber qué valoran los estudiantes.','cabeza'],
 9:['Esta tienda miró su almacén y no a su cliente: eso es orientación a ventas. Con 40% de descuento quizá se lleven el polo hoy, pero si no era lo que buscaban, no vuelven ni con yapa. Primero entiende, después ofrece.','pensar'],
 10:['Tranqui, que una no borra a la otra: pueden convivir. Lo que cambia es a quién se mira al decidir: a la fábrica, al producto, a la venta, al cliente, o al cliente junto con la sociedad.','senalar'],
 11:['Esta mira la fábrica: producir más, gastar menos y que haya en todas partes. Es como cocinar doscientos menús iguales para que salgan baratos. ¿El riesgo? Que sean doscientos platos de algo que ya nadie quiere. Palabras pista: eficiencia, reducir costos y disponibilidad.','reir'],
 12:['Esta se enamora de su producto. Es ponerle luces, pantalla y parlantes a la combi, cuando el pasajero solo quería llegar a tiempo. ¡Asu mare! Mejorar el producto y olvidar el problema del cliente se llama miopía de marketing. Palabras pista: calidad técnica, más funciones y características.','cabeza'],
 13:['Aquí el almacén está lleno y toca convencer. Es el vendedor que te dice «lleva nomás, te queda perfecto», y el polo te llega a las rodillas. Vende hoy, pero descuida la relación contigo. Palabras pista: liquidar, comisión extra y exceso de inventario.','reir'],
 14:['Acá se voltea la tortilla: primero el cliente y después la oferta. Es la bodega que apunta qué le piden los vecinos y recién sale a comprar mercadería. Bien bacán, pe. Palabras pista: investiga, entrevista y mercado meta.','guino'],
 15:['Es lo anterior más una pregunta: ¿esto también le hace bien a la sociedad a largo plazo? O sea, ganan tres: cliente, empresa y sociedad. Regalar chompas un solo día, con el frío de Cerro de Pasco, es un lindo gesto, pero una campaña suelta no basta. El cuidado tiene que estar en cómo decide la empresa siempre. Palabras pista: bienestar, sostenibilidad y largo plazo.','pensar'],
 16:['Si en tu cabeza solo entra una tabla más, que sea esta, causa. Tápala con la mano, di el foco de cada orientación y recién destapa. Mejor ahora que a las once de la noche antes del examen.','guino'],
 17:['El truco es ver en qué se fija la empresa. ¿En bajar costos? Producción. ¿En sumar funciones? Producto. ¿En vaciar el almacén? Ventas. ¿En preguntarle al cliente? Marketing. ¿Y además cuida a la sociedad? Marketing social. Con eso los sacas al toque.','senalar'],
 18:['Ana tiene sus 35 soles y sí quiere gastarlos en sushi: por eso hay demanda. Si estuviera misia, se quedaría mirando las fotos de la carta y suspirando. O sea, puro deseo.','reir'],
 19:['Es como un control remoto con ochenta botones cuando tú solo quieres subir el volumen. Más funciones no dan más valor si te complican la vida. Otra vez la miopía de marketing: mirar tanto el producto que te olvidas de quien lo usa.','cabeza'],
 20:['Que algo sea nuevo no significa que la gente lo necesite. Cuando falla, busca tres sospechosos: una necesidad débil o que no conecta con la gente, un costo alto o poca utilidad, y una tecnología cruda o mal ejecutada, como pollo sacado antes de tiempo.','pensar'],
 21:['Subir la foto del postre y sentarse a esperar es como pescar sin carnada, pe. Mejor así: postres en vasito, para estudiantes, entre clase y clase, a precio de recreo, con pedido por mensaje y pago por Yape, y una promesa clara: tu antojo dulce sin salir de la facultad. ¿Viste? Ahora todo parte del cliente.','guino'],
 22:['Esta chamba es en equipo, y en equipo trabajan todos, no solo quien trajo la laptop. Empiecen por el problema, sigan con lo que necesita el estudiante y recién ahí propongan. Inténtalo primero y después miras la respuesta modelo.','reir'],
 23:['Te toca. En cada caso busca el centro de la decisión: ¿el cliente, el inventario, la sociedad, los costos o las funciones? Y quince palabras son quince: escribe como si te quedara uno por ciento de batería.','animar'],
 24:['Elige algo de tu día a día: tu corte de pelo, tu menú, tu combi. No te quedes solo con el precio: el tiempo, el esfuerzo y el riesgo también cuestan. Y para la mejora, piensa en algo que le facilite la vida al cliente sin tener que rebajar.','senalar'],
 25:['Van cinco al hilo. Tranqui, léelas completas y no te apures.','pensar'],
 26:['De cuatro a seis páginas no salen la noche anterior a punta de café, yo te aviso nomás. Elige hoy la empresa, busca pruebas de cómo cambió su orientación y junta mínimo cuatro fuentes, al menos dos de ellas académicas y recientes. Anótalas al toque: si dejas el APA para el final, te vas a agarrar la cabeza como yo.','cabeza']
 },
 // lo que dice recién después de responder el verdadero o falso
 despues:{25:['Un consejo para el examen: ojo con palabras como «siempre», «solo» y «lo mismo», que a veces traen trampa.','guino']}}
,
// sesión 2
2:{
 inicio:['¡Buenas, buenas! Hoy seguimos al cliente desde que algo le falta hasta que sale contento, o sale renegando. Te cuento lo esencial.','saludar'],
 cierre:['¡Buena esa! Ya puedes acompañar al cliente desde la necesidad hasta la satisfacción sin perderte en el camino. Ahora juega en el laboratorio y después mide qué tanto aprendiste con el examen.','celebrar'],
 d:{
 2:['Nadie duerme abrazado a su taladro. El producto es el taladro, la solución es el agujero y la experiencia es ver el cuadro colgado y a tu mamá feliz. Lo que se compra es lo que viene después del producto.','reir'],
 3:['Apréndela en orden: necesidad, deseo, demanda, valor y satisfacción. Es ideal para una pregunta de completar. Y es como una serie: si te saltas un capítulo, el final ya no se entiende.','senalar'],
 4:['Tres tipos: físicas, como descansar; sociales, como sentirte parte de un grupo; e individuales, como aprender algo por ti. Cuidado con el par que confunde: reconocimiento es social y logro es individual.','pensar'],
 5:['Necesitas moverte. Tu prima pide un taxi, tu vecino sueña con su moto y yo voy feliz a pata, que para algo soy alpaca. La misma necesidad, deseos distintos.','guino'],
 6:['Tres ingredientes, como un buen ceviche: deseo, capacidad y disposición. Si falta uno, no sale el plato. Quieres la laptop y tienes la plata, pero dices «algún día la compro»: todavía no hay demanda.','senalar'],
 7:['Carlos sueña con un internet que vuele, pero su bolsillo va caminando. La necesidad es conectarse a clases, el deseo es la alta velocidad y la demanda es el plan que le sirve y entra en su presupuesto del mes.','reir'],
 8:['Cuando alguien diga «el cliente necesita nuestra app», respira y corrige: necesita pagar, transferir o controlar su plata sin renegar. La necesidad estaba ahí antes que la marca. Pregunta siempre qué problema quiere resolver.','cabeza'],
 9:['Son cuatro: cultura, entorno social, experiencia y recursos. En Fiestas Patrias, hasta quien nunca baila anda con escarapela y antojo de anticuchos. Eso es la cultura haciendo su chamba.','guino'],
 10:['El valor no viene pegado en la etiqueta: el cliente lo arma en su cabeza comparando beneficios y costos. Y compara antes y después de comprar, así que no cantes victoria en la caja.','pensar'],
 11:['La B cuesta dos soles más, pero en cinco minutos ya tienes tu café. Si tu descanso dura quince, en la A te atenderían cuando la clase ya empezó. Para ese cliente, pagar un poquito más sale a cuenta, pe.','sorpresa'],
 12:['Pregunta en tu casa cuál es el mejor celular y tendrás una respuesta por persona. Uno mira el precio, otro la rapidez y otro la calidad o la confianza. No hay un mejor para todos, y por eso se segmenta.','senalar'],
 13:['Es como ir a ver la película que todos recomiendan. Te dio menos de lo que esperabas: insatisfacción. Lo mismo: satisfacción. Mucho más: sorpresa positiva. Siempre se compara lo recibido con lo esperado.','reir'],
 14:['Si escribes «llego en cinco minutos» y recién entras a la ducha, tú fabricaste el enojo. Las expectativas nacen de la experiencia, la comunicación, las referencias y la competencia. Si prometes de más, suben, y la satisfacción baja.','cabeza'],
 15:['Es una escalera de tres peldaños. Satisfecho: la experiencia cumplió. Leal: vuelve aunque existan otras opciones. Promotor: además te recomienda hasta en el chat familiar. Estar en el primero no asegura llegar al tercero.','senalar'],
 16:['Hay cuatro ventanas: encuestas, reseñas y quejas, recompra, y datos de uso. Mirar una sola es como opinar del partido viendo solo el último minuto. Júntalas para entender la historia completa.','pensar'],
 17:['Arriba van los satisfechos, abajo todos los que respondieron, y multiplicas por 100. Satisfechos son los que marcan 4 o 5. Y recuerda: el CSAT te dice cuántos están contentos, pero no te dice por qué.','senalar'],
 18:['90 entre 120 da 0.75; por 100, sale 75%. ¡Ni sudaste! Para saber qué mejorar faltan las causas: qué les gustó, qué falló y qué cambiarían.','animar'],
 19:['Cinco afirmaciones para repasar. Léelas con calma y responde con lo que dice la teoría, no con lo primero que te salte.','animar'],
 20:['Elijan un servicio que usen de verdad: el gimnasio, el internet de la casa o la fotocopiadora de la esquina. Llenen el mapa en orden, que cada paso sale del anterior. Y todos opinan, nadie se hace el dormido.','animar'],
 21:['¿Se te enfrió la cena mientras elegías qué ver? Ese tiempo y ese esfuerzo de buscar son el costo que Netflix reduce. Usa tu historial y otras señales para recomendarte, y se va ajustando según lo que miras.','guino'],
 22:['Haces clic en comprar y empieza la novela: revisas el seguimiento cada diez minutos. Por eso la entrega también es parte de la experiencia. El valor aquí está en la seguridad, la rapidez y el soporte.','reir'],
 23:['Lee las quejas como pistas de detective: cada una muestra algo que el cliente esperaba y no llegó. Mira primero qué quería y qué le costó, y después propón tus tres acciones. No vale decir solo «que mejoren».','pensar'],
 24:['El precio es apenas una de las cosas que puedes mirar. Compara cuatro variables y ponte en los zapatos de quien trabaja y estudia a la vez: ¿qué le pesa más? Después, sustenta tu elección.','pensar'],
 25:['Ve por partes, sin saltarte al final. Primero, qué prometió el hotel. Luego, qué hizo cuando no llegó a tiempo. Y al final, qué mirarías para saber cómo se quedó el huésped.','pensar'],
 26:['Elige un negocio donde ya te saluden por tu nombre, así tienes de dónde sacar ejemplos. Recorre los seis puntos y cierra con tres mejoras. «Atender mejor» es muy vago: di qué cambia y para quién.','animar'],
 27:['Usa la fórmula: satisfechos arriba, respuestas totales abajo, y por 100. Luego dilo en una frase que entienda hasta tu abuelita. Y que tus dos preguntas busquen el porqué, no otra vez el cuánto.','senalar'],
 28:['Imagina que por un día te dan las llaves del banco, del paradero o de la cafetería. Diagnostica, mira qué promete el servicio y diseña tres cambios que se noten. Todo en una página, así que al toque y directo al grano.','animar']
 },
 despues:{19:['Truco de pata: cuando una frase suene muy absoluta, busca un solo caso que la rompa. Si lo encuentras, ya sabes qué marcar.','guino']}}
// fin 2
};
