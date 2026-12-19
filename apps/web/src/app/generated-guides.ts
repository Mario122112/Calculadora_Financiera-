export interface GuideArticle {
  slug: string;
  title: string;
  summary: string;
  author: string;
  publishedAt: string;
  updatedAt: string;
  publishedAtIso: string;
  updatedAtIso: string;
  leadHtml: string;
  sections: { id: string; title: string; html: string }[];
  headings: { id: string; title: string }[];
  faqs: { question: string; answer: string }[];
  relatedCalculators: { label: string; url: string }[];
  sources: { label: string; url: string }[];
}

export const GUIDE_ARTICLES: readonly GuideArticle[] = [
  {
    "slug": "fondo-emergencia-como-calcularlo",
    "title": "Fondo de emergencia: cuánto ahorrar y cómo empezar",
    "summary": "Aprende a calcular un colchón para imprevistos, separar gastos previsibles y elegir una meta adaptada a tu presupuesto.",
    "author": "Mario Galindo",
    "publishedAt": "19 de diciembre de 2026",
    "updatedAt": "19 de diciembre de 2026",
    "publishedAtIso": "2026-12-19",
    "updatedAtIso": "2026-12-19",
    "leadHtml": "<p>Una avería urgente, un gasto médico no previsto o una reducción inesperada de ingresos pueden alterar el presupuesto de cualquier hogar. Un <strong>fondo de emergencia</strong> es una cantidad reservada para atender necesidades de este tipo sin depender inmediatamente de un préstamo o de una venta apresurada. Su tamaño no es universal: depende de los gastos que necesitas cubrir, de la estabilidad de tus ingresos y de otros recursos disponibles.</p>\n<blockquote>\n<p><strong>Orientación general:</strong> las cifras de esta guía son ejemplos, no objetivos obligatorios ni recomendaciones personalizadas. La disponibilidad y las condiciones del dinero importan tanto como la cantidad ahorrada.</p>\n</blockquote>\n",
    "sections": [
      {
        "id": "que-es-y-para-que-sirve",
        "title": "Qué es y para qué sirve",
        "html": "<p>El fondo funciona como un margen de seguridad separado del dinero que necesitas para los pagos ordinarios. No evita que ocurra un imprevisto, pero puede darte tiempo para afrontar el gasto o reorganizar el presupuesto. Por ejemplo, si una reparación imprescindible no puede esperar, disponer de efectivo puede reducir la necesidad de financiarla.</p>\n<p>También puede ayudar si tus ingresos bajan temporalmente. En ese caso no se trata necesariamente de pagar una única factura, sino de cubrir durante un tiempo una parte de los gastos básicos. La cantidad que necesitarías dependerá de qué ingresos sigan entrando y de qué costes puedas reducir sin comprometer necesidades importantes.</p>\n<p>Separar el fondo de otros objetivos facilita saber para qué está disponible. Las vacaciones, un cambio de móvil previsto o una compra planificada pueden tener su propio ahorro. El dinero para una emergencia no debería contarse al mismo tiempo como disponible para esos planes y como protección frente a imprevistos.</p>\n"
      },
      {
        "id": "empieza-por-los-gastos-esenciales",
        "title": "Empieza por los gastos esenciales",
        "html": "<p>Revisa varios meses de movimientos y anota qué pagos necesitarías mantener ante una reducción de ingresos. Es habitual incluir vivienda, alimentación básica, suministros, transporte necesario, seguros relevantes, cuotas de deuda y otros gastos indispensables para tu hogar. La lista concreta cambia según las personas a cargo, la situación de vivienda y las necesidades de cada familia.</p>\n<p>No uses automáticamente el salario bruto como coste mensual. El sueldo bruto incluye cantidades que no recibes en la cuenta y no indica cuánto necesitas gastar. Si partes de los ingresos para organizar tu presupuesto, la <a href=\"/sueldo-neto/\">calculadora de sueldo neto</a> ofrece una estimación orientativa, no una copia exacta de tu nómina.</p>\n<p>Conviene distinguir gastos fijos de gastos esenciales: una cuota puede ser fija y no indispensable, mientras que la alimentación es esencial aunque varíe cada mes. Si tienes importes anuales necesarios, como una póliza, puedes dividirlos entre doce para estimar su peso mensual y reservar dinero por separado para cuando venzan.</p>\n"
      },
      {
        "id": "un-ejemplo-de-objetivo-por-meses",
        "title": "Un ejemplo de objetivo por meses",
        "html": "<p>Imagina un hogar que estima 1.200 € de gastos esenciales al mes. Multiplicar esa cantidad por el número de meses que quiere cubrir produce una referencia inicial:</p>\n<table>\n<thead>\n<tr>\n<th>Horizonte elegido</th>\n<th>Operación</th>\n<th align=\"right\">Objetivo aproximado</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>Un mes</td>\n<td>1.200 € × 1</td>\n<td align=\"right\">1.200 €</td>\n</tr>\n<tr>\n<td>Tres meses</td>\n<td>1.200 € × 3</td>\n<td align=\"right\">3.600 €</td>\n</tr>\n<tr>\n<td>Seis meses</td>\n<td>1.200 € × 6</td>\n<td align=\"right\">7.200 €</td>\n</tr>\n</tbody></table>\n<p>El material educativo del Banco de España menciona entre tres y seis meses de gastos fijos como referencia. No es una garantía de que un imprevisto termine dentro de ese plazo ni una cantidad adecuada para todas las personas. Puedes comenzar con una meta menor y revisarla conforme conozcas mejor tu presupuesto.</p>\n<p>Si el hogar ya tiene 600 € reservados y se marca una primera meta de 1.200 €, faltan 600 €. Con aportaciones hipotéticas de 50 € al mes, sin contar intereses ni retiradas, necesitaría doce meses para alcanzarla. Si un mes no puede aportar o usa parte del dinero, el calendario cambia; la prioridad es que el plan sea viable.</p>\n"
      },
      {
        "id": "como-decidir-un-margen-adecuado",
        "title": "Cómo decidir un margen adecuado",
        "html": "<p>Una cantidad expresada en meses sirve para ordenar la conversación, pero no sustituye el análisis de tu situación. Considera si tus ingresos son regulares o variables, si dependen de una sola fuente y cuánto tiempo podrías tardar en recuperarlos. También pueden influir las personas que dependen de esos ingresos y la facilidad para reducir gastos.</p>\n<p>Revisa qué protección o recursos tienes realmente disponibles, sin contar dos veces el mismo dinero. Una ayuda futura puede estar sujeta a requisitos y tardar en recibirse; un límite de crédito no es ahorro y usarlo puede generar intereses. Si compartes gastos, aclara qué parte corresponde a cada persona y cómo se accedería al dinero en caso de necesidad.</p>\n<p>Un fondo mayor puede dar más margen, pero dedicar todo el dinero disponible a una sola meta también implica renunciar temporalmente a otras necesidades. Si tienes deudas o pagos atrasados, anota sus condiciones y vencimientos antes de decidir cómo repartir cada aportación. Ante dificultades de pago, puede ser útil pedir información a la entidad o buscar orientación independiente.</p>\n"
      },
      {
        "id": "gastos-previstos-frente-a-emergencias",
        "title": "Gastos previstos frente a emergencias",
        "html": "<p>Un gasto no deja de ser previsible porque ocurra una vez al año. Impuestos conocidos, revisiones periódicas, matrículas o regalos recurrentes pueden aparecer con suficiente antelación para crear una reserva específica. Dividir el importe estimado entre los meses disponibles ayuda a repartir el esfuerzo, aunque el coste final pueda cambiar.</p>\n<p>En cambio, una avería repentina o una pérdida inesperada de ingresos no tienen necesariamente una fecha conocida. Para estos casos se reserva el fondo de emergencia. La frontera no siempre es perfecta: una reparación puede ser urgente aunque supieras que el aparato era antiguo. Lo importante es decidir con criterio, no sentirse culpable por usar el dinero cuando cumple su propósito.</p>\n<p>Antes de recurrir al fondo, comprueba la urgencia, si el gasto es necesario y si existe otra reserva destinada a ese concepto. Evita financiar un gasto ordinario recurrente con el fondo todos los meses sin revisar el presupuesto: eso indicaría que los ingresos y los gastos habituales necesitan otra planificación.</p>\n"
      },
      {
        "id": "donde-mantener-el-dinero",
        "title": "Dónde mantener el dinero",
        "html": "<p>La característica principal de un fondo de emergencia es poder disponer de él cuando haga falta. Revisa el plazo de acceso, los horarios y medios de retirada, las comisiones y cualquier penalización antes de colocar el dinero en un producto. Una rentabilidad anunciada puede ser menos útil para este objetivo si retirar el saldo exige esperar o asumir costes.</p>\n<p>El material del Banco de España sobre ahorro destaca la disponibilidad inmediata y la separación respecto a la cuenta de pagos habituales. Compara las condiciones actuales de las alternativas disponibles y confirma qué protección corresponde a cada producto y entidad. No todos los instrumentos financieros tienen la misma garantía ni el mismo riesgo de pérdida.</p>\n<p>La inflación puede reducir el poder adquisitivo del saldo con el tiempo, pero perseguir una rentabilidad incierta puede introducir riesgos incompatibles con una necesidad urgente. La guía sobre <a href=\"/guias/rentabilidad-real-ahorro-inflacion-costes/\">rentabilidad real, inflación y costes</a> explica por qué crecimiento nominal y capacidad de compra no son lo mismo.</p>\n"
      },
      {
        "id": "un-plan-para-empezar-poco-a-poco",
        "title": "Un plan para empezar poco a poco",
        "html": "<p>Primero calcula una cantidad inicial que puedas reservar sin dejar de atender pagos esenciales. Puede ser pequeña: el objetivo es establecer una práctica sostenible y evitar que el plan dependa de un mes excepcional. Si tus ingresos cambian, puedes fijar una cantidad flexible en lugar de comprometer siempre la misma.</p>\n<p>Después elige un momento para apartar el dinero y comprueba periódicamente si realmente llega al fondo. Una transferencia programada puede facilitarlo, siempre que quede saldo suficiente para recibos y que puedas modificarla cuando cambien tus circunstancias. Si aparecen comisiones por mover el dinero, inclúyelas en la comparación.</p>\n<p>Divide la meta en etapas. Alcanzar un pequeño primer colchón, después cubrir un mes y más adelante revisar una meta de varios meses puede resultar más fácil de seguir que mirar solo la cifra final. No es necesario asumir una rentabilidad para calcular estas etapas: divide lo que falta entre la aportación prevista y entiende el resultado como un plazo aproximado.</p>\n<p>La <a href=\"/calculadora-interes-compuesto/\">calculadora de interés compuesto</a> permite explorar aportaciones mensuales bajo una tasa nominal constante, incluso usando una hipótesis de interés cero. No modela automáticamente retiradas imprevistas, impuestos, comisiones ni disponibilidad; tampoco garantiza el rendimiento que introduzcas.</p>\n"
      },
      {
        "id": "cuando-utilizarlo-y-como-reponerlo",
        "title": "Cuándo utilizarlo y cómo reponerlo",
        "html": "<p>Usa el fondo cuando una necesidad inesperada y prioritaria lo justifique. Si la emergencia es una pérdida de ingresos, puede ser necesario retirar cantidades durante varios meses en lugar de hacer un único pago. Registra lo utilizado y ajusta el presupuesto con los datos que tengas, sin dar por supuesto cuándo terminará la situación.</p>\n<p>Después de utilizarlo, revisa cuánto queda y qué otros pagos inmediatos debes atender. Puedes definir un plan de reposición compatible con tus ingresos actuales, empezando por una cantidad modesta. No es obligatorio reconstruirlo de golpe ni recurrir a un crédito costoso solo para que la cuenta vuelva a mostrar la cifra anterior.</p>\n<p>Actualiza el objetivo cuando cambien la vivienda, los gastos esenciales, las personas a cargo o la estabilidad de los ingresos. Revisa también las condiciones del lugar donde guardas el dinero. Una cifra que era suficiente para un presupuesto anterior puede dejar de representar los mismos meses de cobertura.</p>\n"
      },
      {
        "id": "lista-de-comprobacion",
        "title": "Lista de comprobación",
        "html": "<ul>\n<li><strong>Calcula gastos esenciales:</strong> utiliza importes reales y revisa tanto los mensuales como los periódicos.</li>\n<li><strong>Elige una primera meta:</strong> adapta el horizonte a tu situación sin tratar una referencia general como obligación.</li>\n<li><strong>Separa objetivos:</strong> reserva aparte el dinero para facturas y compras que ya puedes prever.</li>\n<li><strong>Comprueba el acceso:</strong> lee plazos, comisiones, protección aplicable y posibles penalizaciones.</li>\n<li><strong>Aporta de forma sostenible:</strong> ajusta la cantidad cuando cambien los ingresos o los pagos.</li>\n<li><strong>Revisa y repón:</strong> tras una retirada, actualiza el plan de acuerdo con tu presupuesto.</li>\n</ul>\n<h3>Sobre el autor</h3>\n<blockquote>\n<p><strong>Sobre el autor:</strong> CuentaClara es un proyecto de Mario Galindo, que vive en Murcia, España. Para contactar, proponer una corrección o enviar una sugerencia, escribe a <a href=\"mailto:cuentaclaracalc@gmail.com\">cuentaclaracalc@gmail.com</a>.</p>\n</blockquote>\n<p><strong>Datos revisados: 19 de diciembre de 2026.</strong></p>\n"
      }
    ],
    "headings": [
      {
        "id": "que-es-y-para-que-sirve",
        "title": "Qué es y para qué sirve"
      },
      {
        "id": "empieza-por-los-gastos-esenciales",
        "title": "Empieza por los gastos esenciales"
      },
      {
        "id": "un-ejemplo-de-objetivo-por-meses",
        "title": "Un ejemplo de objetivo por meses"
      },
      {
        "id": "como-decidir-un-margen-adecuado",
        "title": "Cómo decidir un margen adecuado"
      },
      {
        "id": "gastos-previstos-frente-a-emergencias",
        "title": "Gastos previstos frente a emergencias"
      },
      {
        "id": "donde-mantener-el-dinero",
        "title": "Dónde mantener el dinero"
      },
      {
        "id": "un-plan-para-empezar-poco-a-poco",
        "title": "Un plan para empezar poco a poco"
      },
      {
        "id": "cuando-utilizarlo-y-como-reponerlo",
        "title": "Cuándo utilizarlo y cómo reponerlo"
      },
      {
        "id": "lista-de-comprobacion",
        "title": "Lista de comprobación"
      }
    ],
    "faqs": [
      {
        "question": "¿Cuánto dinero debe tener un fondo de emergencia?",
        "answer": "Una referencia habitual es cubrir entre tres y seis meses de gastos esenciales, pero no es una cifra obligatoria. Ajusta la meta a tus ingresos, compromisos y circunstancias."
      },
      {
        "question": "¿El fondo se calcula con el sueldo o con los gastos?",
        "answer": "Para estimar cuántos meses podrías cubrir, parte de los gastos esenciales mensuales. El sueldo disponible ayuda después a decidir cuánto puedes aportar."
      },
      {
        "question": "¿Debo usar el fondo para una factura anual?",
        "answer": "Si conoces la factura y puedes prever su vencimiento, puedes ahorrar para ella por separado. El fondo se reserva para necesidades imprevistas o urgentes."
      },
      {
        "question": "¿La calculadora de interés compuesto garantiza la rentabilidad del fondo?",
        "answer": "No. Proyecta un escenario nominal con una tasa constante introducida por ti; no garantiza rendimientos ni modela la disponibilidad del dinero, impuestos o comisiones."
      }
    ],
    "relatedCalculators": [
      {
        "label": "Calculadora de sueldo neto",
        "url": "/sueldo-neto/"
      },
      {
        "label": "Calculadora de interés compuesto",
        "url": "/calculadora-interes-compuesto/"
      }
    ],
    "sources": [
      {
        "label": "Banco de España: gestión de las finanzas personales",
        "url": "https://www.bde.es/f/webbe/INF/MenuHorizontal/AreasActuacion/conducta/ficheros/Sesion4Gestionfinanzaspersonales.pdf"
      },
      {
        "label": "Banco de España: ahorro y objetivos",
        "url": "https://clientebancario.bde.es/f/webcb/RCL/ActualidadEducacionFinanciera/EducacionFinanciera/QueSeHace/Actividades/02_Ahorro_y_objetivos.pdf"
      },
      {
        "label": "INE: cálculo de variaciones del IPC",
        "url": "https://ine.es/varipc/index.do"
      }
    ]
  },
  {
    "slug": "hipoteca-fija-variable-mixta-como-comparar",
    "title": "Hipoteca fija, variable o mixta: qué comparar antes de elegir",
    "summary": "Conoce cómo cambia el interés en cada modalidad, qué implica una revisión y qué datos necesitas para comparar ofertas.",
    "author": "Mario Galindo",
    "publishedAt": "19 de diciembre de 2026",
    "updatedAt": "19 de diciembre de 2026",
    "publishedAtIso": "2026-12-19",
    "updatedAtIso": "2026-12-19",
    "leadHtml": "<p>Una hipoteca puede aplicar un interés fijo, uno variable o combinar ambos durante distintas etapas. Esta elección afecta a la forma en que puede cambiar la cuota y a la incertidumbre sobre los pagos futuros. Para comparar ofertas no basta con mirar el primer recibo: también importan el plazo, las condiciones del tipo, los gastos, los productos asociados y la capacidad del hogar para asumir cambios.</p>\n<blockquote>\n<p><strong>Información orientativa:</strong> los ejemplos de tipos son hipótesis para explicar el mecanismo, no previsiones del euríbor ni recomendaciones sobre una modalidad.</p>\n</blockquote>\n",
    "sections": [
      {
        "id": "que-permanece-fijo-y-que-puede-cambiar",
        "title": "Qué permanece fijo y qué puede cambiar",
        "html": "<p>En una hipoteca <strong>a tipo fijo</strong>, el tipo de interés pactado se mantiene durante la vida del préstamo bajo las condiciones acordadas. En el sistema francés y con las mismas condiciones, la cuota de capital e intereses suele ser constante. Eso no significa que todos los gastos vinculados a la vivienda permanezcan iguales: seguros, tributos y mantenimiento son conceptos distintos.</p>\n<p>En una hipoteca <strong>a tipo variable</strong>, el tipo se revisa conforme al índice, diferencial y calendario indicados en el contrato. El Banco de España explica que el índice más común es el euríbor y que las revisiones suelen ser anuales o semestrales. Cuando cambia el tipo aplicable, la cuota puede subir o bajar; la frecuencia y el cálculo concretos dependen de las condiciones pactadas.</p>\n<p>Una hipoteca <strong>mixta</strong> combina habitualmente una etapa inicial a tipo fijo y una posterior a tipo variable. La duración del primer periodo y la fórmula del segundo varían entre ofertas. Por eso, comparar solo la cuota inicial puede dejar fuera una parte importante del riesgo que se asumirá más adelante.</p>\n"
      },
      {
        "id": "como-funciona-una-revision-variable",
        "title": "Cómo funciona una revisión variable",
        "html": "<p>En una fórmula expresada como índice más diferencial, se suma el valor del índice de referencia que corresponda a la fecha contractual y el diferencial pactado. Por ejemplo, con un índice hipotético del 2 % y un diferencial de 1 punto porcentual, el tipo resultante sería del 3 %, antes de considerar otras condiciones aplicables.</p>\n<p>Si en otra revisión el índice hipotético fuera del 3 %, con el mismo diferencial la suma sería del 4 %. Si fuera del 1 %, sería del 2 %. Estos números no describen valores actuales ni predicen revisiones: sirven para mostrar cómo se mueve la fórmula. Que el índice cambie no implica que la cuota se modifique ese mismo día, porque la revisión sigue el calendario contractual.</p>\n<p>El tipo aplicable no determina por sí solo el nuevo importe. Para recalcular la cuota también importan el capital pendiente, el tiempo que queda, el sistema de amortización y las condiciones del contrato. Además, el índice usado en una revisión puede referirse a un periodo anterior al día en que se comunica la cuota. Pide a la entidad el detalle si una revisión no coincide con lo que esperabas.</p>\n"
      },
      {
        "id": "el-tramo-fijo-y-el-tramo-variable-de-una-mixta",
        "title": "El tramo fijo y el tramo variable de una mixta",
        "html": "<p>La cuota de una hipoteca mixta puede ser estable durante el periodo inicial y cambiar cuando empieza la etapa variable. Identifica cuántos años dura el tipo fijo, qué tipo se aplica en ese tramo y cómo se calcula el interés después. No presupongas que una oferta con un primer tramo largo tiene necesariamente el menor coste total.</p>\n<p>Para entender la transición, solicita una simulación que muestre el saldo pendiente al finalizar el periodo fijo y los pagos posteriores bajo varias hipótesis del índice. Las cifras posteriores serán escenarios, no una promesa: el índice real en la fecha futura puede ser distinto. Pregunta también si hay condiciones de bonificación que afecten a uno o ambos tramos.</p>\n<p>Compara la duración del tramo fijo con el tiempo que prevés mantener la financiación, pero no bases toda la decisión en vender o cancelar antes de una fecha concreta. Los planes pueden cambiar y una cancelación o modificación puede tener costes y requisitos propios. Revisa esos costes en la documentación de la oferta.</p>\n"
      },
      {
        "id": "cuota-inicial-frente-a-coste-completo",
        "title": "Cuota inicial frente a coste completo",
        "html": "<p>Una cuota inicial más baja puede aliviar el presupuesto al principio, pero no indica por sí sola cuál será el total pagado. En una variable o mixta, el coste final depende de futuras revisiones desconocidas. Incluso entre dos tipos fijos, distintos plazos, comisiones o productos vinculados pueden modificar la comparación.</p>\n<p>La <strong>TAE</strong> ofrece una medida anual del coste que incorpora el interés y determinados gastos bajo las hipótesis de cálculo aplicables. Es útil para comparar, pero lee qué incluye y qué queda fuera. En productos variables, la TAE publicada se calcula con hipótesis y no puede anticipar la evolución real del índice.</p>\n<p>El <strong>TIN</strong> describe el tipo nominal de interés; no equivale por sí solo al coste completo. Comprueba también el capital recibido, la duración, el calendario, las comisiones y los gastos asociados. Si una entidad exige contratar productos para obtener una bonificación, anota su coste y las consecuencias de dejar de cumplir los requisitos.</p>\n<table>\n<thead>\n<tr>\n<th>Elemento</th>\n<th>Pregunta para comparar</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>Tipo inicial</td>\n<td>¿Qué TIN se aplica al principio y durante cuánto tiempo?</td>\n</tr>\n<tr>\n<td>Revisiones</td>\n<td>¿Qué índice, diferencial y frecuencia aparecen en la oferta?</td>\n</tr>\n<tr>\n<td>Vinculaciones</td>\n<td>¿Qué condiciones reducen el tipo y cuánto cuestan?</td>\n</tr>\n<tr>\n<td>Cuotas</td>\n<td>¿Qué pagos resultan con diferentes hipótesis de interés?</td>\n</tr>\n<tr>\n<td>Coste y liquidez</td>\n<td>¿Qué gastos faltan y qué margen conserva el hogar?</td>\n</tr>\n</tbody></table>\n"
      },
      {
        "id": "como-usar-la-calculadora-sin-confundir-escenarios",
        "title": "Cómo usar la calculadora sin confundir escenarios",
        "html": "<p>La <a href=\"/calculadora-hipoteca/\">calculadora de hipoteca</a> permite introducir el precio de la vivienda, la entrada, un tipo anual y un plazo, además de elegir el sistema de amortización. La herramienta resta la entrada al precio para obtener el capital financiado y calcula una proyección con el tipo introducido constante durante todo el periodo.</p>\n<p>Puedes repetir el cálculo con varios tipos hipotéticos manteniendo iguales los demás datos. Esto ayuda a visualizar cómo afecta el interés a una hipoteca simulada desde el inicio. Sin embargo, comparar esas ejecuciones <strong>no reproduce una revisión real</strong>: en una revisión el saldo ya se ha reducido y queda menos plazo que al comienzo.</p>\n<p>La herramienta tampoco cambia automáticamente de un tramo fijo a otro variable ni incorpora futuras bonificaciones o comisiones. Para una oferta mixta o una revisión concreta, pide a la entidad un cuadro que utilice el capital pendiente y el plazo restante en la fecha correspondiente. Identifica siempre las hipótesis y consulta la documentación antes de tomar una decisión.</p>\n"
      },
      {
        "id": "prepara-varios-escenarios-de-presupuesto",
        "title": "Prepara varios escenarios de presupuesto",
        "html": "<p>Anota el ingreso disponible del hogar, los gastos esenciales y los pagos que ya tienes comprometidos. Después compara la cuota inicial con una cuota más alta en un escenario hipotético facilitado por la entidad. La diferencia muestra cuánto margen mensual se reduciría, pero no determina por sí sola si una hipoteca es adecuada.</p>\n<p>Incluye en el presupuesto otros costes de la vivienda: comunidad, suministros, tributos, seguros, conservación y reparaciones. Algunos dependen del inmueble y otros de los productos contratados. Si comparas una vivienda con tu situación actual, evita contar como ahorro una partida que seguirá existiendo después de la compra.</p>\n<p>Revisa qué pasaría ante una reducción de ingresos o un gasto inesperado, sin asumir que todos los cambios ocurrirán a la vez ni que ninguno puede ocurrir. Mantener liquidez para imprevistos puede ser importante; la guía sobre <a href=\"/guias/fondo-emergencia-como-calcularlo/\">fondo de emergencia</a> explica una forma de estimar ese margen. No destines automáticamente todo el ahorro disponible a la entrada.</p>\n"
      },
      {
        "id": "bonificaciones-y-productos-asociados",
        "title": "Bonificaciones y productos asociados",
        "html": "<p>Algunas ofertas anuncian un tipo menor si se cumplen determinadas condiciones, como domiciliar ingresos o contratar productos adicionales. Comprueba por escrito qué requisitos se aplican, cuánto tiempo duran y qué ocurre si dejas de cumplirlos. Un descuento en el tipo no elimina necesariamente el coste de los servicios asociados.</p>\n<p>Pide el precio de cada producto y analiza si ya dispones de una cobertura equivalente. No sumes dos veces un gasto que ya figure incluido en una medida de coste; pregunta qué conceptos incorpora la TAE y cuáles debes añadir por separado. La comparación debe usar el mismo importe, plazo y fecha, con y sin las condiciones propuestas cuando sea posible.</p>\n<p>Si una oferta combina bonificaciones con interés variable, examina tanto el diferencial aplicable como la posibilidad de perder alguna reducción. Para una hipoteca mixta, verifica en qué tramos se aplican. Las condiciones concretas deben figurar en la documentación y no pueden deducirse solo de un anuncio.</p>\n"
      },
      {
        "id": "antes-de-aceptar-una-oferta",
        "title": "Antes de aceptar una oferta",
        "html": "<p>Solicita información personalizada y revisa el documento contractual y precontractual que te entregue la entidad. Confirma la modalidad, el capital, el plazo, el sistema, el tipo inicial, el índice de referencia, el diferencial y las fechas de revisión. Pregunta también por los gastos y las condiciones de amortización anticipada o cambios posteriores.</p>\n<p>La <a href=\"/guias/amortizar-hipoteca-reducir-cuota-o-plazo/\">guía sobre amortizar una hipoteca</a> explica la diferencia entre reducir cuota y plazo. No todas las opciones o costes son iguales para todos los contratos, así que solicita simulaciones para tu caso. La <a href=\"/guias/gastos-comprar-vivienda-ahorro-inicial/\">guía de gastos al comprar vivienda</a> ayuda a separar la entrada de otros importes que pueden ser necesarios.</p>\n<p>No existe una modalidad que sea la mejor para todas las personas. Una fija da mayor previsibilidad sobre el tipo pactado; una variable introduce revisiones; una mixta combina etapas. La comparación responsable consiste en entender los compromisos de cada oferta, sus costes y el margen disponible si las circunstancias cambian.</p>\n"
      },
      {
        "id": "lista-de-comprobacion",
        "title": "Lista de comprobación",
        "html": "<ul>\n<li><strong>Iguala los datos:</strong> compara el mismo capital, plazo y sistema de amortización.</li>\n<li><strong>Identifica cada tramo:</strong> anota duración, tipo inicial y fórmula posterior.</li>\n<li><strong>Revisa el calendario:</strong> confirma el índice utilizado y cuándo se revisa.</li>\n<li><strong>Pide escenarios:</strong> compara cuotas con distintas hipótesis, sin tomarlas como predicciones.</li>\n<li><strong>Suma costes:</strong> consulta comisiones y productos asociados sin duplicar partidas.</li>\n<li><strong>Conserva margen:</strong> incluye gastos de vivienda e imprevistos en el presupuesto.</li>\n<li><strong>Lee la documentación:</strong> solicita aclaraciones y condiciones por escrito antes de aceptar.</li>\n</ul>\n<h3>Sobre el autor</h3>\n<blockquote>\n<p><strong>Sobre el autor:</strong> CuentaClara es un proyecto de Mario Galindo, que vive en Murcia, España. Para contactar, proponer una corrección o enviar una sugerencia, escribe a <a href=\"mailto:cuentaclaracalc@gmail.com\">cuentaclaracalc@gmail.com</a>.</p>\n</blockquote>\n<p><strong>Datos revisados: 19 de diciembre de 2026.</strong></p>\n"
      }
    ],
    "headings": [
      {
        "id": "que-permanece-fijo-y-que-puede-cambiar",
        "title": "Qué permanece fijo y qué puede cambiar"
      },
      {
        "id": "como-funciona-una-revision-variable",
        "title": "Cómo funciona una revisión variable"
      },
      {
        "id": "el-tramo-fijo-y-el-tramo-variable-de-una-mixta",
        "title": "El tramo fijo y el tramo variable de una mixta"
      },
      {
        "id": "cuota-inicial-frente-a-coste-completo",
        "title": "Cuota inicial frente a coste completo"
      },
      {
        "id": "como-usar-la-calculadora-sin-confundir-escenarios",
        "title": "Cómo usar la calculadora sin confundir escenarios"
      },
      {
        "id": "prepara-varios-escenarios-de-presupuesto",
        "title": "Prepara varios escenarios de presupuesto"
      },
      {
        "id": "bonificaciones-y-productos-asociados",
        "title": "Bonificaciones y productos asociados"
      },
      {
        "id": "antes-de-aceptar-una-oferta",
        "title": "Antes de aceptar una oferta"
      },
      {
        "id": "lista-de-comprobacion",
        "title": "Lista de comprobación"
      }
    ],
    "faqs": [
      {
        "question": "¿Qué diferencia hay entre una hipoteca fija y una variable?",
        "answer": "En una fija el tipo pactado permanece constante; en una variable puede revisarse según el índice y el diferencial establecidos en el contrato. La cuota variable puede subir o bajar."
      },
      {
        "question": "¿Una hipoteca mixta mantiene el mismo interés hasta el final?",
        "answer": "No necesariamente. Normalmente combina un periodo inicial a tipo fijo con otro variable; revisa la duración y las condiciones de cada tramo."
      },
      {
        "question": "¿El euríbor es lo mismo que el interés final?",
        "answer": "No. En una fórmula referenciada al euríbor se añade el diferencial pactado y pueden aplicarse otras condiciones del contrato. Revisa el índice y la fecha usados en cada revisión."
      },
      {
        "question": "¿La calculadora reproduce revisiones futuras del euríbor?",
        "answer": "No. Utiliza el tipo anual que introduces como constante durante todo el plazo; no modela revisiones, bonificaciones cambiantes ni un tramo mixto."
      }
    ],
    "relatedCalculators": [
      {
        "label": "Calculadora de hipoteca",
        "url": "/calculadora-hipoteca/"
      }
    ],
    "sources": [
      {
        "label": "Banco de España: hipoteca a tipo fijo o variable",
        "url": "https://clientebancario.bde.es/pcb/es/menu-horizontal/productosservici/financiacion/hipotecas/guia-textual/primerospasoscon/Hipoteca_a_tipo_2ada24e53ab1d51.html"
      },
      {
        "label": "Banco de España: hipoteca a tipo fijo, variable o mixto",
        "url": "https://clientebancario.bde.es/pcb/en/blog/hipoteca-a-tipo-fijo--variable--mixto%E2%80%A6cuesta-decidir.html"
      },
      {
        "label": "Banco de España: cuidado con el coste de la financiación, TIN y TAE",
        "url": "https://clientebancario.bde.es/pcb/es/blog/Cuidado_con_el_6edceea38293961.html"
      }
    ]
  },
  {
    "slug": "amortizar-anticipadamente-prestamo-personal",
    "title": "Amortizar antes un préstamo personal: ahorro, comisión y pasos",
    "summary": "Qué significa devolver antes un préstamo personal, qué conceptos pedir a la entidad y cómo valorar el ahorro frente a la liquidez.",
    "author": "Mario Galindo",
    "publishedAt": "30 de noviembre de 2026",
    "updatedAt": "30 de noviembre de 2026",
    "publishedAtIso": "2026-11-30",
    "updatedAtIso": "2026-11-30",
    "leadHtml": "<p>Amortizar anticipadamente un préstamo personal consiste en devolver antes de la fecha prevista una parte o todo el capital que queda por pagar. Puede reducir intereses y otros costes asociados al tiempo pendiente, pero el ahorro real depende del contrato, del día del pago y de la compensación que pueda aplicarse. Antes de transferir dinero, pide a la entidad una liquidación detallada y compara el resultado con el valor de conservar ese ahorro disponible.</p>\n<blockquote>\n<p><strong>Orientación general:</strong> esta guía no sustituye las condiciones de tu contrato ni una liquidación oficial de la entidad.</p>\n</blockquote>\n",
    "sections": [
      {
        "id": "reembolso-parcial-y-cancelacion-total",
        "title": "Reembolso parcial y cancelación total",
        "html": "<p>Con un <strong>reembolso parcial</strong>, devuelves una parte del saldo pendiente. La entidad recalcula el préstamo conforme a sus condiciones: puede reducir la cuota, acortar el plazo u ofrecer otra forma de ajuste prevista en el contrato. No supongas que podrás escoger libremente; pide por escrito qué alternativas se aplican y cómo se calcularía cada una.</p>\n<p>Con un <strong>reembolso total</strong>, pagas el importe necesario para liquidar el préstamo en una fecha concreta. Esa cifra puede incluir capital pendiente y los importes que correspondan hasta la fecha efectiva, además de una compensación si legalmente procede y está prevista. No uses el saldo que aparece en una aplicación como cifra definitiva sin confirmar que contempla la fecha de pago.</p>\n<p>El derecho al reembolso anticipado y sus efectos dependen del tipo de crédito y de la legislación aplicable. La Ley de contratos de crédito al consumo regula ciertos contratos con consumidores, pero puede haber exclusiones o reglas específicas. Comprueba qué documento firmaste, quién es la entidad prestamista, si el préstamo está sujeto a esa norma y qué condiciones establece.</p>\n"
      },
      {
        "id": "que-costes-pueden-reducirse-y-cuales-revisar",
        "title": "Qué costes pueden reducirse y cuáles revisar",
        "html": "<p>Cuando se devuelve el crédito antes de que termine el plazo, puede corresponder una reducción del coste total por los intereses y costes asociados al periodo que ya no transcurrirá. El Banco de España explica que esta reducción debe examinarse conforme a las condiciones y normas aplicables; no equivale a recuperar automáticamente todos los importes pagados desde el inicio.</p>\n<p>El contrato puede prever una compensación por reembolso anticipado en ciertas condiciones. En créditos al consumo a tipo fijo, la norma establece límites que dependen del tiempo que quedaba, además de las condiciones y excepciones legales. No traslades una cifra genérica a tu préstamo: confirma con la entidad cómo calcula la compensación, qué importe amortizas y qué regla aplica.</p>\n<p>Revisa también si existen costes relacionados con productos accesorios, seguros, descuentos u otros servicios contratados junto al préstamo. Por ejemplo, un descuento promocional ligado a financiar una compra puede tener condiciones propias si se cancela el crédito antes. No des por hecho que cualquier seguro se devuelve automáticamente ni que todas las comisiones se tratan igual: solicita el desglose y consulta las cláusulas de cada contrato.</p>\n<p>Al comparar el coste, separa:</p>\n<ul>\n<li>el capital pendiente que se devuelve;</li>\n<li>los intereses y costes futuros que podrían dejar de aplicarse;</li>\n<li>la compensación por reembolso, si corresponde;</li>\n<li>los importes vencidos o generados hasta la fecha de pago;</li>\n<li>los posibles efectos sobre productos o descuentos vinculados.</li>\n</ul>\n<p>El coste de cancelar no es necesariamente una comisión única, y el ahorro no equivale al total de intereses que figuraba en el calendario original. Algunos intereses ya se han generado y pagado; la comparación relevante se centra en los costes que aún podrían devengarse y en el coste de hacer el reembolso.</p>\n"
      },
      {
        "id": "como-pedir-una-liquidacion-que-se-pueda-comparar",
        "title": "Cómo pedir una liquidación que se pueda comparar",
        "html": "<p>Contacta con la entidad antes de efectuar el pago y pide una propuesta para una fecha concreta. Solicita que identifique el capital pendiente, el interés calculado hasta esa fecha, la posible compensación, los costes que se reducen y el total que debes abonar. Si planteas una amortización parcial, pide escenarios para reducir la cuota y para acortar el plazo, cuando ambas opciones estén disponibles.</p>\n<p>Compara cada propuesta con el calendario que se aplicaría si mantuvieras el préstamo. Comprueba que las cifras usan la misma fecha y que el importe destinado a amortizar coincide. Si la cuota o el plazo cambian por contrato, pide el nuevo cuadro de pagos. La entidad debe explicar los conceptos; si no entiendes una línea, solicita la cláusula y el cálculo que la sustentan.</p>\n<table>\n<thead>\n<tr>\n<th>Concepto</th>\n<th>Qué confirmar con la entidad</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>Fecha de amortización</td>\n<td>Día en que se recibiría y aplicaría el pago</td>\n</tr>\n<tr>\n<td>Capital pendiente</td>\n<td>Saldo a devolver en esa fecha</td>\n</tr>\n<tr>\n<td>Intereses hasta el pago</td>\n<td>Importe generado desde la última cuota</td>\n</tr>\n<tr>\n<td>Coste evitado</td>\n<td>Intereses y costes del periodo que deja de transcurrir</td>\n</tr>\n<tr>\n<td>Compensación</td>\n<td>Cláusula, norma, porcentaje o método utilizado</td>\n</tr>\n<tr>\n<td>Nuevo calendario</td>\n<td>Cuota y plazo tras un reembolso parcial</td>\n</tr>\n<tr>\n<td>Productos vinculados</td>\n<td>Cambios en seguros, descuentos o servicios asociados</td>\n</tr>\n</tbody></table>\n<p>Guarda la respuesta, el justificante del pago y el cuadro actualizado. Si la entidad indica que el importe depende de una fecha de cargo, no transfieras una cifra calculada para otro día sin confirmarla de nuevo. Los intereses diarios o el calendario de cuotas pueden alterar la liquidación.</p>\n"
      },
      {
        "id": "un-ejemplo-conceptual-de-comparacion",
        "title": "Un ejemplo conceptual de comparación",
        "html": "<p>Imagina que quedan 24 cuotas de un préstamo y tienes una cantidad disponible para amortizar una parte. Pide tres cifras: cuánto ahorrarías en intereses y costes futuros manteniendo las cuotas, cuánto cambiaría el resultado al reducir la cuota y cuánto al acortar el plazo. Resta en cada escenario la compensación aplicable y cualquier coste adicional.</p>\n<p>No basta con comparar el total de intereses de la oferta original contra el importe de una amortización. El calendario ya ha avanzado, por lo que parte de esos intereses puede haberse pagado. La comparación debe partir del saldo y fecha actuales. Además, si reducir la cuota deja más dinero mensual disponible, ese flujo puede ser importante para tu presupuesto, aunque el ahorro total de intereses sea menor que en un escenario de plazo más corto.</p>\n<p>El ejemplo no necesita asumir una cifra fija de ahorro para ser útil: la entidad tiene los datos contractuales y puede calcular el importe. Si una herramienta independiente muestra otro resultado, compara sus entradas: capital pendiente, TIN, periodicidad, plazo restante, fecha del pago y comisiones. Una diferencia de supuestos puede explicar un resultado distinto sin que ninguna cifra sea una liquidación oficial.</p>\n"
      },
      {
        "id": "ahorro-disponible-o-devolucion-de-deuda",
        "title": "Ahorro disponible o devolución de deuda",
        "html": "<p>Un reembolso puede reducir el coste del préstamo, pero utiliza dinero que deja de estar disponible para emergencias. Antes de amortizar, piensa en gastos previsibles, ingresos variables, otras deudas y el saldo que conservarías. Si te quedas sin liquidez, podrías necesitar crédito de nuevo ante una reparación, una pérdida de ingresos o un gasto familiar.</p>\n<p>Si tienes más de una deuda, compara sus costes y condiciones, incluyendo comisiones, tipos, plazos y consecuencias de retrasarte. No ordenes los pagos únicamente por el saldo más pequeño o por el tipo nominal. La TAE puede ayudar a comparar costes bajo supuestos definidos, pero la decisión también depende de la disponibilidad del dinero y de la estabilidad de tus ingresos.</p>\n<p>No compares automáticamente el interés del préstamo con una rentabilidad de ahorro o inversión esperada como si ambas cifras fueran seguras y equivalentes. Considera impuestos, comisiones, riesgo, liquidez y la posibilidad de que el rendimiento cambie. La cancelación anticipada suele eliminar parte de un coste futuro previsto, mientras que una rentabilidad futura no está necesariamente garantizada.</p>\n"
      },
      {
        "id": "la-calculadora-y-sus-limites",
        "title": "La calculadora y sus límites",
        "html": "<p>La <a href=\"/calculadora-prestamo-personal/\">calculadora de préstamo personal</a> permite explorar la cuota, los intereses, comisiones introducidas y el coste total de un préstamo bajo los supuestos que se faciliten. No consulta el contrato de un usuario, no conoce el saldo pendiente actualizado y no genera una liquidación de cancelación anticipada.</p>\n<p>Para usarla como apoyo, introduce el capital, el plazo y el tipo de la oferta y verifica que entiendes qué conceptos incluye el resultado. Después, pide a la entidad el escenario de reembolso y compáralos sin mezclar cifras brutas y netas. Si el préstamo tiene tipo variable, seguro asociado, promoción comercial o una estructura distinta de cuotas, puede que la calculadora básica no refleje todo el coste.</p>\n<p>La guía de <a href=\"/guias/tin-tae-comisiones-prestamo-personal/\">TIN, comisiones y TAE</a> explica cómo distinguir algunos conceptos del préstamo. Para el reembolso anticipado, prevalecen las condiciones y normas aplicables a tu contrato, así que la lectura de la documentación y la respuesta escrita de la entidad son esenciales.</p>\n"
      },
      {
        "id": "pasos-antes-de-cancelar-o-amortizar",
        "title": "Pasos antes de cancelar o amortizar",
        "html": "<ol>\n<li><strong>Lee el contrato</strong> y localiza las cláusulas sobre reembolso parcial o total, comisiones, productos asociados y notificación.</li>\n<li><strong>Pide el importe para una fecha concreta</strong> y un desglose de capital, intereses, costes evitados y compensación.</li>\n<li><strong>Compara alternativas</strong> con la misma cantidad: conservar el calendario, reducir cuota o acortar plazo, si están disponibles.</li>\n<li><strong>Evalúa tu liquidez</strong> después del pago y otros compromisos financieros.</li>\n<li><strong>Solicita instrucciones de pago</strong> y confirma cuándo quedará aplicado el reembolso.</li>\n<li><strong>Guarda la documentación</strong> y revisa que el saldo o el préstamo aparecen actualizados.</li>\n</ol>\n<p>Si crees que la liquidación no respeta el contrato o la normativa, presenta una reclamación ante el servicio de atención al cliente de la entidad y conserva la respuesta. El Banco de España ofrece información sobre los canales de reclamación y el alcance de sus actuaciones. Una consulta o cálculo general no sustituye la revisión jurídica de un contrato discutido.</p>\n<h3>Sobre el autor</h3>\n<blockquote>\n<p><strong>Sobre el autor:</strong> CuentaClara es un proyecto de Mario Galindo, que vive en Murcia, España. Para contactar, proponer una corrección o enviar una sugerencia, escribe a <a href=\"mailto:cuentaclaracalc@gmail.com\">cuentaclaracalc@gmail.com</a>.</p>\n</blockquote>\n<p><strong>Datos revisados: 30 de noviembre de 2026.</strong></p>\n"
      }
    ],
    "headings": [
      {
        "id": "reembolso-parcial-y-cancelacion-total",
        "title": "Reembolso parcial y cancelación total"
      },
      {
        "id": "que-costes-pueden-reducirse-y-cuales-revisar",
        "title": "Qué costes pueden reducirse y cuáles revisar"
      },
      {
        "id": "como-pedir-una-liquidacion-que-se-pueda-comparar",
        "title": "Cómo pedir una liquidación que se pueda comparar"
      },
      {
        "id": "un-ejemplo-conceptual-de-comparacion",
        "title": "Un ejemplo conceptual de comparación"
      },
      {
        "id": "ahorro-disponible-o-devolucion-de-deuda",
        "title": "Ahorro disponible o devolución de deuda"
      },
      {
        "id": "la-calculadora-y-sus-limites",
        "title": "La calculadora y sus límites"
      },
      {
        "id": "pasos-antes-de-cancelar-o-amortizar",
        "title": "Pasos antes de cancelar o amortizar"
      }
    ],
    "faqs": [
      {
        "question": "¿Puedo devolver un préstamo personal antes de tiempo?",
        "answer": "En los créditos al consumo sujetos a su normativa existe el derecho al reembolso anticipado total o parcial. Comprueba el tipo de contrato, sus condiciones y cualquier excepción aplicable."
      },
      {
        "question": "¿La amortización anticipada siempre tiene una comisión?",
        "answer": "No necesariamente. Puede existir una compensación en ciertos casos, dentro de los límites legales aplicables al contrato y según sus condiciones. Solicita a la entidad el desglose por escrito."
      },
      {
        "question": "¿Qué ocurre con los intereses futuros al amortizar?",
        "answer": "El reembolso anticipado puede dar derecho a una reducción del coste total del crédito por el periodo que deja de transcurrir. La entidad debe calcular el importe de acuerdo con el contrato y las normas aplicables."
      },
      {
        "question": "¿La calculadora de CuentaClara estima una cancelación anticipada?",
        "answer": "No. La calculadora compara cuota y coste del préstamo según sus entradas, pero no incorpora un pago extraordinario ni calcula el saldo de cancelación de una entidad."
      }
    ],
    "relatedCalculators": [
      {
        "label": "Calculadora de préstamo personal",
        "url": "/calculadora-prestamo-personal/"
      }
    ],
    "sources": [
      {
        "label": "Banco de España: amortización anticipada de un crédito al consumo",
        "url": "https://clientebancario.bde.es/pcb/es/blog/amortizacion-anticipada-de-un-credito-al-consumo-que-derechos-te-asisten.html"
      },
      {
        "label": "BOE: Ley 16/2011, de contratos de crédito al consumo",
        "url": "https://www.boe.es/buscar/act.php?id=BOE-A-2011-10970"
      },
      {
        "label": "Banco de España: TIN, TAE y coste de los préstamos",
        "url": "https://clientebancario.bde.es/pcb/es/menu-horizontal/productosservici/financiacion/prestamos-personales/guia-textual/antes-de-contratar/TAE.html"
      }
    ]
  },
  {
    "slug": "amortizar-hipoteca-reducir-cuota-o-plazo",
    "title": "Amortizar antes una hipoteca: ¿reducir cuota o acortar el plazo?",
    "summary": "Compara qué cambia al devolver capital antes de tiempo y qué revisar antes de elegir entre pagar menos al mes o terminar antes.",
    "author": "Mario Galindo",
    "publishedAt": "30 de noviembre de 2026",
    "updatedAt": "30 de noviembre de 2026",
    "publishedAtIso": "2026-11-30",
    "updatedAtIso": "2026-11-30",
    "leadHtml": "<p>Amortizar anticipadamente una hipoteca significa devolver parte del capital antes de las fechas previstas en el calendario del préstamo. Tras una amortización parcial, algunas entidades permiten aplicar el pago a reducir la cuota mensual o a acortar el plazo pendiente; la opción disponible y la forma de tramitarla dependen del contrato. Una no es mejor para todas las personas: una reduce más la obligación mensual, mientras que la otra suele mantener el esfuerzo de pago y terminar antes.</p>\n<blockquote>\n<p><strong>Estimación orientativa:</strong> el resultado depende de las condiciones de tu contrato, del tipo y de la fecha exacta del pago. Esta guía no recomienda una decisión individual.</p>\n</blockquote>\n",
    "sections": [
      {
        "id": "que-ocurre-cuando-devuelves-capital-antes-de-tiempo",
        "title": "Qué ocurre cuando devuelves capital antes de tiempo",
        "html": "<p>En cada cuota ordinaria se pagan intereses sobre el capital pendiente y se devuelve una parte de ese capital. Si haces un pago extraordinario, el saldo de deuda baja antes de lo previsto. Desde ese momento, los intereses futuros se calculan sobre un saldo menor, según el calendario y las condiciones de la hipoteca.</p>\n<p>El efecto no equivale a restar directamente el importe extraordinario del total de intereses que aparece en una oferta. El banco debe rehacer el cuadro teniendo en cuenta la fecha efectiva del abono, el capital pendiente, el tipo aplicable, el plazo que queda, la modalidad de amortización y cualquier compensación que corresponda. Si el interés puede revisarse, la trayectoria futura tampoco es necesariamente constante.</p>\n<p>Una <strong>amortización parcial</strong> devuelve solo una parte del saldo. Una <strong>cancelación total</strong> liquida todo el capital pendiente, además de los importes que procedan en la fecha de pago. Si se cancela totalmente, confirma también qué trámites hacen falta para dejar constancia registral de la extinción de la garantía, si corresponde. Una cifra aproximada obtenida con una calculadora no sustituye la liquidación de la entidad.</p>\n"
      },
      {
        "id": "reducir-cuota-mas-margen-en-el-presupuesto-mensual",
        "title": "Reducir cuota: más margen en el presupuesto mensual",
        "html": "<p>Si el pago extraordinario se usa para reducir la cuota, la deuda baja, pero se conserva aproximadamente la fecha de finalización prevista, salvo otras modificaciones contractuales. Al repartir el saldo restante en cuotas similares durante el plazo que queda, el pago mensual puede disminuir.</p>\n<p>Esta alternativa puede ser relevante si tu prioridad es liberar parte del ingreso mensual, mejorar tu margen ante gastos variables o reducir el riesgo de que la cuota resulte difícil de sostener. El efecto exacto dependerá de cuánto amortices, del saldo, del tiempo restante y del tipo aplicado. Si la hipoteca es variable, una futura revisión del interés puede cambiar la cuota incluso después del recálculo.</p>\n<p>Pagar menos cada mes no significa que la operación deje de tener coste ni garantiza que el presupuesto total mejore en todas las circunstancias. Considera el ahorro de intereses futuro, la posible compensación, el dinero que dejas de tener disponible y otras obligaciones económicas. Si la cuota ya es cómoda, quizá valore más el ahorro total; si está ajustada, la liquidez mensual puede tener mayor importancia para tu planificación.</p>\n"
      },
      {
        "id": "acortar-el-plazo-terminar-antes",
        "title": "Acortar el plazo: terminar antes",
        "html": "<p>Si se mantiene una cuota parecida y se reduce el número de pagos pendientes, la hipoteca puede terminar antes. En un préstamo con un tipo constante, un calendario que conserva una cuota más alta sobre un saldo reducido suele generar menos intereses futuros que otro que extiende el pago durante más tiempo. No obstante, la ventaja neta se calcula después de tener en cuenta el coste de amortizar y las condiciones concretas.</p>\n<p>Acortar el plazo mantiene una obligación mensual más alta que reducir la cuota. Antes de elegirlo, comprueba que podrás seguir atendiendo esa cuota si disminuyen tus ingresos o aparecen otros gastos. El ahorro de intereses teórico no compensa automáticamente el riesgo de quedarte sin margen o sin ahorros accesibles.</p>\n<p>El plazo más corto también puede modificar cómo distribuyes tus metas: ahorro para emergencias, gastos familiares, reformas u otras deudas. No existe una regla universal que indique que todo excedente deba dirigirse a la hipoteca. Si mantienes otros préstamos con costes mayores, compara sus condiciones con las de la hipoteca y calcula el impacto completo, sin asumir que una prioridad es siempre la adecuada.</p>\n"
      },
      {
        "id": "como-comparar-las-dos-opciones-sin-mezclar-supuestos",
        "title": "Cómo comparar las dos opciones sin mezclar supuestos",
        "html": "<p>Pide a la entidad dos simulaciones para la misma fecha y el mismo importe de amortización. Comprueba que ambas incluyen el saldo pendiente en esa fecha, el interés aplicable, el coste o compensación por reembolso, la cuota nueva, la fecha final y el total de intereses futuros. Si hay comisiones o bonificaciones que cambian al amortizar, pide que se expliquen de manera separada.</p>\n<table>\n<thead>\n<tr>\n<th>Dato que comparar</th>\n<th>Reducir cuota</th>\n<th>Acortar plazo</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>Capital amortizado</td>\n<td>El mismo en ambas simulaciones</td>\n<td>El mismo en ambas simulaciones</td>\n</tr>\n<tr>\n<td>Cuota mensual posterior</td>\n<td>Disminuye, según el nuevo cuadro</td>\n<td>Se mantiene cercana a la previa, según contrato</td>\n</tr>\n<tr>\n<td>Fecha de fin</td>\n<td>Normalmente se conserva el plazo restante</td>\n<td>Se adelanta</td>\n</tr>\n<tr>\n<td>Prioridad que puede atender</td>\n<td>Reducir obligación mensual</td>\n<td>Terminar antes y reducir pagos futuros</td>\n</tr>\n<tr>\n<td>Riesgo presupuestario a vigilar</td>\n<td>Que la reducción sea menor de lo esperado</td>\n<td>Mantener una cuota alta con menos liquidez</td>\n</tr>\n</tbody></table>\n<p>La tabla describe la dirección general, no asegura una cifra. Pide el importe exacto que se aplicará a capital y el total adeudado en cada opción. Distingue los intereses ya pagados —que no se recuperan por amortizar hoy— de los intereses futuros que podrían dejar de generarse. Revisa si la entidad requiere una solicitud formal, un importe mínimo, una fecha concreta o una cuenta de cargo determinada.</p>\n<p>Para que la comparación sea válida, no cambies al mismo tiempo el capital amortizado, el tipo supuesto, el día de pago y las condiciones de la hipoteca. Si la entidad ofrece una novación u otro producto, evalúa esa propuesta como una operación distinta y revisa sus costes, requisitos y consecuencias.</p>\n"
      },
      {
        "id": "comisiones-y-condiciones-legales",
        "title": "Comisiones y condiciones legales",
        "html": "<p>El derecho a devolver total o parcialmente una hipoteca y la compensación que puede cobrar la entidad dependen de la legislación aplicable y de lo acordado en el contrato. La regulación varía según la fecha de firma o de ciertas modificaciones, y puede distinguir entre préstamos a tipo fijo o variable y entre amortización parcial o total. También pueden existir límites legales máximos y requisitos para que se aplique una compensación.</p>\n<p>Por eso, no uses un porcentaje encontrado en un artículo genérico como si fuera la comisión de tu hipoteca. Revisa la escritura y la información precontractual, y solicita a la entidad una liquidación por escrito para la fecha en que quieres pagar. Comprueba si la cantidad es una comisión, una compensación por pérdida financiera u otro concepto, y qué norma y cláusula justifican el importe.</p>\n<p>Si hubo una subrogación, novación o cambio de condiciones, confirma qué fecha y régimen se consideran para el cálculo. La página del Banco de España enlazada en las fuentes describe los escenarios y remite a la regulación correspondiente; la Ley 5/2019 puede no ser el único texto relevante para contratos anteriores o situaciones específicas.</p>\n"
      },
      {
        "id": "no-confundas-el-ahorro-con-la-liquidez",
        "title": "No confundas el ahorro con la liquidez",
        "html": "<p>Un pago extraordinario reduce el dinero disponible fuera de la vivienda. Una vez amortizado, normalmente no se puede recuperar ese efectivo sin pedir financiación adicional o vender el inmueble. Antes de decidir, revisa cuánto ahorro líquido conservarías y qué gastos previsibles tendrás durante los próximos meses.</p>\n<p>También conviene revisar otros compromisos: tarjetas, préstamos, recibos anuales, gastos de cuidado, reparaciones y cambios de ingresos. Comparar solo el interés hipotecario con una rentabilidad esperada de otra alternativa puede llevar a conclusiones engañosas, porque no necesariamente tienen el mismo riesgo, disponibilidad, impuestos ni costes. No supongas que una rentabilidad futura está garantizada.</p>\n<p>Una comparación personal puede usar tres escenarios: conservar el dinero, amortizar reduciendo cuota y amortizar acortando plazo. En cada uno, anota el saldo líquido restante, el pago mensual, el plazo, la compensación y los intereses futuros estimados. La tabla ayuda a visualizar intercambios, no a decidir por sí sola cuál encaja con tus prioridades.</p>\n"
      },
      {
        "id": "lista-de-comprobacion-antes-de-enviar-el-pago",
        "title": "Lista de comprobación antes de enviar el pago",
        "html": "<ul>\n<li><strong>Solicita la liquidación:</strong> pide el capital pendiente y el importe exacto de cancelación o amortización para una fecha concreta.</li>\n<li><strong>Pide ambas opciones:</strong> compara reducción de cuota y de plazo usando la misma cantidad y el mismo día de abono.</li>\n<li><strong>Verifica costes:</strong> revisa contrato, fecha de firma, tipo, comisiones y posibles compensaciones.</li>\n<li><strong>Confirma el trámite:</strong> pregunta cómo notificar el pago, si existe importe mínimo y cuándo se aplicará al saldo.</li>\n<li><strong>Revisa tu colchón:</strong> calcula qué ahorro disponible conservarás después de amortizar.</li>\n<li><strong>Guarda documentos:</strong> conserva la solicitud, el justificante del pago y el nuevo cuadro de amortización.</li>\n</ul>\n<p>La <a href=\"/calculadora-hipoteca/\">calculadora de hipoteca</a> permite estimar cuotas en un escenario básico, pero no modela un pago extraordinario ni la elección entre bajar la cuota o acortar el plazo. Para una decisión concreta, utiliza las simulaciones de la entidad y comprueba que las condiciones están actualizadas. Si tienes dudas sobre la cláusula o la liquidación, solicita una explicación formal antes de autorizar el pago.</p>\n<h3>Sobre el autor</h3>\n<blockquote>\n<p><strong>Sobre el autor:</strong> CuentaClara es un proyecto de Mario Galindo, que vive en Murcia, España. Para contactar, proponer una corrección o enviar una sugerencia, escribe a <a href=\"mailto:cuentaclaracalc@gmail.com\">cuentaclaracalc@gmail.com</a>.</p>\n</blockquote>\n<p><strong>Datos revisados: 30 de noviembre de 2026.</strong></p>\n"
      }
    ],
    "headings": [
      {
        "id": "que-ocurre-cuando-devuelves-capital-antes-de-tiempo",
        "title": "Qué ocurre cuando devuelves capital antes de tiempo"
      },
      {
        "id": "reducir-cuota-mas-margen-en-el-presupuesto-mensual",
        "title": "Reducir cuota: más margen en el presupuesto mensual"
      },
      {
        "id": "acortar-el-plazo-terminar-antes",
        "title": "Acortar el plazo: terminar antes"
      },
      {
        "id": "como-comparar-las-dos-opciones-sin-mezclar-supuestos",
        "title": "Cómo comparar las dos opciones sin mezclar supuestos"
      },
      {
        "id": "comisiones-y-condiciones-legales",
        "title": "Comisiones y condiciones legales"
      },
      {
        "id": "no-confundas-el-ahorro-con-la-liquidez",
        "title": "No confundas el ahorro con la liquidez"
      },
      {
        "id": "lista-de-comprobacion-antes-de-enviar-el-pago",
        "title": "Lista de comprobación antes de enviar el pago"
      }
    ],
    "faqs": [
      {
        "question": "¿Reducir el plazo siempre ahorra más intereses?",
        "answer": "Si se amortiza el mismo capital en la misma fecha y se mantienen iguales el tipo y las demás condiciones, acortar el plazo suele reducir más los intereses futuros que bajar la cuota. El resultado real depende del contrato, de posibles compensaciones y del calendario."
      },
      {
        "question": "¿Se puede elegir entre reducir cuota y reducir plazo?",
        "answer": "Depende de las condiciones del préstamo y del procedimiento de la entidad. Solicita por escrito las alternativas disponibles y el nuevo cuadro de amortización antes de dar instrucciones."
      },
      {
        "question": "¿Hay comisión por amortizar anticipadamente?",
        "answer": "Puede existir una compensación dentro de los límites legales aplicables al contrato. La fecha de firma, el tipo de interés, las condiciones pactadas y las normas transitorias pueden cambiar el tratamiento."
      },
      {
        "question": "¿La calculadora de hipoteca de CuentaClara calcula una amortización parcial?",
        "answer": "No. Calcula un escenario de cuota hipotecaria con sus parámetros básicos, pero no incorpora pagos extraordinarios ni recalcula automáticamente el plazo o la cuota tras una amortización parcial."
      }
    ],
    "relatedCalculators": [
      {
        "label": "Calculadora de hipoteca",
        "url": "/calculadora-hipoteca/"
      }
    ],
    "sources": [
      {
        "label": "Banco de España: compensación por reembolso o amortización anticipada de una hipoteca",
        "url": "https://clientebancario.bde.es/pcb/es/menu-horizontal/podemosayudarte/comisiones/comisionesproductosbancarios/compensacion-o-comision-por-reembolso-o-amortizacion-anticipada-total-o-parcial.html"
      },
      {
        "label": "Finanzas para Todos: qué es la amortización anticipada de un préstamo",
        "url": "https://www.finanzasparatodos.es/que-es-la-amortizacion-anticipada-de-un-prestamo"
      },
      {
        "label": "BOE: Ley 5/2019, reguladora de los contratos de crédito inmobiliario",
        "url": "https://www.boe.es/buscar/act.php?id=BOE-A-2019-3814"
      }
    ]
  },
  {
    "slug": "calcular-pension-jubilacion-que-datos-revisar",
    "title": "Cómo estimar tu pensión de jubilación: edad, cotización y bases",
    "summary": "Entiende qué datos influyen en una estimación de pensión y cómo contrastarla con el simulador oficial de la Seguridad Social.",
    "author": "Mario Galindo",
    "publishedAt": "30 de noviembre de 2026",
    "updatedAt": "30 de noviembre de 2026",
    "publishedAtIso": "2026-11-30",
    "updatedAtIso": "2026-11-30",
    "leadHtml": "<p>Estimar una pensión de jubilación requiere más que multiplicar los años trabajados por una cantidad fija. El cálculo depende de la edad a la que se acceda a la jubilación, del historial de cotización, de las bases registradas y de las reglas que se apliquen a cada situación. Una calculadora puede ayudar a explorar un escenario, pero no sustituye la consulta del expediente ni la resolución oficial.</p>\n<blockquote>\n<p><strong>Importante:</strong> esta guía ofrece información general. La normativa y las circunstancias personales pueden cambiar el resultado; confirma los datos y la estimación en los servicios de la Seguridad Social.</p>\n</blockquote>\n",
    "sections": [
      {
        "id": "los-datos-principales-que-conviene-reunir",
        "title": "Los datos principales que conviene reunir",
        "html": "<p>Antes de introducir cifras, consulta tu <strong>vida laboral</strong> y verifica los periodos que aparecen. Revisa fechas de alta y baja, periodos cotizados y posibles lagunas o interrupciones. El número de años que recuerdas haber trabajado no siempre coincide exactamente con los periodos reconocidos en los registros, y una diferencia puede alterar la proyección.</p>\n<p>Comprueba también las <strong>bases de cotización</strong> que constan para cada periodo relevante. La base no es necesariamente igual al salario neto que recibías; depende del sistema de cotización y de las reglas que se aplicaban en cada momento. Si has trabajado por cuenta ajena y por cuenta propia, cambiado de régimen o tenido periodos en otros países, puede haber datos o reglas adicionales que deban revisarse.</p>\n<p>Anota la <strong>edad actual</strong> y las posibles fechas de jubilación que quieras comparar. No te limites a elegir una fecha sin comprobar si sería ordinaria, anticipada o demorada, ya que cada modalidad puede estar sujeta a condiciones y ajustes distintos. Los requisitos pueden cambiar con el calendario normativo, así que una tabla antigua no siempre describe la situación aplicable al año previsto.</p>\n<p>Por último, reúne información sobre circunstancias que podrían afectar a la prestación: periodos de cuidado, discapacidad, trabajo en actividades con reglas específicas, compatibilidad con otras prestaciones u otros elementos que figuren en tu expediente. No intentes traducir cada situación a una fórmula por tu cuenta; identifica el dato y consulta cómo se trata oficialmente.</p>\n"
      },
      {
        "id": "por-que-importan-tanto-el-historial-como-la-fecha",
        "title": "Por qué importan tanto el historial como la fecha",
        "html": "<p>Una estimación proyecta una trayectoria a partir de los datos disponibles y de supuestos sobre lo que ocurrirá hasta la jubilación. Si falta un periodo, una base es incorrecta o se introduce una edad distinta, el resultado puede cambiar. Por eso, la primera tarea es comprobar la calidad de los datos, no buscar una cifra final que parezca exacta.</p>\n<p>La fecha de jubilación también influye porque puede cambiar el número de años cotizados, la edad alcanzada y la regla que determina el acceso o la cuantía. Si comparas dos fechas, conserva los mismos supuestos sobre empleo e ingresos y cambia únicamente la fecha. Después, haz otra comparación con hipótesis distintas de cotización futura. Así podrás ver qué parte de la diferencia procede de cada supuesto.</p>\n<p>No proyectes automáticamente tu salario actual sobre todos los años que faltan. La carrera laboral puede incluir cambios de sueldo, periodos sin cotización o cambios de régimen. Una calculadora sencilla suele trabajar con datos agregados y no reconstruye cada evento de tu vida laboral; para una estimación detallada, el simulador oficial puede incorporar información personal de los registros disponibles.</p>\n"
      },
      {
        "id": "como-usar-una-estimacion-sin-sobreinterpretarla",
        "title": "Cómo usar una estimación sin sobreinterpretarla",
        "html": "<p>Una estimación responde a una pregunta condicional: “si los datos y supuestos introducidos fueran correctos, ¿qué importe aproximado resultaría bajo el modelo?”. No garantiza que el importe se conceda, que la normativa futura permanezca igual ni que tu trayectoria laboral se mantenga idéntica.</p>\n<p>Lee las unidades y el periodo del resultado. Comprueba si la cifra se presenta como mensual o anual, bruta o neta, y si corresponde a una fecha específica. No compares dos resultados si uno incluye una hipótesis de cotización futura distinta o se calcula con reglas de otro ejercicio. Si la herramienta no lo aclara, considera que esa limitación debe verificarse antes de tomar decisiones.</p>\n<p>La <a href=\"/calculadora-pension/\">calculadora de pensión</a> permite introducir edad, años cotizados y una base media para obtener una referencia simplificada. Al resumir el historial en pocos datos, no sustituye el cálculo de la Seguridad Social ni incorpora todas las situaciones especiales. Úsala para explorar cómo cambia el resultado al modificar una entrada, no como una notificación oficial sobre derechos adquiridos.</p>\n<p>El simulador oficial de la Seguridad Social es el mejor punto de partida para contrastar una proyección individual, ya que puede apoyarse en la información disponible en los registros y permite explorar fechas futuras. Aun así, revisa los datos que aparecen, corrige errores por los canales establecidos y lee las advertencias del propio servicio. Una herramienta oficial tampoco puede anticipar todas las circunstancias futuras ni reemplaza la resolución administrativa.</p>\n"
      },
      {
        "id": "una-forma-ordenada-de-comparar-escenarios",
        "title": "Una forma ordenada de comparar escenarios",
        "html": "<p>Empieza por guardar un <strong>escenario base</strong>: fecha en que realizas la consulta, edad, años y bases que has verificado, fecha de jubilación proyectada y resultado. Anota cualquier dato supuesto en lugar de confirmado. Esta separación evita confundir el expediente actual con una proyección.</p>\n<p>Después, prepara escenarios alternativos que respondan a una pregunta concreta. Por ejemplo, puedes comparar dos fechas de jubilación o modificar un supuesto de continuidad laboral. Cambia una variable por vez y conserva el resto. Si cambias a la vez la fecha, la base futura y los años cotizados, no podrás identificar qué cambio explica la diferencia observada.</p>\n<table>\n<thead>\n<tr>\n<th>Escenario</th>\n<th>Datos que mantener</th>\n<th>Dato que variar</th>\n<th>Qué observar</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>Base</td>\n<td>Historial consultado y supuestos actuales</td>\n<td>Ninguno</td>\n<td>Punto de referencia y fecha</td>\n</tr>\n<tr>\n<td>Otra fecha</td>\n<td>Mismos datos actuales</td>\n<td>Fecha estimada de jubilación</td>\n<td>Diferencia de edad y periodo cotizado</td>\n</tr>\n<tr>\n<td>Otra continuidad laboral</td>\n<td>Misma fecha y bases registradas</td>\n<td>Supuesto sobre cotización futura</td>\n<td>Sensibilidad a los años o bases futuros</td>\n</tr>\n<tr>\n<td>Datos corregidos</td>\n<td>Fecha y supuestos iguales</td>\n<td>Periodos o bases rectificados</td>\n<td>Efecto de la corrección del historial</td>\n</tr>\n</tbody></table>\n<p>Los escenarios deben ser plausibles y estar claramente etiquetados. No elijas solo el resultado más alto ni presentes la hipótesis favorable como un ingreso asegurado. Si necesitas tomar una decisión laboral, fiscal o familiar con impacto importante, consulta la información oficial y, cuando proceda, a un profesional que pueda revisar tu expediente y circunstancias.</p>\n"
      },
      {
        "id": "como-verificar-una-discrepancia-en-el-historial",
        "title": "Cómo verificar una discrepancia en el historial",
        "html": "<p>Si la vida laboral o las bases que muestra el servicio no coinciden con tus documentos, recopila contratos, nóminas, certificados de empresa, recibos de cotización y cualquier justificante relacionado con los periodos discutidos. Comprueba primero si el dato está desactualizado o si estás mirando una fuente distinta a la que alimenta la simulación.</p>\n<p>Usa los canales oficiales para solicitar una rectificación o información. Evita enviar documentos personales a sitios no oficiales solo para obtener una segunda estimación. Una diferencia entre una herramienta privada y el simulador oficial no demuestra por sí sola que uno de los dos esté equivocado: pueden usar entradas, supuestos, fechas de corte y modelos distintos.</p>\n<p>También puede haber periodos con reglas particulares o información pendiente de incorporar. Si el historial es complejo —por ejemplo, varios regímenes, periodos fuera de España o situaciones protegidas—, consulta cómo se computan en tu caso antes de sacar conclusiones de una cifra simplificada. Conserva la respuesta y la fecha de consulta para poder actualizarla después.</p>\n"
      },
      {
        "id": "de-importe-bruto-a-planificacion-mensual",
        "title": "De importe bruto a planificación mensual",
        "html": "<p>La cuantía estimada puede no ser lo mismo que el dinero neto que recibirías. El tratamiento fiscal, las retenciones, las pagas y otros ingresos dependen de la situación personal y de las normas aplicables. No restes una retención genérica para convertir automáticamente una estimación bruta en importe disponible.</p>\n<p>Para construir un presupuesto de jubilación, enumera los gastos que prevés, otros ingresos y ahorros accesibles, además de la pensión estimada. Considera que algunos gastos pueden bajar y otros subir, y que los precios cambian. Una cifra mensual aislada no describe todas las necesidades de ingresos ni el coste de vida futuro.</p>\n<p>Si haces proyecciones a muchos años, indica cuándo se calcularon y qué importes están expresados en euros actuales o futuros. No confundas un importe nominal futuro con su poder adquisitivo presente. Una estimación de pensión no es una rentabilidad de inversión ni debe interpretarse como una promesa de que conservará el mismo valor real.</p>\n"
      },
      {
        "id": "lista-de-comprobacion-antes-de-dar-por-buena-una-cifra",
        "title": "Lista de comprobación antes de dar por buena una cifra",
        "html": "<ul>\n<li><strong>Historial:</strong> comprueba periodos cotizados y bases en los registros oficiales.</li>\n<li><strong>Fecha:</strong> identifica el año y la modalidad de jubilación que estás simulando.</li>\n<li><strong>Supuestos futuros:</strong> separa lo ya registrado de lo que estás proyectando.</li>\n<li><strong>Unidad:</strong> confirma si el importe es mensual o anual, bruto o neto, y la fecha a la que se refiere.</li>\n<li><strong>Escenarios:</strong> cambia una entrada cada vez y anota los resultados con su fecha.</li>\n<li><strong>Fuente:</strong> contrasta la estimación con el simulador y la información oficial de la Seguridad Social.</li>\n</ul>\n<p>La pensión que finalmente se reconozca dependerá de los datos acreditados, las reglas vigentes y la resolución correspondiente. Vuelve a simular cuando haya cambios en tu carrera de cotización, cuando corrijas información o cuando se actualice la normativa. Para una previsión individual, la herramienta oficial y el expediente personal son referencias más adecuadas que una fórmula general.</p>\n<h3>Sobre el autor</h3>\n<blockquote>\n<p><strong>Sobre el autor:</strong> CuentaClara es un proyecto de Mario Galindo, que vive en Murcia, España. Para contactar, proponer una corrección o enviar una sugerencia, escribe a <a href=\"mailto:cuentaclaracalc@gmail.com\">cuentaclaracalc@gmail.com</a>.</p>\n</blockquote>\n<p><strong>Datos revisados: 30 de noviembre de 2026.</strong></p>\n"
      }
    ],
    "headings": [
      {
        "id": "los-datos-principales-que-conviene-reunir",
        "title": "Los datos principales que conviene reunir"
      },
      {
        "id": "por-que-importan-tanto-el-historial-como-la-fecha",
        "title": "Por qué importan tanto el historial como la fecha"
      },
      {
        "id": "como-usar-una-estimacion-sin-sobreinterpretarla",
        "title": "Cómo usar una estimación sin sobreinterpretarla"
      },
      {
        "id": "una-forma-ordenada-de-comparar-escenarios",
        "title": "Una forma ordenada de comparar escenarios"
      },
      {
        "id": "como-verificar-una-discrepancia-en-el-historial",
        "title": "Cómo verificar una discrepancia en el historial"
      },
      {
        "id": "de-importe-bruto-a-planificacion-mensual",
        "title": "De importe bruto a planificación mensual"
      },
      {
        "id": "lista-de-comprobacion-antes-de-dar-por-buena-una-cifra",
        "title": "Lista de comprobación antes de dar por buena una cifra"
      }
    ],
    "faqs": [
      {
        "question": "¿La pensión depende solo de los años cotizados?",
        "answer": "No. También pueden influir las bases de cotización, la edad de jubilación, el régimen aplicable y las reglas vigentes. La situación personal puede introducir otros factores."
      },
      {
        "question": "¿La calculadora de CuentaClara ofrece una cuantía oficial?",
        "answer": "No. Es una proyección orientativa basada en los datos introducidos. La resolución corresponde a la Seguridad Social después de comprobar el historial y aplicar la normativa vigente."
      },
      {
        "question": "¿Dónde puedo consultar mi historial y hacer una estimación oficial?",
        "answer": "La Seguridad Social ofrece un simulador de jubilación y servicios para consultar la información disponible. Accede a los servicios oficiales y comprueba que los periodos y bases reflejan tu trayectoria."
      },
      {
        "question": "¿Una estimación hecha hoy seguirá siendo válida dentro de varios años?",
        "answer": "No necesariamente. Pueden cambiar tu carrera de cotización, la fecha de jubilación, tus bases o la legislación. Conviene actualizar la simulación cuando cambie alguno de esos datos."
      }
    ],
    "relatedCalculators": [
      {
        "label": "Calculadora de pensión",
        "url": "/calculadora-pension/"
      }
    ],
    "sources": [
      {
        "label": "Seguridad Social: simulador de pensión de jubilación",
        "url": "https://prestaciones.seg-social.es/simulador-servicio/simulador-pension-jubilacion.html"
      },
      {
        "label": "BOE: texto refundido de la Ley General de la Seguridad Social",
        "url": "https://www.boe.es/buscar/act.php?id=BOE-A-2015-11724"
      },
      {
        "label": "Seguridad Social: pensiones y prestaciones",
        "url": "https://www.seg-social.es/wps/portal/wss/internet/Trabajadores/PrestacionesPensionesTrabajadores"
      }
    ]
  },
  {
    "slug": "gastos-comprar-vivienda-ahorro-inicial",
    "title": "Cuánto dinero necesitas para comprar una vivienda: entrada y gastos",
    "summary": "Separa la parte no financiada del precio, los impuestos y los gastos de compra para calcular cuánto ahorro inicial necesitarías.",
    "author": "Mario Galindo",
    "publishedAt": "30 de noviembre de 2026",
    "updatedAt": "30 de noviembre de 2026",
    "publishedAtIso": "2026-11-30",
    "updatedAtIso": "2026-11-30",
    "leadHtml": "<p>El ahorro inicial para comprar una vivienda no es solo la diferencia entre el precio y la hipoteca. También hay que reservar dinero para los impuestos y gastos propios de la compraventa, además de conservar un margen para los primeros gastos de la vivienda. El total cambia según el inmueble, la comunidad autónoma, las condiciones del préstamo y la situación de cada comprador; por eso conviene hacer una lista por conceptos, en vez de aplicar un porcentaje universal.</p>\n<blockquote>\n<p><strong>Orientación general:</strong> los importes y requisitos deben comprobarse para la vivienda y la operación concretas. Esta guía no es una oferta hipotecaria ni asesoramiento financiero o fiscal.</p>\n</blockquote>\n",
    "sections": [
      {
        "id": "cuatro-partidas-para-calcular-el-ahorro-inicial",
        "title": "Cuatro partidas para calcular el ahorro inicial",
        "html": "<p>Empieza por anotar el precio acordado y el dinero que podrías destinar a la compra. Después, separa cuatro partidas: la parte del precio que no cubriría la financiación, los impuestos de la compraventa, los gastos asociados a esa compraventa y los costes de preparación y mudanza. No todas se pagan el mismo día ni a la misma persona, pero todas pueden afectar al dinero que necesitas tener disponible.</p>\n<p>La <strong>parte no financiada</strong> es la diferencia entre el precio y el importe del préstamo que realmente te conceda el banco. No des por hecho que la entidad financiará un porcentaje concreto: su oferta puede depender de la tasación, tus ingresos, otras deudas, la estabilidad de tus ingresos y sus propios criterios. Una simulación con el 80 % puede servir para empezar, pero no sustituye una oferta ni una evaluación de solvencia.</p>\n<p>Los <strong>impuestos de compraventa</strong> dependen, entre otros factores, de si compras una vivienda nueva o usada y de la comunidad autónoma. En términos generales, la entrega de vivienda nueva puede estar sujeta a IVA y a otros tributos aplicables; la transmisión de vivienda usada suele tributar por ITP. Hay tipos, reducciones y bonificaciones que pueden variar, y su aplicación puede depender de condiciones personales o del inmueble.</p>\n<p>Los <strong>gastos de compraventa</strong> pueden incluir actuaciones notariales, registrales o de gestoría relacionadas con la escritura de compraventa. La asignación de algunos costes puede depender de la ley, del contrato y de los servicios que se soliciten. No los confundas con los gastos de formalización del préstamo hipotecario, que tienen un reparto regulado específico.</p>\n<p>Por último, reserva una partida de <strong>puesta en marcha</strong>: mudanza, suministros, posibles reparaciones, mobiliario imprescindible y cuotas o pagos iniciales asociados a la vivienda. No siempre son gastos de escritura, pero pueden llegar justo después de la compra. Si agotas todos tus ahorros en la firma, una avería o un gasto imprevisto podría tensionar el presupuesto.</p>\n"
      },
      {
        "id": "vivienda-nueva-y-vivienda-usada-no-mezcles-sus-impuestos",
        "title": "Vivienda nueva y vivienda usada: no mezcles sus impuestos",
        "html": "<p>En una vivienda nueva adquirida directamente al promotor, la operación puede estar sujeta al IVA correspondiente y a otros impuestos relacionados con la escritura. La factura y la documentación de la operación deben dejar claro qué conceptos se aplican. Para el tipo vigente, las posibles particularidades y el tratamiento de la operación, consulta la información oficial y pide a la parte vendedora el desglose por escrito.</p>\n<p>En una vivienda usada, normalmente se analiza el ITP, cuya regulación y tipos dependen de la comunidad autónoma competente. No basta con copiar el porcentaje de otra región o de una compra anterior. Algunas comunidades establecen tipos reducidos o bonificaciones con requisitos; por ejemplo, pueden depender de edad, discapacidad, familia, valor del inmueble o destino como vivienda habitual. No presupongas que una ventaja se aplica automáticamente: revisa sus condiciones y plazos.</p>\n<p>La clasificación de la vivienda como nueva o usada y quién transmite el inmueble puede cambiar el tratamiento fiscal. También puede haber excepciones o situaciones particulares. Si hay dudas, pide la documentación de la operación y contrasta el caso con la administración tributaria competente o un profesional cualificado antes de firmar o presentar una autoliquidación.</p>\n<p>Un error de presupuesto frecuente es incluir en una sola cifra “los impuestos” sin anotar cuál se aplica, sobre qué base se calcula ni qué fuente confirma el tipo. Para evitarlo, crea una fila por impuesto, registra el porcentaje o importe que has verificado, indica la fecha de consulta y guarda el enlace oficial. Si todavía no sabes el dato, déjalo como pendiente y trabaja con varios escenarios provisionales claramente identificados.</p>\n"
      },
      {
        "id": "compraventa-e-hipoteca-son-operaciones-distintas",
        "title": "Compraventa e hipoteca son operaciones distintas",
        "html": "<p>La compraventa documenta la transmisión de la vivienda. La hipoteca formaliza el préstamo y la garantía que se constituye sobre el inmueble. Aunque se firmen en fechas cercanas y ante notario, sus costes no deben mezclarse en una única categoría: el reparto legal de los gastos de constituir un préstamo hipotecario no asigna automáticamente todos los gastos de compraventa a una misma parte.</p>\n<p>Para préstamos sujetos a la Ley 5/2019, el Banco de España explica que la entidad asume los gastos de gestoría, registro, impuestos y notaría de la escritura del préstamo hipotecario. La persona prestataria paga la tasación y las copias de la escritura que solicite. La comisión de apertura, si existe, debe revisarse en las condiciones de la oferta; no es un gasto de compraventa ni se debe contar dos veces si ya aparece incluida en otro cálculo.</p>\n<p>La tasación también es distinta de una valoración informal o de un precio anunciado. La entidad puede usarla para evaluar el riesgo y las condiciones de financiación. Si el préstamo solicitado es inferior al precio de compra, necesitarás cubrir esa diferencia además de los impuestos y gastos. Si la tasación es inferior a lo esperado, no des por supuesto que el banco prestará la cantidad que imaginabas.</p>\n<p>Antes de aceptar una oferta, lee la información precontractual, identifica qué servicios son obligatorios y cuáles son opcionales, y solicita el desglose de cada importe. Pregunta también si hay costes por productos vinculados o bonificaciones, cómo podrían cambiar las condiciones y qué pagos se devuelven si la operación no llega a formalizarse.</p>\n"
      },
      {
        "id": "ejemplo-de-presupuesto-sin-dar-por-hecho-un-porcentaje",
        "title": "Ejemplo de presupuesto sin dar por hecho un porcentaje",
        "html": "<p>Supongamos una vivienda con precio de <strong>200.000 €</strong> y una simulación inicial en la que el préstamo hipotético fuera de <strong>160.000 €</strong>. La diferencia de <strong>40.000 €</strong> representa la parte del precio que no cubriría ese préstamo. No significa que una entidad vaya a conceder exactamente 160.000 € ni que ese importe sea suficiente para cerrar la compra.</p>\n<p>A esa diferencia habría que añadir los impuestos y gastos de la compraventa que correspondan a la operación real. No se asigna aquí un porcentaje fijo porque el tributo, el tipo, la base aplicable y las circunstancias pueden variar. Después se añadirían los costes de formalización de la hipoteca que legalmente correspondan a la persona compradora, si los hubiera, y los gastos de mudanza o acondicionamiento que se quieran presupuestar.</p>\n<p>Una hoja de cálculo sencilla puede representarlo así:</p>\n<table>\n<thead>\n<tr>\n<th>Partida</th>\n<th>Cómo estimarla</th>\n<th>Estado</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>Parte del precio no financiada</td>\n<td>Precio de compra menos préstamo concedido</td>\n<td>Confirmar con oferta</td>\n</tr>\n<tr>\n<td>Impuesto de compraventa</td>\n<td>Según tipo de vivienda, base y normativa autonómica aplicable</td>\n<td>Verificar</td>\n</tr>\n<tr>\n<td>Notaría, registro y gestoría de compraventa</td>\n<td>Según operación, documentación y servicios solicitados</td>\n<td>Pedir desglose</td>\n</tr>\n<tr>\n<td>Tasación y costes del préstamo a cargo del cliente</td>\n<td>Según ley aplicable y oferta</td>\n<td>Confirmar</td>\n</tr>\n<tr>\n<td>Mudanza, suministros y primeros arreglos</td>\n<td>Presupuesto personal</td>\n<td>Estimar</td>\n</tr>\n<tr>\n<td>Reserva después de la compra</td>\n<td>Ahorro que no se destina a la firma</td>\n<td>Decidir</td>\n</tr>\n</tbody></table>\n<p>El total se obtiene sumando las partidas verificadas, no multiplicando el precio por una regla genérica. Si no tienes todavía una oferta hipotecaria o una liquidación fiscal estimada, utiliza intervalos y actualízalos cuando recibas cifras confirmadas. Así evitas presentar una simulación preliminar como si fuera el dinero definitivo necesario.</p>\n"
      },
      {
        "id": "como-hacer-un-presupuesto-util-antes-de-visitar-viviendas",
        "title": "Cómo hacer un presupuesto útil antes de visitar viviendas",
        "html": "<p>Primero, decide qué cantidad de ahorro no quieres comprometer. No se trata únicamente de demostrar que puedes llegar a la firma; también conviene considerar los gastos mensuales, otras deudas y un margen para imprevistos. La cifra disponible para la compra no tiene por qué coincidir con todos tus ahorros.</p>\n<p>Después, fija un precio máximo de búsqueda a partir de escenarios de financiación. Prueba más de un importe de préstamo y de cuota: la tasa de interés, el plazo y la parte financiada afectan al pago mensual y al coste total. La <a href=\"/calculadora-hipoteca/\">calculadora de hipoteca</a> permite explorar cuotas hipotéticas, pero no determina la concesión del préstamo, la TAE de una oferta ni los gastos de compra.</p>\n<p>Pide a la entidad una oferta completa y compara el coste total y sus condiciones, no solo el tipo de interés o la primera cuota. Comprueba si es fijo o variable, qué gastos y comisiones contempla, qué bonificaciones exige y qué ocurre si cambian tus circunstancias. Si se trata de un tipo variable, explora escenarios de subida para entender qué efecto tendría sobre tu presupuesto.</p>\n<p>Cuando conozcas el inmueble concreto, solicita los documentos relevantes y averigua qué obligaciones o cargas pueden afectarlo. Confirma la comunidad autónoma, la naturaleza nueva o usada de la vivienda y el impuesto que corresponde. Si dependes de una bonificación, verifica por escrito los requisitos, cómo se acredita y cuándo se aplica.</p>\n"
      },
      {
        "id": "lista-de-comprobacion-antes-de-cerrar-las-cuentas",
        "title": "Lista de comprobación antes de cerrar las cuentas",
        "html": "<ul>\n<li><strong>Precio y financiación:</strong> separa el precio acordado, la cantidad de préstamo realmente aprobada y el dinero que aportarías. No conviertas una hipótesis de porcentaje en una promesa de financiación.</li>\n<li><strong>Impuestos:</strong> identifica el tributo aplicable a la transmisión y consulta el tipo oficial de la comunidad autónoma. Guarda la fecha de consulta y comprueba los requisitos de cualquier reducción.</li>\n<li><strong>Escrituras:</strong> separa los gastos de compraventa de los de formalización hipotecaria. Pide presupuestos y pregunta quién presta cada servicio.</li>\n<li><strong>Oferta del préstamo:</strong> revisa la información precontractual, la comisión de apertura si existe, la tasación y cualquier condición o producto asociado.</li>\n<li><strong>Dinero posterior a la firma:</strong> calcula mudanza, suministros, reparaciones y una reserva. No uses automáticamente todos los ahorros como entrada.</li>\n</ul>\n<p>Las fuentes oficiales enlazadas al final sirven para comprobar conceptos generales; no sustituyen la revisión de la documentación de la compra concreta. Actualiza el presupuesto cuando cambien el precio, la oferta de financiación, el tipo impositivo o las condiciones de elegibilidad. Un presupuesto transparente deja visibles sus hipótesis y permite saber qué cifra está confirmada y cuál sigue siendo provisional.</p>\n<h3>Sobre el autor</h3>\n<blockquote>\n<p><strong>Sobre el autor:</strong> CuentaClara es un proyecto de Mario Galindo, que vive en Murcia, España. Para contactar, proponer una corrección o enviar una sugerencia, escribe a <a href=\"mailto:cuentaclaracalc@gmail.com\">cuentaclaracalc@gmail.com</a>.</p>\n</blockquote>\n<p><strong>Datos revisados: 30 de noviembre de 2026.</strong></p>\n"
      }
    ],
    "headings": [
      {
        "id": "cuatro-partidas-para-calcular-el-ahorro-inicial",
        "title": "Cuatro partidas para calcular el ahorro inicial"
      },
      {
        "id": "vivienda-nueva-y-vivienda-usada-no-mezcles-sus-impuestos",
        "title": "Vivienda nueva y vivienda usada: no mezcles sus impuestos"
      },
      {
        "id": "compraventa-e-hipoteca-son-operaciones-distintas",
        "title": "Compraventa e hipoteca son operaciones distintas"
      },
      {
        "id": "ejemplo-de-presupuesto-sin-dar-por-hecho-un-porcentaje",
        "title": "Ejemplo de presupuesto sin dar por hecho un porcentaje"
      },
      {
        "id": "como-hacer-un-presupuesto-util-antes-de-visitar-viviendas",
        "title": "Cómo hacer un presupuesto útil antes de visitar viviendas"
      },
      {
        "id": "lista-de-comprobacion-antes-de-cerrar-las-cuentas",
        "title": "Lista de comprobación antes de cerrar las cuentas"
      }
    ],
    "faqs": [
      {
        "question": "¿El banco siempre financia el 80 % del precio de compra?",
        "answer": "No. El porcentaje depende de la entidad, de la operación, de la tasación y de la solvencia de quien solicita la hipoteca. El 80 % es solo una hipótesis habitual para hacer una primera simulación, no una oferta ni un derecho."
      },
      {
        "question": "¿El ITP es igual en toda España?",
        "answer": "No. En las viviendas usadas, el tipo y las posibles bonificaciones dependen de la comunidad autónoma y de las circunstancias de la persona compradora. Comprueba la normativa y los requisitos oficiales aplicables a tu caso."
      },
      {
        "question": "¿Quién paga los gastos de formalizar la hipoteca?",
        "answer": "Para los préstamos sujetos a la Ley 5/2019, el banco asume notaría de la escritura del préstamo, registro, gestoría e impuestos de formalización; la persona prestataria paga la tasación y las copias que solicite. Esto no determina quién paga los gastos de la compraventa."
      },
      {
        "question": "¿La calculadora de hipoteca estima el ahorro inicial completo?",
        "answer": "No. Sirve para explorar la cuota de un préstamo hipotético. No calcula impuestos de compraventa, notaría, registro, mudanza, reformas ni otros gastos iniciales."
      }
    ],
    "relatedCalculators": [
      {
        "label": "Calculadora de hipoteca",
        "url": "/calculadora-hipoteca/"
      }
    ],
    "sources": [
      {
        "label": "Banco de España: gastos asociados a la hipoteca",
        "url": "https://clientebancario.bde.es/pcb/es/menu-horizontal/productosservici/financiacion/hipotecas/guia-textual/primerospasoscon/Gastos_asociados_a_la_hipoteca.html"
      },
      {
        "label": "Finanzas para Todos: Mi vivienda",
        "url": "https://www.finanzasparatodos.es/herramientas/mi-vivienda"
      },
      {
        "label": "Agencia Tributaria: IVA en la compra de vivienda nueva",
        "url": "https://sede.agenciatributaria.gob.es/Sede/iva/iva-operaciones-inmobiliarias/entrega-viviendas.html"
      }
    ]
  },
  {
    "slug": "rentabilidad-real-ahorro-inflacion-costes",
    "title": "Rentabilidad real del ahorro: inflación, impuestos y comisiones",
    "summary": "Aprende a distinguir el crecimiento nominal del poder adquisitivo y a comparar escenarios después de inflación y costes.",
    "author": "Mario Galindo",
    "publishedAt": "30 de noviembre de 2026",
    "updatedAt": "30 de noviembre de 2026",
    "publishedAtIso": "2026-11-30",
    "updatedAtIso": "2026-11-30",
    "leadHtml": "<p>Una cuenta puede mostrar más euros al final de un periodo y, aun así, esos euros comprar menos que al principio. Para comparar el crecimiento del ahorro con el cambio de los precios, conviene distinguir entre <strong>rentabilidad nominal</strong> y <strong>rentabilidad real</strong>. La primera mide la variación del saldo en dinero; la segunda estima cómo cambia su poder adquisitivo. Los impuestos y las comisiones también pueden reducir el resultado que finalmente queda disponible.</p>\n<blockquote>\n<p><strong>Orientación:</strong> los ejemplos de esta guía son matemáticos, no previsiones de rentabilidad ni recomendaciones de productos.</p>\n</blockquote>\n",
    "sections": [
      {
        "id": "que-mide-cada-tipo-de-rentabilidad",
        "title": "Qué mide cada tipo de rentabilidad",
        "html": "<p>La rentabilidad <strong>nominal</strong> expresa el cambio del dinero sin ajustar por la inflación. Si un saldo pasa de 1.000 € a 1.030 € en un año, su crecimiento nominal es del 3 %, antes de considerar costes e impuestos. Este porcentaje describe euros, no necesariamente cuántos bienes y servicios puedes comprar con ellos.</p>\n<p>La inflación representa el aumento general de precios durante un periodo. Cuando los precios suben, una misma cantidad de dinero puede comprar menos. Si la rentabilidad de un ahorro queda por debajo de la inflación del periodo, su poder adquisitivo puede disminuir aunque el saldo nominal haya aumentado.</p>\n<p>La rentabilidad <strong>real</strong> compara el cambio del saldo con el cambio de precios. Si se usan tasas anuales para el mismo periodo y no se consideran impuestos ni costes, la relación exacta es:</p>\n<p><strong>Rentabilidad real = (1 + rentabilidad nominal) / (1 + inflación) - 1</strong></p>\n<p>Restar inflación a la rentabilidad nominal puede servir como aproximación cuando las tasas son pequeñas, pero no es la relación exacta. Además, el resultado real después de impuestos y comisiones requiere introducir esos elementos por separado y conocer cómo se aplican en el producto concreto.</p>\n"
      },
      {
        "id": "ejemplo-con-una-hipotesis-sencilla",
        "title": "Ejemplo con una hipótesis sencilla",
        "html": "<p>Supongamos que un ahorro obtiene un 3 % nominal durante un año y que la inflación del mismo periodo es del 2 %. La relación anterior da: <strong>1,03 / 1,02 - 1</strong>, aproximadamente un <strong>0,98 % real</strong> antes de impuestos y costes. El saldo ha aumentado un 3 % en euros, pero el poder de compra estimado habría aumentado menos.</p>\n<p>Si la inflación fuera superior al rendimiento nominal, la rentabilidad real sería negativa antes de impuestos y costes. Eso no significa que el saldo haya bajado en euros: significa que el aumento de precios habría superado el crecimiento del saldo. Las dos afirmaciones pueden ser ciertas al mismo tiempo, porque describen medidas distintas.</p>\n<p>El ejemplo no predice ningún rendimiento ni inflación futura. Para un periodo de varios años, no se puede calcular el resultado real multiplicando una única tasa anual por el número de años si las tasas cambian. En un modelo de tasas constantes, la relación acumulada puede expresarse como el cociente entre el factor de crecimiento del saldo y el factor de aumento de precios; en la vida real ambos pueden variar cada año.</p>\n"
      },
      {
        "id": "inflacion-acumulada-y-poder-adquisitivo-futuro",
        "title": "Inflación acumulada y poder adquisitivo futuro",
        "html": "<p>Para imaginar qué poder de compra tendría una cantidad futura, se puede traducirla a euros de hoy usando una hipótesis explícita de inflación. Por ejemplo, <strong>1.000 € dentro de diez años</strong>, con una inflación hipotética constante del 2 % anual, equivaldrían a aproximadamente <strong>820 € de poder adquisitivo actual</strong>: 1.000 / (1,02 elevado a 10). El cálculo ilustra el efecto acumulado, no pronostica la inflación real ni el precio de una cesta concreta.</p>\n<p>El resultado depende mucho del periodo y de la tasa que se suponga. Una pequeña diferencia anual puede acumularse con el tiempo, por lo que conviene mostrar el supuesto junto al importe final. No presentes una conversión a euros de hoy como una cifra oficial o garantizada: es una comparación basada en una hipótesis.</p>\n<p>El IPC del INE permite consultar variaciones de precios para periodos pasados y actualizar importes con el índice. Eso puede ayudar a revisar cómo cambió un valor histórico en el periodo elegido. No convierte el IPC pasado en una predicción futura. Para periodos incompletos, categorías particulares o necesidades específicas, revisa la metodología y el alcance del indicador.</p>\n"
      },
      {
        "id": "por-que-tu-inflacion-personal-puede-ser-diferente",
        "title": "Por qué tu inflación personal puede ser diferente",
        "html": "<p>El IPC resume la variación de precios de una cesta representativa de consumo. Cada hogar gasta de manera distinta: vivienda, transporte, alimentación, energía, salud y otros conceptos pueden tener pesos distintos en el presupuesto. Por eso, el impacto que siente una persona puede separarse de la cifra general, especialmente si una partida importante de su gasto cambia de precio más deprisa o más despacio.</p>\n<p>No es correcto tomar el cambio de precio de un solo producto y llamarlo inflación general. Tampoco es preciso usar una tasa nacional como descripción exacta de cada presupuesto. Para una planificación personal, puedes revisar tus propios gastos por categorías y comparar su evolución, dejando claro que es un cálculo doméstico y no el IPC oficial.</p>\n<p>El plazo importa: comparar una rentabilidad de un año con inflación de un periodo distinto puede dar un resultado engañoso. Alinea fechas y periodicidad. Si una tasa es efectiva anual y otra corresponde a un periodo mensual o a un índice acumulado de varios años, conviértelas a periodos comparables antes de aplicar una fórmula.</p>\n"
      },
      {
        "id": "impuestos-comisiones-y-condiciones-del-producto",
        "title": "Impuestos, comisiones y condiciones del producto",
        "html": "<p>La rentabilidad real anterior todavía no representa necesariamente el resultado neto que recibirías. Un producto puede incluir comisión de mantenimiento, gestión, entrada, salida, custodia, transacción u otros gastos. Comprueba cuáles se cobran, cuándo y sobre qué importe. Una comisión fija afecta de forma distinta a un saldo pequeño y a uno grande, mientras que un porcentaje puede acumularse de otra manera.</p>\n<p>Los impuestos también dependen del tipo de producto, de los rendimientos obtenidos y de la situación fiscal. No restes un tipo impositivo general a la rentabilidad sin comprobar la base, el momento de tributación y las reglas aplicables. Para estimar el dinero disponible, utiliza la documentación del producto y la información oficial fiscal vigente, o consulta a un profesional si tu situación lo requiere.</p>\n<p>Al comparar cuentas o depósitos, revisa la TAE y las condiciones de remuneración. El Banco de España explica que la TAE permite considerar determinados gastos y comisiones asociados bajo supuestos definidos, pero no sustituye la lectura completa de las condiciones ni incluye automáticamente la inflación o el efecto fiscal personal. Una TAE de un producto bancario tampoco debe compararse sin más con una rentabilidad hipotética de inversión que tenga riesgo distinto.</p>\n<p>Comprueba también la disponibilidad del dinero, la duración de la oferta, los límites de saldo remunerado y las consecuencias de cancelar o retirar antes de tiempo. Un tipo promocional puede aplicarse solo durante un periodo o hasta cierto importe. La rentabilidad anunciada no cuenta toda la historia si las condiciones cambian o el dinero no está disponible cuando lo necesitas.</p>\n"
      },
      {
        "id": "como-usar-una-simulacion-de-interes-compuesto",
        "title": "Cómo usar una simulación de interés compuesto",
        "html": "<p>La <a href=\"/calculadora-interes-compuesto/\">calculadora de interés compuesto</a> proyecta el saldo con una tasa nominal anual introducida por el usuario, que el modelo distribuye en periodos mensuales, y puede añadir aportaciones periódicas. No reduce el resultado por inflación, impuestos ni comisiones. El saldo que muestra es nominal bajo una hipótesis constante; no es una promesa de crecimiento ni una estimación del poder adquisitivo futuro.</p>\n<p>Para explorar cómo influye la inflación, guarda el resultado nominal y conviértelo por separado con uno o varios escenarios hipotéticos. Mantén claro si los rendimientos y la inflación se expresan ambos como tasas nominales anuales y si cubren el mismo periodo. No introduzcas una inflación como si fuera una comisión dentro de la calculadora cuando la herramienta no la modela.</p>\n<p>Prueba al menos tres escenarios: uno sin crecimiento nominal, otro moderado y otro más alto, identificándolos como supuestos. Añade después costes e impuestos solo si puedes estimar su tratamiento de forma coherente. No es necesario asumir que una tasa se repetirá cada año; la realidad puede variar, y algunos productos pueden tener pérdidas o condiciones diferentes.</p>\n<table>\n<thead>\n<tr>\n<th>Pregunta</th>\n<th>Dato que revisar</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>¿Cuánto aumenta el saldo en euros?</td>\n<td>Rentabilidad nominal para el mismo periodo</td>\n</tr>\n<tr>\n<td>¿Qué poder de compra tendría?</td>\n<td>Inflación observada o hipótesis comparable</td>\n</tr>\n<tr>\n<td>¿Qué queda después de costes?</td>\n<td>Comisiones y gastos aplicables</td>\n</tr>\n<tr>\n<td>¿Qué quedaría disponible tras impuestos?</td>\n<td>Tratamiento fiscal del producto y de la situación</td>\n</tr>\n<tr>\n<td>¿Puedo acceder al dinero?</td>\n<td>Plazos, penalizaciones y condiciones de retirada</td>\n</tr>\n</tbody></table>\n<p>Esta separación evita llamar “ganancia real” a una cifra que solo refleja crecimiento nominal. También permite detectar cuándo una oferta muestra una tasa bruta, cuándo se presenta una tasa neta y qué conceptos todavía faltan por descontar.</p>\n"
      },
      {
        "id": "una-comparacion-prudente-entre-productos",
        "title": "Una comparación prudente entre productos",
        "html": "<p>Compara productos con el mismo horizonte, importe inicial y frecuencia de aportaciones. Revisa el riesgo, la liquidez, las garantías, los costes y qué ocurre al cancelar o retirar. Una rentabilidad más alta no implica automáticamente que el producto sea más adecuado; puede incorporar riesgos y restricciones que la cifra no muestra.</p>\n<p>No compares directamente el resultado de una inversión hipotética con el tipo de una cuenta garantizada sin explicar las diferencias. Los rendimientos variables pueden subir o bajar y el capital puede estar expuesto a pérdidas. Comprueba qué protección se aplica y a qué producto, sin asumir que cualquier saldo o inversión tiene la misma cobertura.</p>\n<p>Guarda una captura o copia de la información contractual y registra la fecha en que consultaste cada dato. Si la remuneración cambia, actualiza el escenario. El propósito de la comparación es entender qué supuestos conducen a cada resultado, no identificar un producto ganador solo por una cifra.</p>\n"
      },
      {
        "id": "lista-de-comprobacion",
        "title": "Lista de comprobación",
        "html": "<ul>\n<li><strong>Mismo periodo:</strong> alinea la rentabilidad y la inflación en fechas y periodicidad.</li>\n<li><strong>Tasa comparable:</strong> distingue tipo nominal, efectivo y TAE; lee qué costes incluye cada medida.</li>\n<li><strong>Poder adquisitivo:</strong> calcula el efecto de la inflación como una hipótesis, no como una predicción.</li>\n<li><strong>Costes e impuestos:</strong> revisa el tratamiento real del producto antes de llamar “neto” al resultado.</li>\n<li><strong>Riesgo y acceso:</strong> comprueba posibles pérdidas, límites, vencimientos y costes de retirada.</li>\n<li><strong>Actualización:</strong> anota cuándo consultaste las condiciones y vuelve a revisarlas si cambian.</li>\n</ul>\n<p>La rentabilidad nominal informa sobre euros; la real ayuda a pensar en capacidad de compra; el resultado neto depende además de costes e impuestos. Mantener estas medidas separadas hace que las proyecciones sean más transparentes y evita interpretar una simulación como garantía de ahorro futuro.</p>\n<h3>Sobre el autor</h3>\n<blockquote>\n<p><strong>Sobre el autor:</strong> CuentaClara es un proyecto de Mario Galindo, que vive en Murcia, España. Para contactar, proponer una corrección o enviar una sugerencia, escribe a <a href=\"mailto:cuentaclaracalc@gmail.com\">cuentaclaracalc@gmail.com</a>.</p>\n</blockquote>\n<p><strong>Datos revisados: 30 de noviembre de 2026.</strong></p>\n"
      }
    ],
    "headings": [
      {
        "id": "que-mide-cada-tipo-de-rentabilidad",
        "title": "Qué mide cada tipo de rentabilidad"
      },
      {
        "id": "ejemplo-con-una-hipotesis-sencilla",
        "title": "Ejemplo con una hipótesis sencilla"
      },
      {
        "id": "inflacion-acumulada-y-poder-adquisitivo-futuro",
        "title": "Inflación acumulada y poder adquisitivo futuro"
      },
      {
        "id": "por-que-tu-inflacion-personal-puede-ser-diferente",
        "title": "Por qué tu inflación personal puede ser diferente"
      },
      {
        "id": "impuestos-comisiones-y-condiciones-del-producto",
        "title": "Impuestos, comisiones y condiciones del producto"
      },
      {
        "id": "como-usar-una-simulacion-de-interes-compuesto",
        "title": "Cómo usar una simulación de interés compuesto"
      },
      {
        "id": "una-comparacion-prudente-entre-productos",
        "title": "Una comparación prudente entre productos"
      },
      {
        "id": "lista-de-comprobacion",
        "title": "Lista de comprobación"
      }
    ],
    "faqs": [
      {
        "question": "¿Rentabilidad nominal y rentabilidad real son lo mismo?",
        "answer": "No. La rentabilidad nominal mide el cambio en euros; la real descuenta el efecto de la inflación sobre el poder adquisitivo. También habría que considerar impuestos y costes para aproximar el resultado neto."
      },
      {
        "question": "¿Basta con restar la inflación a la rentabilidad?",
        "answer": "Es una aproximación. Si se comparan tasas anuales, la relación exacta antes de impuestos y costes es (1 + rentabilidad nominal) / (1 + inflación) - 1."
      },
      {
        "question": "¿La calculadora de interés compuesto de CuentaClara descuenta inflación?",
        "answer": "No. Proyecta importes nominales con la hipótesis constante que introduzcas y no descuenta inflación, impuestos ni comisiones."
      },
      {
        "question": "¿La inflación personal es igual al IPC?",
        "answer": "No necesariamente. El IPC mide la evolución de una cesta representativa; el efecto en cada hogar depende de sus propios gastos y de cuánto cambien sus precios."
      }
    ],
    "relatedCalculators": [
      {
        "label": "Calculadora de interés compuesto",
        "url": "/calculadora-interes-compuesto/"
      }
    ],
    "sources": [
      {
        "label": "INE: cálculo de variaciones del IPC",
        "url": "https://ine.es/varipc/index.do"
      },
      {
        "label": "Banco de España: TAE de un depósito o producto de ahorro",
        "url": "https://clientebancario.bde.es/pcb/es/menu-horizontal/podemosayudarte/tiposinteres/guia_textual/latae/tae_deposito.html"
      },
      {
        "label": "Finanzas para Todos: inflación y tipos de interés",
        "url": "https://www.finanzasparatodos.es/asi-afecta-la-subida-de-tipos-de-interes-a-nuestras-finanzas"
      }
    ]
  },
  {
    "slug": "cuanto-crece-ahorro-aportaciones-mensuales",
    "title": "Cuánto crece tu ahorro con aportaciones mensuales: tabla a 10, 20 y 30 años",
    "summary": "Compara 27 escenarios hipotéticos de ahorro mensual y descubre cómo influyen el tiempo, las aportaciones y la rentabilidad.",
    "author": "Mario Galindo",
    "publishedAt": "25 de noviembre de 2026",
    "updatedAt": "25 de noviembre de 2026",
    "publishedAtIso": "2026-11-25",
    "updatedAtIso": "2026-11-25",
    "leadHtml": "<p>Si partes de <strong>0 €</strong> y aportas <strong>200 € al final de cada mes durante 20 años</strong>, con una rentabilidad hipotética constante del <strong>4 % nominal anual</strong>, el motor calcula <strong>48.000,00 € aportados</strong>, <strong>25.354,93 € de intereses teóricos</strong> y <strong>73.354,93 € de capital final</strong>. No es una previsión: son los resultados de aplicar esa hipótesis sin inflación, impuestos ni comisiones.</p>\n<blockquote>\n<p><strong>Aviso:</strong> este contenido es informativo y no constituye asesoramiento financiero.</p>\n</blockquote>\n",
    "sections": [
      {
        "id": "tabla-central-27-escenarios-de-ahorro",
        "title": "Tabla central: 27 escenarios de ahorro",
        "html": "<p>Cada fila es una simulación independiente. La rentabilidad indicada es siempre una <strong>hipótesis nominal anual constante</strong>, no un rendimiento observado ni garantizado. El total aportado incluye el capital inicial, que aquí es cero, y todas las aportaciones mensuales. Los intereses son la diferencia entre el capital final y ese total.</p>\n<table>\n<thead>\n<tr>\n<th align=\"right\">Aportación mensual</th>\n<th align=\"right\">Años</th>\n<th align=\"right\">Rentabilidad hipotética nominal anual</th>\n<th align=\"right\">Total aportado</th>\n<th align=\"right\">Intereses teóricos</th>\n<th align=\"right\">Capital final</th>\n</tr>\n</thead>\n<tbody><tr>\n<td align=\"right\">100 €</td>\n<td align=\"right\">10</td>\n<td align=\"right\">2 %</td>\n<td align=\"right\">12.000,00 €</td>\n<td align=\"right\">1.271,97 €</td>\n<td align=\"right\">13.271,97 €</td>\n</tr>\n<tr>\n<td align=\"right\">100 €</td>\n<td align=\"right\">10</td>\n<td align=\"right\">4 %</td>\n<td align=\"right\">12.000,00 €</td>\n<td align=\"right\">2.724,98 €</td>\n<td align=\"right\">14.724,98 €</td>\n</tr>\n<tr>\n<td align=\"right\">100 €</td>\n<td align=\"right\">10</td>\n<td align=\"right\">6 %</td>\n<td align=\"right\">12.000,00 €</td>\n<td align=\"right\">4.387,93 €</td>\n<td align=\"right\">16.387,93 €</td>\n</tr>\n<tr>\n<td align=\"right\">100 €</td>\n<td align=\"right\">20</td>\n<td align=\"right\">2 %</td>\n<td align=\"right\">24.000,00 €</td>\n<td align=\"right\">5.479,68 €</td>\n<td align=\"right\">29.479,68 €</td>\n</tr>\n<tr>\n<td align=\"right\">100 €</td>\n<td align=\"right\">20</td>\n<td align=\"right\">4 %</td>\n<td align=\"right\">24.000,00 €</td>\n<td align=\"right\">12.677,46 €</td>\n<td align=\"right\">36.677,46 €</td>\n</tr>\n<tr>\n<td align=\"right\">100 €</td>\n<td align=\"right\">20</td>\n<td align=\"right\">6 %</td>\n<td align=\"right\">24.000,00 €</td>\n<td align=\"right\">22.204,09 €</td>\n<td align=\"right\">46.204,09 €</td>\n</tr>\n<tr>\n<td align=\"right\">100 €</td>\n<td align=\"right\">30</td>\n<td align=\"right\">2 %</td>\n<td align=\"right\">36.000,00 €</td>\n<td align=\"right\">13.272,54 €</td>\n<td align=\"right\">49.272,54 €</td>\n</tr>\n<tr>\n<td align=\"right\">100 €</td>\n<td align=\"right\">30</td>\n<td align=\"right\">4 %</td>\n<td align=\"right\">36.000,00 €</td>\n<td align=\"right\">33.404,94 €</td>\n<td align=\"right\">69.404,94 €</td>\n</tr>\n<tr>\n<td align=\"right\">100 €</td>\n<td align=\"right\">30</td>\n<td align=\"right\">6 %</td>\n<td align=\"right\">36.000,00 €</td>\n<td align=\"right\">64.451,50 €</td>\n<td align=\"right\">100.451,50 €</td>\n</tr>\n<tr>\n<td align=\"right\">200 €</td>\n<td align=\"right\">10</td>\n<td align=\"right\">2 %</td>\n<td align=\"right\">24.000,00 €</td>\n<td align=\"right\">2.543,93 €</td>\n<td align=\"right\">26.543,93 €</td>\n</tr>\n<tr>\n<td align=\"right\">200 €</td>\n<td align=\"right\">10</td>\n<td align=\"right\">4 %</td>\n<td align=\"right\">24.000,00 €</td>\n<td align=\"right\">5.449,96 €</td>\n<td align=\"right\">29.449,96 €</td>\n</tr>\n<tr>\n<td align=\"right\">200 €</td>\n<td align=\"right\">10</td>\n<td align=\"right\">6 %</td>\n<td align=\"right\">24.000,00 €</td>\n<td align=\"right\">8.775,87 €</td>\n<td align=\"right\">32.775,87 €</td>\n</tr>\n<tr>\n<td align=\"right\">200 €</td>\n<td align=\"right\">20</td>\n<td align=\"right\">2 %</td>\n<td align=\"right\">48.000,00 €</td>\n<td align=\"right\">10.959,37 €</td>\n<td align=\"right\">58.959,37 €</td>\n</tr>\n<tr>\n<td align=\"right\">200 €</td>\n<td align=\"right\">20</td>\n<td align=\"right\">4 %</td>\n<td align=\"right\">48.000,00 €</td>\n<td align=\"right\">25.354,93 €</td>\n<td align=\"right\">73.354,93 €</td>\n</tr>\n<tr>\n<td align=\"right\">200 €</td>\n<td align=\"right\">20</td>\n<td align=\"right\">6 %</td>\n<td align=\"right\">48.000,00 €</td>\n<td align=\"right\">44.408,18 €</td>\n<td align=\"right\">92.408,18 €</td>\n</tr>\n<tr>\n<td align=\"right\">200 €</td>\n<td align=\"right\">30</td>\n<td align=\"right\">2 %</td>\n<td align=\"right\">72.000,00 €</td>\n<td align=\"right\">26.545,08 €</td>\n<td align=\"right\">98.545,08 €</td>\n</tr>\n<tr>\n<td align=\"right\">200 €</td>\n<td align=\"right\">30</td>\n<td align=\"right\">4 %</td>\n<td align=\"right\">72.000,00 €</td>\n<td align=\"right\">66.809,88 €</td>\n<td align=\"right\">138.809,88 €</td>\n</tr>\n<tr>\n<td align=\"right\">200 €</td>\n<td align=\"right\">30</td>\n<td align=\"right\">6 %</td>\n<td align=\"right\">72.000,00 €</td>\n<td align=\"right\">128.903,01 €</td>\n<td align=\"right\">200.903,01 €</td>\n</tr>\n<tr>\n<td align=\"right\">300 €</td>\n<td align=\"right\">10</td>\n<td align=\"right\">2 %</td>\n<td align=\"right\">36.000,00 €</td>\n<td align=\"right\">3.815,90 €</td>\n<td align=\"right\">39.815,90 €</td>\n</tr>\n<tr>\n<td align=\"right\">300 €</td>\n<td align=\"right\">10</td>\n<td align=\"right\">4 %</td>\n<td align=\"right\">36.000,00 €</td>\n<td align=\"right\">8.174,94 €</td>\n<td align=\"right\">44.174,94 €</td>\n</tr>\n<tr>\n<td align=\"right\">300 €</td>\n<td align=\"right\">10</td>\n<td align=\"right\">6 %</td>\n<td align=\"right\">36.000,00 €</td>\n<td align=\"right\">13.163,80 €</td>\n<td align=\"right\">49.163,80 €</td>\n</tr>\n<tr>\n<td align=\"right\">300 €</td>\n<td align=\"right\">20</td>\n<td align=\"right\">2 %</td>\n<td align=\"right\">72.000,00 €</td>\n<td align=\"right\">16.439,05 €</td>\n<td align=\"right\">88.439,05 €</td>\n</tr>\n<tr>\n<td align=\"right\">300 €</td>\n<td align=\"right\">20</td>\n<td align=\"right\">4 %</td>\n<td align=\"right\">72.000,00 €</td>\n<td align=\"right\">38.032,39 €</td>\n<td align=\"right\">110.032,39 €</td>\n</tr>\n<tr>\n<td align=\"right\">300 €</td>\n<td align=\"right\">20</td>\n<td align=\"right\">6 %</td>\n<td align=\"right\">72.000,00 €</td>\n<td align=\"right\">66.612,27 €</td>\n<td align=\"right\">138.612,27 €</td>\n</tr>\n<tr>\n<td align=\"right\">300 €</td>\n<td align=\"right\">30</td>\n<td align=\"right\">2 %</td>\n<td align=\"right\">108.000,00 €</td>\n<td align=\"right\">39.817,62 €</td>\n<td align=\"right\">147.817,62 €</td>\n</tr>\n<tr>\n<td align=\"right\">300 €</td>\n<td align=\"right\">30</td>\n<td align=\"right\">4 %</td>\n<td align=\"right\">108.000,00 €</td>\n<td align=\"right\">100.214,82 €</td>\n<td align=\"right\">208.214,82 €</td>\n</tr>\n<tr>\n<td align=\"right\">300 €</td>\n<td align=\"right\">30</td>\n<td align=\"right\">6 %</td>\n<td align=\"right\">108.000,00 €</td>\n<td align=\"right\">193.354,51 €</td>\n<td align=\"right\">301.354,51 €</td>\n</tr>\n</tbody></table>\n<p>Para reproducir cualquier fila en la <a href=\"/calculadora-interes-compuesto/\">calculadora de interés compuesto</a>, introduce <strong>capital inicial cero</strong>, la aportación mensual de la fila, su rentabilidad nominal anual y el plazo en años. La herramienta supone que la aportación se realiza <strong>al final de cada mes</strong>. Ejecuta el cálculo y consulta el total aportado, los intereses y el capital final.</p>\n<p>El motor aplica cada mes la rentabilidad nominal anual dividida entre doce al saldo anterior y suma después la aportación. No redondea el saldo mes a mes; los importes de la tabla se muestran redondeados a céntimos. Por ese redondeo de presentación, sumar las dos primeras cantidades visibles puede diferir en un céntimo del capital final visible.</p>\n"
      },
      {
        "id": "como-leer-los-resultados",
        "title": "Cómo leer los resultados",
        "html": "<p>Empieza por las columnas de entrada: cantidad mensual, años y rentabilidad hipotética. Después mira por separado el dinero aportado y los intereses teóricos. El capital final reúne ambos; no representa solo la ganancia. Las aportaciones pertenecen al plan de ahorro, mientras que los intereses dependen de la hipótesis de rentabilidad y del tiempo durante el que cada saldo permanece acumulado.</p>\n<p>Para aislar el efecto del plazo, compara filas con igual aportación y tipo hipotético. En el ejemplo inicial de 200 € mensuales y 4 %, el plazo de 10 años da <strong>29.449,96 €</strong> finales, frente a <strong>73.354,93 €</strong> a 20 años y <strong>138.809,88 €</strong> a 30 años. No es una comparación de intereses por sí solos: al prolongar el periodo también se realizan más aportaciones.</p>\n<p>Para observar el efecto de la hipótesis de rentabilidad, mantén iguales la aportación y el plazo. Con 200 € mensuales durante 20 años, el total aportado permanece en <strong>48.000,00 €</strong>. El capital final pasa de <strong>58.959,37 €</strong> con la hipótesis del 2 % a <strong>73.354,93 €</strong> con la del 4 % y <strong>92.408,18 €</strong> con la del 6 %. Estas diferencias ilustran la sensibilidad del modelo; no indican qué rentabilidad se conseguirá.</p>\n<p>Por último, compara cantidades mensuales para un mismo plazo y tipo. Con capital inicial cero y sin costes, aumentar la aportación multiplica tanto lo aportado como el saldo calculado. El ejercicio ayuda a decidir qué escenarios explorar, pero no dice si una cantidad concreta es sostenible para una economía familiar. Conviene mantener un presupuesto que permita atender también gastos cotidianos y necesidades imprevistas.</p>\n"
      },
      {
        "id": "tiempo-frente-a-cantidad",
        "title": "Tiempo frente a cantidad",
        "html": "<p>Supongamos que dos personas quieren comparar su saldo en una misma fecha futura. La primera comienza <strong>10 años antes</strong> y aporta <strong>100 € al mes durante 30 años</strong>; la segunda empieza más tarde y aporta <strong>200 € al mes durante 20 años</strong>. Ambas parten de cero y usan la misma hipótesis constante del <strong>6 % nominal anual</strong>.</p>\n<p>La primera aporta <strong>36.000,00 €</strong>, acumula <strong>64.451,50 € de intereses teóricos</strong> y termina con <strong>100.451,50 €</strong>. La segunda aporta <strong>48.000,00 €</strong>, acumula <strong>44.408,18 € de intereses teóricos</strong> y termina con <strong>92.408,18 €</strong>. Las cifras proceden de las filas correspondientes de la tabla, con aportaciones al final de cada mes.</p>\n<p>En este caso concreto, empezar antes produce un capital final mayor pese a aportar menos dinero: las primeras aportaciones y sus intereses permanecen más tiempo en el cálculo. No significa que una aportación menor gane siempre. Con otra rentabilidad hipotética, otro plazo o una secuencia real de rendimientos diferente, la comparación puede cambiar. Tampoco se valora aquí el esfuerzo de ahorrar en momentos distintos.</p>\n<p>Si pruebas la comparación, conserva la misma fecha final y cambia solo los parámetros que quieres estudiar. Una comparación útil distingue el efecto de aportar más meses del efecto de aportar más cada mes. Si además cambias el tipo, resulta más difícil saber qué hipótesis explica cada diferencia.</p>\n"
      },
      {
        "id": "que-no-modela-esta-calculadora",
        "title": "Qué no modela esta calculadora",
        "html": "<p><strong>Inflación:</strong> los importes son nominales. Una cantidad futura no necesariamente tendrá el mismo poder adquisitivo que hoy. El motor no ajusta los resultados por cambios en los precios, por lo que la tabla no muestra el valor real del ahorro.</p>\n<p><strong>Impuestos y comisiones:</strong> no se restan del saldo ni de los intereses. Un resultado calculado sin esos conceptos no equivale al dinero neto que una persona podría disponer en un producto real. Las condiciones y costes aplicables deben revisarse por separado; esta guía no estima su cuantía.</p>\n<p><strong>Rentabilidad constante:</strong> el porcentaje elegido se mantiene idéntico durante todo el periodo. En la práctica, la rentabilidad puede cambiar y algunos productos pueden implicar pérdidas. Una cifra final calculada bajo una hipótesis fija no describe todos los caminos posibles ni garantiza recuperar lo aportado.</p>\n<p><strong>Tipo nominal frente a efectivo:</strong> el motor divide la rentabilidad nominal anual entre doce y capitaliza mensualmente. Por tanto, una hipótesis nominal anual no equivale a una rentabilidad efectiva anual del mismo porcentaje: la capitalización mensual hace que ambas medidas sean distintas. Al comparar información de productos, comprueba qué medida se presenta y qué periodo cubre.</p>\n<p>La herramienta tampoco cambia automáticamente la aportación con el tiempo ni modela retiradas. Para explorar otro supuesto, introduce sus parámetros como un nuevo escenario; no interpretes una simulación aislada como una descripción completa de tu situación.</p>\n"
      },
      {
        "id": "lista-de-comprobacion-antes-de-comparar",
        "title": "Lista de comprobación antes de comparar",
        "html": "<ul>\n<li><strong>Horizonte y disponibilidad:</strong> revisa durante cuánto tiempo puedes mantener el ahorro y cuándo podrías necesitarlo. Comprueba las condiciones de acceso y retirada antes de comparar saldos futuros.</li>\n<li><strong>Riesgo y garantías:</strong> identifica si el capital o la rentabilidad están sujetos a variaciones y qué garantías, si las hay, describe la documentación. Una cifra hipotética del simulador no sustituye esas condiciones.</li>\n<li><strong>Rentabilidad y periodicidad:</strong> distingue tipos nominales y efectivos, revisa cómo se calculan y si el rendimiento puede cambiar. Compara periodos y supuestos equivalentes.</li>\n<li><strong>Costes y tratamiento fiscal:</strong> identifica comisiones, otros gastos y el tratamiento aplicable a tu caso antes de estimar el resultado neto. La tabla no descuenta ninguno de ellos.</li>\n<li><strong>Condiciones y capacidad de aportación:</strong> comprueba mínimos, límites, cambios y posibles costes de retirada, y considera si podrás mantener la cantidad mensual sin comprometer otros gastos.</li>\n</ul>\n<p>La tabla sirve como punto de partida para formular preguntas, no como una clasificación de productos. Si también estás organizando tus ingresos o deudas, las guías de <a href=\"/guias/salario-bruto-neto/\">salario bruto y neto</a> y de <a href=\"/guias/tin-tae-comisiones-prestamo-personal/\">comparación de préstamos personales</a> ayudan a entender esos cálculos por separado. Sus resultados y supuestos no se incorporan automáticamente a esta simulación de ahorro.</p>\n"
      }
    ],
    "headings": [
      {
        "id": "tabla-central-27-escenarios-de-ahorro",
        "title": "Tabla central: 27 escenarios de ahorro"
      },
      {
        "id": "como-leer-los-resultados",
        "title": "Cómo leer los resultados"
      },
      {
        "id": "tiempo-frente-a-cantidad",
        "title": "Tiempo frente a cantidad"
      },
      {
        "id": "que-no-modela-esta-calculadora",
        "title": "Qué no modela esta calculadora"
      },
      {
        "id": "lista-de-comprobacion-antes-de-comparar",
        "title": "Lista de comprobación antes de comparar"
      }
    ],
    "faqs": [
      {
        "question": "¿La rentabilidad de la tabla está garantizada?",
        "answer": "No. Cada porcentaje es una hipótesis constante para ilustrar el cálculo, no una previsión ni una promesa de resultado."
      },
      {
        "question": "¿Puedo introducir un capital inicial?",
        "answer": "Sí. La calculadora permite introducirlo, aunque todos los escenarios de esta guía parten de cero."
      },
      {
        "question": "¿Se tiene en cuenta la inflación?",
        "answer": "No. Los importes son nominales y no muestran cuánto poder adquisitivo tendrán en el futuro."
      }
    ],
    "relatedCalculators": [
      {
        "label": "Calculadora de interés compuesto",
        "url": "/calculadora-interes-compuesto/"
      }
    ],
    "sources": [
      {
        "label": "Finanzas para Todos: educación financiera",
        "url": "https://www.finanzasparatodos.es/"
      }
    ]
  },
  {
    "slug": "hipoteca-sistema-frances-amortizacion-constante",
    "title": "Hipoteca: sistema francés o amortización constante, cuánto cambia la cuota y el coste",
    "summary": "Compara cuota inicial, pago medio, intereses y capital pendiente en dos sistemas con el mismo préstamo.",
    "author": "Mario Galindo",
    "publishedAt": "23 de noviembre de 2026",
    "updatedAt": "23 de noviembre de 2026",
    "publishedAtIso": "2026-11-23",
    "updatedAtIso": "2026-11-23",
    "leadHtml": "<p>Para una hipoteca de <strong>200.000 € a 25 años y un TIN del 3,5 %</strong>, la primera cuota es <strong>1.001,25 €</strong> con el sistema francés y <strong>1.250,00 €</strong> con el español de capital constante: este último empieza <strong>248,75 € por encima</strong>. La cuota española pasa a ser menor en el <strong>mes 129</strong> —<strong>1.001,11 €</strong>, frente a <strong>1.001,25 €</strong>— y el motor estima <strong>12.582,48 € menos de intereses</strong> al final.</p>\n<p>El ejemplo compara cómo se distribuyen los pagos y cuánto interés suma cada calendario: <strong>100.374,14 €</strong> con el francés y <strong>87.791,67 €</strong> con el español de capital constante. Son resultados de un escenario matemático, no describen todas las ofertas hipotecarias ni recomiendan un sistema.</p>\n<blockquote>\n<p><strong>Estimación orientativa:</strong> es un resultado teórico, no una oferta hipotecaria ni asesoramiento financiero.</p>\n</blockquote>\n",
    "sections": [
      {
        "id": "mismo-capital-mismo-interes-y-mismo-plazo",
        "title": "Mismo capital, mismo interés y mismo plazo",
        "html": "<p>Para reproducir el caso en la <a href=\"/calculadora-hipoteca/\">calculadora de hipoteca</a>, introduce un precio de vivienda de <strong>200.000 €</strong>, una aportación inicial de <strong>0 €</strong>, TIN anual de <strong>3,5 %</strong> y plazo de <strong>25 años</strong>. Ejecuta el cálculo una vez con «Francés» y otra con «Español». El capital financiado es 200.000 € y hay <strong>300 cuotas mensuales</strong> en ambos escenarios. El motor supone un tipo fijo y constante, sin comisiones, seguros ni amortizaciones anticipadas; una hipoteca variable cambia las cuotas cuando cambia el tipo.</p>\n<p>La tabla usa las salidas del motor para primera y última cuota, intereses y total pagado. La cuota media se obtiene del total pagado dividido entre las 300 cuotas; no se redondean los pagos en los cálculos internos, solo en su presentación.</p>\n<table>\n<thead>\n<tr>\n<th>Sistema de amortización</th>\n<th align=\"right\">Primera cuota</th>\n<th align=\"right\">Última cuota</th>\n<th align=\"right\">Cuota media</th>\n<th align=\"right\">Intereses totales</th>\n<th align=\"right\">Coste total (capital + intereses)</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>Francés: cuota constante</td>\n<td align=\"right\">1.001,25 €</td>\n<td align=\"right\">1.001,25 €</td>\n<td align=\"right\">1.001,25 €</td>\n<td align=\"right\">100.374,14 €</td>\n<td align=\"right\">300.374,14 €</td>\n</tr>\n<tr>\n<td>Español: capital constante</td>\n<td align=\"right\">1.250,00 €</td>\n<td align=\"right\">668,61 €</td>\n<td align=\"right\">959,31 €</td>\n<td align=\"right\">87.791,67 €</td>\n<td align=\"right\">287.791,67 €</td>\n</tr>\n</tbody></table>\n<p>En esta guía y en el selector de CuentaClara, «Francés» significa <strong>cuota constante</strong> y «Español» significa <strong>amortización de capital constante</strong>. El Banco de España también emplea «amortización constante» al explicar la cuota del sistema francés; aquí se distingue entre mantener constante la cuota y mantener constante el capital amortizado.</p>\n"
      },
      {
        "id": "que-cambia-dentro-de-cada-cuota",
        "title": "Qué cambia dentro de cada cuota",
        "html": "<p>En el <strong>sistema francés</strong>, cada pago contiene intereses sobre el capital pendiente y devolución de capital. En el primer mes de este ejemplo, los intereses son <strong>583,33 €</strong> en ambos sistemas. Como la cuota francesa es menor, ese mes amortiza <strong>417,91 €</strong> de capital, frente a los <strong>666,67 €</strong> del sistema español. Después, al reducirse el saldo, baja la parte destinada a intereses y aumenta la parte de capital dentro de la cuota fija. El Banco de España describe este comportamiento en su explicación de la <a href=\"https://clientebancario.bde.es/pcb/es/menu-horizontal/productosservici/financiacion/hipotecas/guia-textual/primerospasoscon/Cuota_hipotecaria.html\">cuota hipotecaria</a>.</p>\n<p>En el <strong>sistema español de capital constante</strong>, se devuelven <strong>666,67 € de capital</strong> en cada mensualidad. Los intereses se calculan sobre un saldo que va disminuyendo, así que también baja el importe total de la cuota. Por eso la primera cuota del caso es la mayor y la última es menor. La media, <strong>959,31 €</strong>, queda por debajo de la cuota fija francesa, pero no describe lo que se paga en el primer mes.</p>\n<p>Comparar solo la cuota inicial oculta el resto del recorrido. La primera cuota española es más alta, pero la deuda cae más deprisa. Con el francés, la cuota de entrada es más baja y previsible bajo el supuesto de interés fijo, aunque se acumulan más intereses durante todo el plazo. Las diferencias no se deben a que una opción financie menos capital: ambos escenarios comienzan en 200.000 € y duran 300 meses.</p>\n"
      },
      {
        "id": "capital-pendiente-a-los-5-10-y-15-anos",
        "title": "Capital pendiente a los 5, 10 y 15 años",
        "html": "<p>El calendario del motor permite consultar el saldo después de cada mensualidad. La tabla muestra el capital que quedaría justo tras la cuota del mes 60, 120 y 180, respectivamente:</p>\n<table>\n<thead>\n<tr>\n<th>Momento</th>\n<th align=\"right\">Francés: capital pendiente</th>\n<th align=\"right\">Español: capital pendiente</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>Tras 5 años (cuota 60)</td>\n<td align=\"right\">172.640,81 €</td>\n<td align=\"right\">160.000,00 €</td>\n</tr>\n<tr>\n<td>Tras 10 años (cuota 120)</td>\n<td align=\"right\">140.057,57 €</td>\n<td align=\"right\">120.000,00 €</td>\n</tr>\n<tr>\n<td>Tras 15 años (cuota 180)</td>\n<td align=\"right\">101.252,80 €</td>\n<td align=\"right\">80.000,00 €</td>\n</tr>\n</tbody></table>\n<p>En los tres cortes, se ha devuelto más capital con amortización constante. Eso explica por qué su saldo pendiente cae más deprisa y por qué el interés acumulado termina siendo menor: cada mes los intereses se aplican sobre una deuda más reducida. En el sistema francés también disminuye el saldo, pero más despacio en los primeros años.</p>\n<p>Los importes de capital pendiente son saldos teóricos del calendario, no la cifra de cancelación que necesariamente comunicaría una entidad. Una operación real puede tener una fecha de pago distinta, redondeos, comisiones u otras condiciones que la herramienta no incorpora.</p>\n"
      },
      {
        "id": "en-que-mes-se-cruzan-las-cuotas",
        "title": "En qué mes se cruzan las cuotas",
        "html": "<p>La primera mensualidad del sistema español supera a la francesa en <strong>248,75 €</strong>. La diferencia se estrecha con el paso del tiempo, pero no se invierte enseguida: en el mes <strong>128</strong>, la cuota española todavía es <strong>1.003,06 €</strong>, por encima de los <strong>1.001,25 €</strong> del francés.</p>\n<p>En el mes <strong>129</strong>, el pago español baja a <strong>1.001,11 €</strong> y queda por debajo de la cuota francesa. Al final del plazo, el motor suma <strong>87.791,67 €</strong> de intereses con capital constante y <strong>100.374,14 €</strong> con el sistema francés: la diferencia de <strong>12.582,48 €</strong> se obtiene de los importes internos antes del redondeo de cada total. La tabla principal muestra esos totales redondeados por separado.</p>\n"
      },
      {
        "id": "que-muestran-los-perfiles-de-pago",
        "title": "Qué muestran los perfiles de pago",
        "html": "<p>En este escenario, la cuota francesa permanece en <strong>1.001,25 €</strong> al mes. La española comienza en <strong>1.250,00 €</strong> y disminuye; desde el mes 129 queda por debajo de la francesa. El capital pendiente también evoluciona de forma distinta: tras cinco años, quedan <strong>12.640,81 € menos</strong> en el calendario español. Son diferencias de importe y calendario, no una conclusión sobre qué estructura conviene a cada persona.</p>\n<p>Para leer una oferta completa, comprueba cómo se expresa el tipo y qué gastos incluye. La <a href=\"/guias/tin-tae-comisiones-prestamo-personal/\">guía de TIN, comisiones y TAE</a> explica por qué no basta con mirar un tipo aislado; sus ejemplos son de préstamos personales, pero la distinción entre tipo y costes ayuda a leer las condiciones de financiación. El simulador del Banco de España enlazado abajo calcula con el sistema francés, mientras que la calculadora de CuentaClara permite comparar también el sistema de capital constante.</p>\n"
      },
      {
        "id": "que-queda-fuera-de-esta-tabla",
        "title": "Qué queda fuera de esta tabla",
        "html": "<p>La tabla de coste total suma el capital y los intereses del modelo, no todos los importes de una oferta. No calcula la TAE ni compara comisiones, tasación, impuestos, gastos de compraventa o condiciones de bonificación. La <a href=\"/guias/tin-tae-comisiones-prestamo-personal/\">guía de TIN, comisiones y TAE</a> y el simulador oficial enlazado en las fuentes ayudan a revisar otros componentes; las condiciones concretas deben contrastarse en la documentación de cada préstamo.</p>\n<p>Para comparar escenarios, mantén iguales el capital y el plazo y modifica un solo supuesto cada vez. Si el tipo puede revisarse, la cuota real no seguirá necesariamente la trayectoria fija que muestra esta simulación.</p>\n<h3>Sobre el autor</h3>\n<blockquote>\n<p><strong>Sobre el autor:</strong> CuentaClara es un proyecto de Mario Galindo, que vive en Murcia, España. Para contactar, proponer una corrección o enviar una sugerencia, escribe a <a href=\"mailto:cuentaclaracalc@gmail.com\">cuentaclaracalc@gmail.com</a>.</p>\n</blockquote>\n<p><strong>Datos revisados: 23 de noviembre de 2026.</strong></p>\n"
      }
    ],
    "headings": [
      {
        "id": "mismo-capital-mismo-interes-y-mismo-plazo",
        "title": "Mismo capital, mismo interés y mismo plazo"
      },
      {
        "id": "que-cambia-dentro-de-cada-cuota",
        "title": "Qué cambia dentro de cada cuota"
      },
      {
        "id": "capital-pendiente-a-los-5-10-y-15-anos",
        "title": "Capital pendiente a los 5, 10 y 15 años"
      },
      {
        "id": "en-que-mes-se-cruzan-las-cuotas",
        "title": "En qué mes se cruzan las cuotas"
      },
      {
        "id": "que-muestran-los-perfiles-de-pago",
        "title": "Qué muestran los perfiles de pago"
      },
      {
        "id": "que-queda-fuera-de-esta-tabla",
        "title": "Qué queda fuera de esta tabla"
      }
    ],
    "faqs": [
      {
        "question": "¿Qué sistema empieza con una cuota más baja?",
        "answer": "En el ejemplo, el sistema francés empieza en 1.001,25 € al mes y el español de capital constante en 1.250,00 €. La diferencia depende del capital, el TIN y el plazo."
      },
      {
        "question": "¿Con qué sistema se pagan menos intereses en el ejemplo?",
        "answer": "Con el sistema español de capital constante: 87.791,67 €, frente a 100.374,14 € con el francés, para el mismo capital, TIN y plazo."
      },
      {
        "question": "¿El sistema francés mantiene la misma cuota en una hipoteca variable?",
        "answer": "Solo mientras se mantenga el tipo usado en el cálculo. Si cambia el interés, también puede cambiar la cuota."
      },
      {
        "question": "¿El coste total incluye comisiones y seguros?",
        "answer": "No. En esta simulación es el capital más los intereses estimados. El motor no incorpora comisiones, seguros, impuestos ni gastos de compraventa."
      }
    ],
    "relatedCalculators": [
      {
        "label": "Calculadora de hipoteca",
        "url": "/calculadora-hipoteca/"
      }
    ],
    "sources": [
      {
        "label": "Banco de España: cuota hipotecaria",
        "url": "https://clientebancario.bde.es/pcb/es/menu-horizontal/productosservici/financiacion/hipotecas/guia-textual/primerospasoscon/Cuota_hipotecaria.html"
      },
      {
        "label": "Banco de España: simulador de préstamo hipotecario o personal",
        "url": "https://clientebancario.bde.es/pcb/es/menu-horizontal/podemosayudarte/simuladores/simulador_prestamo_hipotecario_personal.html"
      }
    ]
  },
  {
    "slug": "12-o-14-pagas-que-cambia-en-tu-sueldo",
    "title": "12 o 14 pagas: qué cambia de verdad en tu sueldo",
    "summary": "Compara el neto anual, el promedio mensual y el importe medio por paga con el mismo salario bruto anual.",
    "author": "Mario Galindo",
    "publishedAt": "23 de noviembre de 2026",
    "updatedAt": "23 de noviembre de 2026",
    "publishedAtIso": "2026-11-23",
    "updatedAtIso": "2026-11-23",
    "leadHtml": "<p>El neto anual estimado es <strong>23.124 €</strong> tanto en 12 como en 14 pagas, y el promedio mensual es <strong>1.927 €</strong> en ambos casos. El calendario sí cambia: en una distribución de 12 pagos se recibirían <strong>1.927 € al mes</strong>; en el escenario de 14, <strong>1.651,71 €</strong> en los meses ordinarios y <strong>3.303,43 €</strong> en junio y diciembre, al incluir una paga extra en cada uno.</p>\n<p>La tabla muestra el efecto sobre la liquidez, no un aumento del sueldo anual. Es una distribución simplificada: el motor reparte el neto en pagos iguales y no modela la retención mensual real ni el prorrateo de las extras.</p>\n<blockquote>\n<p><strong>Estimación orientativa:</strong> el motor estima un año completo con datos simplificados; no calcula una nómina ni la retención oficial de cada pago.</p>\n</blockquote>\n",
    "sections": [
      {
        "id": "calendario-mensual-con-extras-en-junio-y-diciembre",
        "title": "Calendario mensual con extras en junio y diciembre",
        "html": "<p>El cuadro usa como entrada anual <strong>30.000 € brutos</strong> y el mismo perfil en las dos ejecuciones: 35 años, contrato indefinido, cero descendientes, sin discapacidad ni movilidad reducida y sin otras rentas no exentas por encima del umbral indicado. Para el desglose de ese bruto a neto, consulta la guía de <a href=\"/guias/salario-bruto-neto/\">salario bruto y salario neto</a>. En la <a href=\"/sueldo-neto/\">calculadora de sueldo neto</a>, cambia únicamente el número de pagas.</p>\n<table>\n<thead>\n<tr>\n<th>Mes</th>\n<th align=\"right\">12 pagas: neto del mes</th>\n<th align=\"right\">Acumulado</th>\n<th align=\"right\">14 pagas: neto del mes</th>\n<th align=\"right\">Acumulado</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>Enero</td>\n<td align=\"right\">1.927,00 €</td>\n<td align=\"right\">1.927,00 €</td>\n<td align=\"right\">1.651,71 €</td>\n<td align=\"right\">1.651,71 €</td>\n</tr>\n<tr>\n<td>Febrero</td>\n<td align=\"right\">1.927,00 €</td>\n<td align=\"right\">3.854,00 €</td>\n<td align=\"right\">1.651,71 €</td>\n<td align=\"right\">3.303,43 €</td>\n</tr>\n<tr>\n<td>Marzo</td>\n<td align=\"right\">1.927,00 €</td>\n<td align=\"right\">5.781,00 €</td>\n<td align=\"right\">1.651,71 €</td>\n<td align=\"right\">4.955,14 €</td>\n</tr>\n<tr>\n<td>Abril</td>\n<td align=\"right\">1.927,00 €</td>\n<td align=\"right\">7.708,00 €</td>\n<td align=\"right\">1.651,71 €</td>\n<td align=\"right\">6.606,86 €</td>\n</tr>\n<tr>\n<td>Mayo</td>\n<td align=\"right\">1.927,00 €</td>\n<td align=\"right\">9.635,00 €</td>\n<td align=\"right\">1.651,71 €</td>\n<td align=\"right\">8.258,57 €</td>\n</tr>\n<tr>\n<td>Junio</td>\n<td align=\"right\">1.927,00 €</td>\n<td align=\"right\">11.562,00 €</td>\n<td align=\"right\">3.303,43 €</td>\n<td align=\"right\">11.562,00 €</td>\n</tr>\n<tr>\n<td>Julio</td>\n<td align=\"right\">1.927,00 €</td>\n<td align=\"right\">13.489,00 €</td>\n<td align=\"right\">1.651,71 €</td>\n<td align=\"right\">13.213,71 €</td>\n</tr>\n<tr>\n<td>Agosto</td>\n<td align=\"right\">1.927,00 €</td>\n<td align=\"right\">15.416,00 €</td>\n<td align=\"right\">1.651,71 €</td>\n<td align=\"right\">14.865,43 €</td>\n</tr>\n<tr>\n<td>Septiembre</td>\n<td align=\"right\">1.927,00 €</td>\n<td align=\"right\">17.343,00 €</td>\n<td align=\"right\">1.651,71 €</td>\n<td align=\"right\">16.517,14 €</td>\n</tr>\n<tr>\n<td>Octubre</td>\n<td align=\"right\">1.927,00 €</td>\n<td align=\"right\">19.270,00 €</td>\n<td align=\"right\">1.651,71 €</td>\n<td align=\"right\">18.168,86 €</td>\n</tr>\n<tr>\n<td>Noviembre</td>\n<td align=\"right\">1.927,00 €</td>\n<td align=\"right\">21.197,00 €</td>\n<td align=\"right\">1.651,71 €</td>\n<td align=\"right\">19.820,57 €</td>\n</tr>\n<tr>\n<td>Diciembre</td>\n<td align=\"right\">1.927,00 €</td>\n<td align=\"right\">23.124,00 €</td>\n<td align=\"right\">3.303,43 €</td>\n<td align=\"right\">23.124,00 €</td>\n</tr>\n</tbody></table>\n<p>El motor devuelve <strong>1.927 € por paga</strong> en 12 pagos y <strong>1.651,714285… €</strong> en 14 pagas para este ejemplo. En junio y diciembre se suman dos salidas sin redondear; los acumulados usan esos valores antes de mostrar cada celda a céntimos.</p>\n"
      },
      {
        "id": "como-leer-los-importes-acumulados",
        "title": "Cómo leer los importes acumulados",
        "html": "<p>El acumulado muestra el dinero que habría entrado hasta el mes en esta distribución. En la modalidad de 12 pagos, crece con una cantidad igual todos los meses. En el escenario de 14, el saldo acumulado es menor en los meses ordinarios y aumenta en junio y diciembre, cuando se añade una paga extraordinaria.</p>\n<p>Por ejemplo, hasta mayo el acumulado es <strong>9.635 €</strong> con 12 pagos y <strong>8.258,57 €</strong> con 14. En junio, al incluir la extra en el segundo calendario, ambos acumulados llegan a <strong>11.562 €</strong>. En noviembre son <strong>21.197 €</strong> y <strong>19.820,57 €</strong>, respectivamente; tras los pagos de diciembre ambos cierran el año en <strong>23.124 €</strong>. Son importes de la tabla y sirven para visualizar el calendario, no para calcular una nómina real.</p>\n<p>Por eso el promedio mensual y el dinero disponible en una fecha concreta responden a preguntas distintas. El promedio resume el año; el acumulado ayuda a prever cuándo entra el dinero. Si tienes pagos periódicos, observa las filas de cada mes y no uses el promedio anual como si fuera el abono bancario garantizado en todas las mensualidades.</p>\n"
      },
      {
        "id": "que-hace-el-motor-con-el-numero-de-pagas",
        "title": "Qué hace el motor con el número de pagas",
        "html": "<p>La calculadora recibe el bruto anual y los datos del perfil, estima el neto anual y presenta dos divisiones: promedio mensual y neto por paga. Al elegir 12 o 14, el neto anual de este caso permanece igual; cambia el número por el que se divide para mostrar el neto por paga. El motor no conoce los meses en que se ingresan las extras ni transforma el importe en doce nóminas ordinarias y dos nóminas extraordinarias.</p>\n<p>Para formar la tabla, se ejecutó el motor con las opciones 12 y 14. Después, se distribuyó el resultado mensual en los meses: un neto por paga cada mes en la primera columna y, en la segunda, una paga adicional en junio y diciembre. El acumulado conserva los decimales internos del resultado y solo se redondea para presentar cada celda.</p>\n"
      },
      {
        "id": "las-12-pagas-incluyen-las-extraordinarias",
        "title": "¿Las 12 pagas incluyen las extraordinarias?",
        "html": "<p>En esta distribución, sí: los doce pagos iguales representan el neto anual repartido a lo largo de los doce meses, como si las pagas extraordinarias estuvieran prorrateadas. El motor no verifica si esa distribución es la acordada ni calcula el prorrateo de una nómina real.</p>\n<p>En la columna de 14 pagas, el ejemplo sitúa doce pagos ordinarios y dos extras, en junio y diciembre. El importe de cada paga parte del neto por paga que devuelve el motor; en esos dos meses se suman dos pagos. Es una forma de visualizar el calendario solicitado, no una liquidación real.</p>\n<p>El artículo 31 del Estatuto de los Trabajadores reconoce dos gratificaciones extraordinarias: una con ocasión de Navidad y otra en el mes fijado por convenio colectivo o acuerdo. Establece que puede acordarse en convenio colectivo su prorrateo en las doce mensualidades. Por tanto, tener doce abonos no basta para deducir qué incluye cada uno: comprueba lo que se aplica a tu caso en el convenio y el contrato. No se puede concluir por esta simulación que una modalidad corresponda automáticamente a todas las nóminas.</p>\n"
      },
      {
        "id": "como-afecta-a-tu-presupuesto",
        "title": "Cómo afecta a tu presupuesto",
        "html": "<ul>\n<li><strong>Reserva parte de las pagas extra</strong> para gastos anuales o irregulares, en vez de comprometerlas enteras en gastos fijos mensuales.</li>\n<li><strong>Compara ofertas por el total anual</strong>, el salario fijo y los conceptos variables antes de fijarte en el importe de una paga.</li>\n<li><strong>Revisa el contrato:</strong> comprueba si se indican 12 o 14 pagos, si las extras se prorratean y cuándo se abonan. Para entender retenciones y deducciones, consulta la guía de <a href=\"/guias/retencion-irpf-nomina-renta/\">IRPF en nómina y declaración de la renta</a>.</li>\n</ul>\n<blockquote>\n<p><strong>Sobre el autor:</strong> CuentaClara es un proyecto de Mario Galindo, que vive en Murcia, España. Para contactar, proponer una corrección o enviar una sugerencia, escribe a <a href=\"mailto:cuentaclaracalc@gmail.com\">cuentaclaracalc@gmail.com</a>.</p>\n</blockquote>\n<p><strong>Datos revisados: 23 de noviembre de 2026.</strong></p>\n"
      }
    ],
    "headings": [
      {
        "id": "calendario-mensual-con-extras-en-junio-y-diciembre",
        "title": "Calendario mensual con extras en junio y diciembre"
      },
      {
        "id": "como-leer-los-importes-acumulados",
        "title": "Cómo leer los importes acumulados"
      },
      {
        "id": "que-hace-el-motor-con-el-numero-de-pagas",
        "title": "Qué hace el motor con el número de pagas"
      },
      {
        "id": "las-12-pagas-incluyen-las-extraordinarias",
        "title": "¿Las 12 pagas incluyen las extraordinarias?"
      },
      {
        "id": "como-afecta-a-tu-presupuesto",
        "title": "Cómo afecta a tu presupuesto"
      }
    ],
    "faqs": [
      {
        "question": "¿Las 12 pagas incluyen las extraordinarias?",
        "answer": "La tabla representa doce pagos iguales. El motor solo divide el neto anual entre el número de pagas; no comprueba si el convenio acuerda prorratear las extraordinarias."
      },
      {
        "question": "¿Por qué en junio y diciembre aparecen dos pagos en el escenario de 14 pagas?",
        "answer": "La distribución ilustrativa coloca una paga ordinaria y una extraordinaria en cada uno de esos meses. El motor no calcula fechas ni importes reales de nómina."
      },
      {
        "question": "¿Cobrar en 14 pagas aumenta el neto anual?",
        "answer": "No por sí solo. Con el mismo bruto anual y los mismos datos, el motor obtiene el mismo neto anual; cambia el importe y el calendario de cada pago."
      },
      {
        "question": "¿El neto por paga será exactamente el de mi nómina?",
        "answer": "No necesariamente. Es una estimación media del motor; no calcula la retención mensual real ni la distribución de tu nómina."
      }
    ],
    "relatedCalculators": [
      {
        "label": "Calculadora de sueldo neto",
        "url": "/sueldo-neto/"
      }
    ],
    "sources": [
      {
        "label": "Estatuto de los Trabajadores, artículo 31 (BOE)",
        "url": "https://www.boe.es/buscar/act.php?id=BOE-A-2015-11430#a31"
      }
    ]
  },
  {
    "slug": "que-incluye-un-finiquito-y-que-no",
    "title": "Qué incluye un finiquito y qué no",
    "summary": "Sigue un caso paso a paso para separar salario pendiente, vacaciones, pagas extra e indemnización.",
    "author": "Mario Galindo",
    "publishedAt": "23 de noviembre de 2026",
    "updatedAt": "23 de noviembre de 2026",
    "publishedAtIso": "2026-11-23",
    "updatedAtIso": "2026-11-23",
    "leadHtml": "<p>En el caso de ejemplo, la calculadora estima <strong>3.123,29 € de finiquito</strong>: 2.465,75 € de salario pendiente y 657,53 € por 8 días de vacaciones. Suponemos 12 pagas con las extras prorrateadas, así que no queda una paga extra separada pendiente. Como es una baja voluntaria, la indemnización estimada es <strong>0 €</strong>.</p>\n<p>La clave es no mezclar conceptos: el finiquito liquida importes ya devengados y no cobrados; la indemnización, si corresponde según la causa, va aparte. El motor muestra ambas cantidades separadas, pero no decide qué días de vacaciones se han generado ni calcula por sí solo la parte proporcional de las pagas extra.</p>\n<blockquote>\n<p><strong>Estimación orientativa:</strong> el resultado depende de los días y cantidades que introduzcas; no sustituye la revisión de la liquidación real.</p>\n</blockquote>\n",
    "sections": [
      {
        "id": "el-caso-que-datos-se-introducen",
        "title": "El caso: qué datos se introducen",
        "html": "<p>Imaginemos a una persona con salario bruto anual de <strong>30.000 €</strong> que comunica una baja voluntaria con fecha de fin <strong>30 de septiembre de 2026</strong>. Para poder reproducir el ejemplo, suponemos <strong>12 pagas con las extras prorrateadas</strong>, <strong>30 días de salario pendientes</strong> y <strong>8 días de vacaciones no disfrutadas</strong>. La fecha de inicio del contrato es <strong>1 de mayo de 2022</strong>.</p>\n<p>En la <a href=\"/calculadora-finiquito-indemnizacion/\">calculadora de finiquito e indemnización</a>, introduce estos valores:</p>\n<table>\n<thead>\n<tr>\n<th>Campo del motor</th>\n<th align=\"right\">Entrada del caso</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>Salario bruto anual</td>\n<td align=\"right\">30.000 €</td>\n</tr>\n<tr>\n<td>Pagas del supuesto</td>\n<td align=\"right\">12, con extras prorrateadas</td>\n</tr>\n<tr>\n<td>Días de salario pendientes</td>\n<td align=\"right\">30</td>\n</tr>\n<tr>\n<td>Días de vacaciones no disfrutadas</td>\n<td align=\"right\">8</td>\n</tr>\n<tr>\n<td>Pagas extra pendientes</td>\n<td align=\"right\">0 €</td>\n</tr>\n<tr>\n<td>Fecha de inicio</td>\n<td align=\"right\">01/05/2022</td>\n</tr>\n<tr>\n<td>Fecha de fin</td>\n<td align=\"right\">30/09/2026</td>\n</tr>\n<tr>\n<td>Causa de extinción</td>\n<td align=\"right\">Baja voluntaria</td>\n</tr>\n</tbody></table>\n<p>Los 30 días son el salario de septiembre que suponemos aún no abonado; los 8 días se justifican en el paso de vacaciones. La persona cobra 12 veces al año porque en este supuesto las extras ya se prorratean; por eso el campo de pagas extra pendientes es 0 €.</p>\n<p>El motor calcula el salario diario dividiendo el salario bruto anual entre <strong>365</strong>; la guía de uso de la calculadora indica que ese salario anual incluye las pagas extra, por lo que su importe medio ya queda repartido a lo largo del año. El campo de extra pendiente se añade aparte. Con 14 pagos sin prorratear puede haber solapamiento: no introduzcas en ambos campos la misma cantidad. La herramienta no ofrece un ajuste para separar los componentes; si no puedes comprobar que el importe pendiente está separado de la base anual usada, no tomes el total como una liquidación fiable.</p>\n"
      },
      {
        "id": "paso-1-localizar-el-salario-que-falta-por-cobrar",
        "title": "Paso 1: localizar el salario que falta por cobrar",
        "html": "<p>El motor obtiene un salario diario de <strong>82,19 €</strong> a partir del salario bruto anual indicado. Con 30 días pendientes, calcula <strong>2.465,75 €</strong> de salario pendiente. En esta simulación, los días se introducen directamente: no se determina automáticamente qué días del último mes están pagados ni se consulta el calendario de nómina.</p>\n<p>Comprueba hasta qué fecha se ha abonado el salario ordinario. El ejemplo supone que la nómina de agosto está pagada y que los 30 días de septiembre siguen pendientes. Si la empresa ya ha abonado parte del mes, ajusta los días para no contar dos veces el mismo periodo.</p>\n"
      },
      {
        "id": "paso-2-anadir-las-vacaciones-pendientes",
        "title": "Paso 2: añadir las vacaciones pendientes",
        "html": "<p>Para explicar de dónde salen los <strong>8 días</strong>, supongamos que el contrato reconoce <strong>30 días naturales</strong> de vacaciones por año completo y que el periodo de cómputo de este ejemplo coincide con el año natural. Desde el 1 de enero hasta el 30 de septiembre han transcurrido nueve meses: <strong>30 × 9 ÷ 12 = 22,5 días generados</strong>. Si la persona ya ha disfrutado <strong>14,5 días</strong>, el saldo es <strong>22,5 − 14,5 = 8 días pendientes</strong>. Esta regla de tres es el supuesto ilustrativo de la guía, no una fórmula universal; el artículo 38 establece que la duración se pacta en convenio o contrato y que no puede ser inferior a treinta días naturales al año, pero no fija esta operación mensual para todos los casos.</p>\n<p>Al introducir los 8 días, el motor estima <strong>657,53 €</strong> con el mismo salario diario. La herramienta no calcula el saldo vacacional. El artículo 38 del Estatuto regula las vacaciones anuales retribuidas; el SEPE explica que, si quedan días sin disfrutar al terminar el contrato, se abonan en la liquidación o finiquito. Contrasta los días disfrutados y pendientes con el registro de vacaciones y con el contrato o convenio aplicable.</p>\n<p>Para entender cuánto pueden cambiar las vacaciones y las pagas en una nómina a lo largo del año, consulta también <a href=\"/guias/12-o-14-pagas-que-cambia-en-tu-sueldo/\">12 o 14 pagas: qué cambia de verdad en tu sueldo</a>. La guía explica el reparto del salario, no determina el saldo vacacional de este ejemplo.</p>\n"
      },
      {
        "id": "paso-3-comprobar-como-se-cobran-las-pagas-extra",
        "title": "Paso 3: comprobar cómo se cobran las pagas extra",
        "html": "<p>Este caso elige <strong>12 pagas con las extras prorrateadas</strong>: los 30.000 € anuales ya se reparten entre los pagos del año y el campo de extra pendiente se deja en <strong>0 €</strong>. El motor divide el salario anual entre 365 para obtener el salario diario e incorpora las pagas en esa base; no calcula el calendario ni verifica si el prorrateo se acordó.</p>\n<p>El artículo 31 reconoce dos gratificaciones extraordinarias y contempla que su prorrateo en doce mensualidades pueda acordarse en convenio colectivo. El número de pagos, por sí solo, no permite saber qué se acordó en un contrato concreto. Comprueba la nómina, el contrato y el convenio. La guía de <a href=\"/guias/salario-bruto-neto/\">salario bruto y salario neto</a> explica cómo interpretar el bruto anual y las pagas.</p>\n"
      },
      {
        "id": "paso-4-leer-el-resultado-sin-sumar-conceptos-dos-veces",
        "title": "Paso 4: leer el resultado sin sumar conceptos dos veces",
        "html": "<p>Con las entradas del caso, el resultado del motor queda así:</p>\n<table>\n<thead>\n<tr>\n<th>Concepto</th>\n<th align=\"right\">Resultado del motor</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>Salario diario usado por el motor</td>\n<td align=\"right\">82,19 €</td>\n</tr>\n<tr>\n<td>Salario pendiente (30 días)</td>\n<td align=\"right\">2.465,75 €</td>\n</tr>\n<tr>\n<td>Vacaciones no disfrutadas (8 días)</td>\n<td align=\"right\">657,53 €</td>\n</tr>\n<tr>\n<td>Pagas extra pendientes</td>\n<td align=\"right\">0,00 €</td>\n</tr>\n<tr>\n<td><strong>Finiquito estimado</strong></td>\n<td align=\"right\"><strong>3.123,29 €</strong></td>\n</tr>\n<tr>\n<td>Indemnización por baja voluntaria</td>\n<td align=\"right\">0,00 €</td>\n</tr>\n<tr>\n<td><strong>Total estimado</strong></td>\n<td align=\"right\"><strong>3.123,29 €</strong></td>\n</tr>\n</tbody></table>\n<p>El desglose se reproduce con salario anual de 30.000 €, 12 pagas con extras prorrateadas, 30 días de salario pendientes, 8 días de vacaciones, 0 € de extras pendientes, inicio el 1 de mayo de 2022, fin el 30 de septiembre de 2026 y causa «Baja voluntaria».</p>\n<p>El finiquito es el subtotal que reúne las partidas pendientes; no vuelvas a sumarlo a cada línea. En este escenario, el motor devuelve 0 € de indemnización por baja voluntaria.</p>\n"
      },
      {
        "id": "comparar-la-misma-liquidacion-con-un-despido-objetivo",
        "title": "Comparar la misma liquidación con un despido objetivo",
        "html": "<p>Sin cambiar salario, fechas ni cantidades pendientes, ejecuta el motor otra vez y selecciona «Despido objetivo». El resultado conserva el mismo finiquito y calcula aparte una indemnización distinta de cero:</p>\n<table>\n<thead>\n<tr>\n<th>Causa elegida en el motor</th>\n<th align=\"right\">Finiquito</th>\n<th align=\"right\">Indemnización</th>\n<th align=\"right\">Total</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>Baja voluntaria</td>\n<td align=\"right\">3.123,29 €</td>\n<td align=\"right\">0,00 €</td>\n<td align=\"right\">3.123,29 €</td>\n</tr>\n<tr>\n<td>Despido objetivo</td>\n<td align=\"right\">3.123,29 €</td>\n<td align=\"right\">7.260,27 €</td>\n<td align=\"right\">10.383,56 €</td>\n</tr>\n</tbody></table>\n<p>La indemnización de la segunda fila corresponde al cálculo del motor para un despido objetivo: <strong>20 días de salario por año de servicio</strong>, según el artículo 53 del Estatuto de los Trabajadores. Otros tipos de despido se calculan de otra forma; aquí no se ofrecen cifras para ellos. La tabla reproduce una simulación y no determina si un caso real cumple los requisitos para calificarse como despido objetivo.</p>\n<p><strong>Alcance de los importes:</strong> todas las cantidades de los dos escenarios son brutas. A los conceptos salariales del finiquito se les aplican las cotizaciones y retenciones de IRPF que correspondan; esta guía y el motor no calculan esos descuentos ni el líquido final.</p>\n"
      },
      {
        "id": "lo-que-el-calculo-no-resuelve",
        "title": "Lo que el cálculo no resuelve",
        "html": "<p>La herramienta no lee nóminas ni contratos, no determina si el motivo declarado coincide con la calificación legal de la extinción y no interpreta convenios o salarios variables.</p>\n<p>El artículo 49.2 del Estatuto de los Trabajadores prevé que, al comunicar la extinción, se acompañe una propuesta del documento de liquidación de las cantidades adeudadas. Compara ese documento con los conceptos y periodos que ya tienes registrados. Si existe una diferencia, pide el detalle del cálculo antes de dar por buena una cifra que no puedas reconstruir.</p>\n"
      },
      {
        "id": "comprobaciones-antes-de-firmar",
        "title": "Comprobaciones antes de firmar",
        "html": "<ul>\n<li>Confirma la fecha de baja y hasta qué día está abonado el salario ordinario.</li>\n<li>Contrasta los días de vacaciones pendientes con el saldo que te comunica la empresa.</li>\n<li>Revisa si las pagas extra se pagan aparte o se prorratean y cómo se obtiene el importe pendiente.</li>\n<li>Comprueba que cada concepto del documento de liquidación aparece una sola vez.</li>\n<li>Separa el finiquito de cualquier indemnización y verifica que la causa de extinción introducida sea la correcta.</li>\n<li>Guarda las nóminas y justificantes que respaldan cada cantidad introducida.</li>\n</ul>\n<blockquote>\n<p><strong>Sobre el autor:</strong> CuentaClara es un proyecto de Mario Galindo, que vive en Murcia, España. Para contactar, proponer una corrección o enviar una sugerencia, escribe a <a href=\"mailto:cuentaclaracalc@gmail.com\">cuentaclaracalc@gmail.com</a>.</p>\n</blockquote>\n<p><strong>Datos revisados: 23 de noviembre de 2026.</strong></p>\n"
      }
    ],
    "headings": [
      {
        "id": "el-caso-que-datos-se-introducen",
        "title": "El caso: qué datos se introducen"
      },
      {
        "id": "paso-1-localizar-el-salario-que-falta-por-cobrar",
        "title": "Paso 1: localizar el salario que falta por cobrar"
      },
      {
        "id": "paso-2-anadir-las-vacaciones-pendientes",
        "title": "Paso 2: añadir las vacaciones pendientes"
      },
      {
        "id": "paso-3-comprobar-como-se-cobran-las-pagas-extra",
        "title": "Paso 3: comprobar cómo se cobran las pagas extra"
      },
      {
        "id": "paso-4-leer-el-resultado-sin-sumar-conceptos-dos-veces",
        "title": "Paso 4: leer el resultado sin sumar conceptos dos veces"
      },
      {
        "id": "comparar-la-misma-liquidacion-con-un-despido-objetivo",
        "title": "Comparar la misma liquidación con un despido objetivo"
      },
      {
        "id": "lo-que-el-calculo-no-resuelve",
        "title": "Lo que el cálculo no resuelve"
      },
      {
        "id": "comprobaciones-antes-de-firmar",
        "title": "Comprobaciones antes de firmar"
      }
    ],
    "faqs": [
      {
        "question": "¿Finiquito e indemnización son lo mismo?",
        "answer": "No. El finiquito reúne las cantidades devengadas que quedan por liquidar. La indemnización es un concepto distinto, ligado a determinadas causas de extinción; en el caso de baja voluntaria de esta guía, el motor devuelve 0 €."
      },
      {
        "question": "¿La calculadora determina cuántos días de vacaciones tengo pendientes?",
        "answer": "No. Hay que introducir el número de días. El motor calcula su importe con el salario diario que obtiene del salario bruto anual."
      },
      {
        "question": "¿El motor calcula la parte proporcional de las pagas extra?",
        "answer": "No. En el caso ilustrativo de 12 pagas con extras prorrateadas, se introduce 0 € como extra pendiente; el motor no comprueba el acuerdo ni calcula el prorrateo."
      },
      {
        "question": "¿El resultado es el importe neto que recibiré?",
        "answer": "No. El motor solo suma los conceptos que introduces; no lee tu nómina ni el documento de liquidación."
      }
    ],
    "relatedCalculators": [
      {
        "label": "Calculadora de finiquito e indemnización",
        "url": "/calculadora-finiquito-indemnizacion/"
      }
    ],
    "sources": [
      {
        "label": "Estatuto de los Trabajadores, artículo 31: gratificaciones extraordinarias (BOE)",
        "url": "https://www.boe.es/buscar/act.php?id=BOE-A-2015-11430#a31"
      },
      {
        "label": "Estatuto de los Trabajadores, artículo 38: vacaciones anuales (BOE)",
        "url": "https://www.boe.es/buscar/act.php?id=BOE-A-2015-11430#a38"
      },
      {
        "label": "Estatuto de los Trabajadores, artículo 49: extinción del contrato (BOE)",
        "url": "https://www.boe.es/buscar/act.php?id=BOE-A-2015-11430#a49"
      },
      {
        "label": "Estatuto de los Trabajadores, artículo 53: despido objetivo (BOE)",
        "url": "https://www.boe.es/buscar/act.php?id=BOE-A-2015-11430#a53"
      },
      {
        "label": "SEPE: vacaciones no disfrutadas y liquidación o finiquito",
        "url": "https://www.sepe.es/HomeSepe/preguntas-frecuentes/detalle-pregunta?detail=/preguntas/prestaciones-por-desempleo/pago-y-cuant-a/cobro-el-paro-desde-el-dia-siguiente-al-que-dejo-de-trabajar-o-tengo-que-esperar-al-fin-del-periodo-de-vacaciones-no-disfrutadas-o-a-estar-de-alta-medica-si-me-encuentro-de-baja-medica"
      },
      {
        "label": "Seguridad Social: vacaciones no disfrutadas y abonadas al extinguirse el contrato",
        "url": "https://www.seg-social.es/wps/portal/wss/internet/PortalEducativo/Profesores/Unidad6/pess602/edu_001163?changeLanguage=es"
      },
      {
        "label": "Agencia Tributaria: retenciones del IRPF",
        "url": "https://sede.agenciatributaria.gob.es/Sede/Retenciones.shtml"
      }
    ]
  },
  {
    "slug": "tin-tae-comisiones-prestamo-personal",
    "title": "TIN, comisiones y TAE: cómo comparar un préstamo personal",
    "summary": "Compara seis escenarios de un préstamo de 10.000 € a 48 meses y distingue cuota, intereses, comisión de apertura y coste total.",
    "author": "Mario Galindo",
    "publishedAt": "23 de noviembre de 2026",
    "updatedAt": "23 de noviembre de 2026",
    "publishedAtIso": "2026-11-23",
    "updatedAtIso": "2026-11-23",
    "leadHtml": "<p>Para un préstamo de <strong>10.000 € a 48 meses</strong>, pasar del 6 % al 8 % TIN eleva el coste de financiación de <strong>1.272,82 € a 1.718,19 €</strong>: <strong>445,37 € más</strong>. Llegar al 10 % lo eleva a <strong>2.174,00 €</strong>, <strong>901,18 € más</strong> que al 6 %. La comisión de apertura del 2 % suma <strong>200 €</strong>; en estos escenarios pesa menos que subir el TIN.</p>\n<p>La comparación entre filas también importa: al 6 % con comisión, el coste es <strong>1.472,82 €</strong>; al 8 % sin comisión, <strong>1.718,19 €</strong>, es decir, <strong>245,37 € más</strong>. Para este ejemplo, reducir el TIN compensa más que eliminar la comisión por sí sola.</p>\n<blockquote>\n<p><strong>Estimación orientativa:</strong> las cifras describen un modelo matemático con los parámetros indicados; una oferta real puede incluir condiciones y costes que esta calculadora no modela.</p>\n</blockquote>\n",
    "sections": [
      {
        "id": "seis-escenarios-para-el-mismo-prestamo",
        "title": "Seis escenarios para el mismo préstamo",
        "html": "<p>Los seis casos varían el TIN y la comisión de apertura, manteniendo iguales los demás parámetros:</p>\n<table>\n<thead>\n<tr>\n<th align=\"right\">TIN anual</th>\n<th align=\"right\">Comisión de apertura</th>\n<th align=\"right\">Cuota mensual (primera / última)</th>\n<th align=\"right\">Coste total de financiación</th>\n</tr>\n</thead>\n<tbody><tr>\n<td align=\"right\">6 %</td>\n<td align=\"right\">0 % (0 €)</td>\n<td align=\"right\">234,85 € / 234,87 €</td>\n<td align=\"right\">1.272,82 €</td>\n</tr>\n<tr>\n<td align=\"right\">6 %</td>\n<td align=\"right\">2 % (200 €)</td>\n<td align=\"right\">234,85 € / 234,87 €</td>\n<td align=\"right\">1.472,82 €</td>\n</tr>\n<tr>\n<td align=\"right\">8 %</td>\n<td align=\"right\">0 % (0 €)</td>\n<td align=\"right\">244,13 € / 244,08 €</td>\n<td align=\"right\">1.718,19 €</td>\n</tr>\n<tr>\n<td align=\"right\">8 %</td>\n<td align=\"right\">2 % (200 €)</td>\n<td align=\"right\">244,13 € / 244,08 €</td>\n<td align=\"right\">1.918,19 €</td>\n</tr>\n<tr>\n<td align=\"right\">10 %</td>\n<td align=\"right\">0 % (0 €)</td>\n<td align=\"right\">253,63 € / 253,39 €</td>\n<td align=\"right\">2.174,00 €</td>\n</tr>\n<tr>\n<td align=\"right\">10 %</td>\n<td align=\"right\">2 % (200 €)</td>\n<td align=\"right\">253,63 € / 253,39 €</td>\n<td align=\"right\">2.374,00 €</td>\n</tr>\n</tbody></table>\n<p><strong>Parámetros reproducibles:</strong> importe de <strong>10.000 €</strong>, plazo de <strong>48 meses</strong>, sistema <strong>francés</strong>, <strong>0 €</strong> de gastos iniciales y <strong>0 €</strong> de coste adicional mensual. El coste total de financiación suma intereses y comisión de apertura. Las cuotas se muestran como primera / última para reflejar el redondeo del motor.</p>\n<p>Las diferencias de céntimos entre primera y última cuota se deben al redondeo de cada periodo; el motor ajusta la amortización final para cancelar el saldo. Todos los importes de la tabla son salidas de <code>calculatePersonalLoan</code>.</p>\n"
      },
      {
        "id": "que-cambia-mas-el-tipo-o-la-comision",
        "title": "Qué cambia más: el tipo o la comisión",
        "html": "<p>Compara primero las filas sin comisión. Al pasar del 6 % al 8 %, el coste total de financiación sube de 1.272,82 € a 1.718,19 €, una diferencia de 445,37 €. Como ambas filas tienen comisión cero y los demás costes también son cero, esa diferencia corresponde al interés adicional del escenario con el TIN más alto. Al 10 %, el coste llega a 2.174,00 €: son 901,18 € más que al 6 %.</p>\n<p>La comisión produce un efecto menor en este ejemplo. En cada pareja con el mismo TIN, pasar del 0 % al 2 % añade 200 € al coste de financiación: al 6 %, de 1.272,82 € a 1.472,82 €; al 8 %, de 1.718,19 € a 1.918,19 €; y al 10 %, de 2.174,00 € a 2.374,00 €. La cuota no cambia porque la comisión se paga aparte y no se suma al capital.</p>\n<p>La comparación cruzada confirma el orden: el caso del 8 % sin comisión (1.718,19 €) cuesta 245,37 € más que el del 6 % con comisión (1.472,82 €). Por tanto, con estos importes y plazos, reducir el TIN tiene más efecto que quitar la comisión del 2 %. La diferencia entre ofertas reales puede ser otra si cambian el plazo o los gastos.</p>\n"
      },
      {
        "id": "la-tae-para-comparar-ofertas",
        "title": "La TAE para comparar ofertas",
        "html": "<p>La <strong>TAE</strong> expresa en porcentaje anual el coste de una operación e incorpora el interés y los gastos o comisiones que correspondan. Por eso es la cifra adecuada para comparar ofertas con condiciones distintas: reúne más elementos del coste que el TIN por sí solo. Esta tabla, en cambio, compara el TIN y la comisión de apertura por separado para mostrar el efecto de cada uno bajo los mismos parámetros.</p>\n<p>El motor de CuentaClara <strong>no calcula la TAE</strong>: su coste total de financiación es una cantidad en euros, no un porcentaje anual. Para estimarla a partir del importe, el plazo, el tipo y los costes aplicables, utiliza el <a href=\"https://clientebancario.bde.es/pcb/es/menu-horizontal/podemosayudarte/simuladores/calculo_tae_prestamo_personal.html\">simulador de TAE del Banco de España</a>. El simulador publica sus hipótesis; la TAE final de una entidad puede variar según las condiciones concretas de su oferta.</p>\n"
      },
      {
        "id": "reproduce-la-tabla-en-la-calculadora",
        "title": "Reproduce la tabla en la calculadora",
        "html": "<p>Abre la <a href=\"/calculadora-prestamo-personal/\">calculadora de préstamo personal</a> e introduce estos valores:</p>\n<ol>\n<li><strong>Importe solicitado:</strong> 10.000 €.</li>\n<li><strong>TIN anual:</strong> primero 6 %, después 8 % y finalmente 10 %.</li>\n<li><strong>Plazo:</strong> cuatro años y cero meses adicionales (48 cuotas).</li>\n<li><strong>Sistema:</strong> francés, el valor predeterminado de la herramienta.</li>\n<li><strong>Comisión de apertura:</strong> 0 % para una pasada y 2 % para la otra.</li>\n<li><strong>Gastos iniciales y coste adicional mensual:</strong> 0 € en ambos campos.</li>\n</ol>\n<p>Anota para cada cálculo la primera y la última cuota y el coste total de financiación. Al comparar dos ofertas, introduce también los gastos que se vayan a cobrar; no los incluyas en la comisión si ya aparecen en otro campo. Comprueba que el capital recibido y el plazo coinciden con la documentación de la entidad.</p>\n<p>Para reconstruir una fila, selecciona el TIN indicado y ejecuta el cálculo una vez con comisión cero y otra con comisión del 2 %. Repite ambas pruebas para cada tipo, sin cambiar el importe, el plazo, el sistema ni los demás costes. En el resultado, usa «Coste total de financiación» para comparar lo que cuesta el crédito; no lo confundas con el total devuelto en cuotas, que también incluye el principal prestado. Las cifras de esta tabla corresponden a seis ejecuciones separadas del mismo motor.</p>\n"
      },
      {
        "id": "que-mirar-antes-de-firmar",
        "title": "Qué mirar antes de firmar",
        "html": "<ul>\n<li><strong>Importe recibido:</strong> confirma si la entidad entrega el capital solicitado completo o descuenta algún coste al inicio. En el ejemplo, el motor presupone que se reciben los 10.000 € íntegros.</li>\n<li><strong>TIN, TAE y plazo:</strong> anota las condiciones de la oferta y verifica que comparas el mismo importe, periodicidad y duración. No elijas solo por la cuota más baja.</li>\n<li><strong>Comisión de apertura:</strong> revisa el porcentaje o importe en euros, cuándo se paga y si la documentación indica que se financia. La calculadora de esta página la suma aparte; no supone que se añada al capital.</li>\n<li><strong>Otros gastos:</strong> pregunta qué gastos iniciales, productos asociados o costes periódicos son obligatorios para obtener esas condiciones. Incluye los aplicables al comparar el coste, evitando contarlos dos veces.</li>\n<li><strong>Sistema, calendario y amortización anticipada:</strong> confirma cómo se amortiza la deuda, cuándo se pagan las cuotas y qué condiciones aplican si devuelves parte o todo antes de tiempo. Estos escenarios no incluyen ese posible coste.</li>\n<li><strong>Presupuesto mensual real:</strong> compara la cuota con el dinero disponible después de gastos habituales, no solo con el salario bruto. Para estimar el neto, consulta las guías de <a href=\"/guias/salario-bruto-neto/\">salario bruto y salario neto</a> y <a href=\"/guias/retencion-irpf-nomina-renta/\">retención de IRPF y declaración de la renta</a>.</li>\n</ul>\n<blockquote>\n<p><strong>Sobre el autor:</strong> CuentaClara es un proyecto de Mario Galindo, que vive en Murcia, España. Para contactar, proponer una corrección o enviar una sugerencia, escribe a <a href=\"mailto:cuentaclaracalc@gmail.com\">cuentaclaracalc@gmail.com</a>.</p>\n</blockquote>\n<p><strong>Datos revisados: 23 de noviembre de 2026.</strong></p>\n"
      }
    ],
    "headings": [
      {
        "id": "seis-escenarios-para-el-mismo-prestamo",
        "title": "Seis escenarios para el mismo préstamo"
      },
      {
        "id": "que-cambia-mas-el-tipo-o-la-comision",
        "title": "Qué cambia más: el tipo o la comisión"
      },
      {
        "id": "la-tae-para-comparar-ofertas",
        "title": "La TAE para comparar ofertas"
      },
      {
        "id": "reproduce-la-tabla-en-la-calculadora",
        "title": "Reproduce la tabla en la calculadora"
      },
      {
        "id": "que-mirar-antes-de-firmar",
        "title": "Qué mirar antes de firmar"
      }
    ],
    "faqs": [
      {
        "question": "¿La calculadora de CuentaClara calcula la TAE?",
        "answer": "No. Muestra cuotas, intereses y los costes que introduces, pero no calcula la TAE."
      },
      {
        "question": "¿La comisión de apertura cambia la cuota mensual?",
        "answer": "En el modelo de CuentaClara, no. La comisión se calcula como porcentaje del capital solicitado y se añade aparte a los costes; no se financia ni se incorpora a la cuota."
      },
      {
        "question": "¿Por qué la primera y la última cuota no coinciden exactamente?",
        "answer": "Las cuotas y los saldos se redondean a céntimos en cada periodo. En el último pago, el motor ajusta la amortización para cancelar el saldo que quede."
      },
      {
        "question": "¿Basta con comparar el TIN de dos ofertas?",
        "answer": "No. Comprueba también el importe recibido, el plazo, las comisiones, los gastos vinculados y las condiciones completas de cada oferta."
      }
    ],
    "relatedCalculators": [
      {
        "label": "Calculadora de préstamo personal",
        "url": "/calculadora-prestamo-personal/"
      }
    ],
    "sources": [
      {
        "label": "Banco de España: cuidado con el coste de la financiación (TIN y TAE)",
        "url": "https://clientebancario.bde.es/pcb/es/blog/Cuidado_con_el_6edceea38293961.html"
      },
      {
        "label": "Banco de España: simulador de la TAE de un préstamo personal",
        "url": "https://clientebancario.bde.es/pcb/es/menu-horizontal/podemosayudarte/simuladores/calculo_tae_prestamo_personal.html"
      },
      {
        "label": "Banco de España: comparadores y simuladores financieros",
        "url": "https://clientebancario.bde.es/pcb/es/menu-horizontal/actualidadeducac/educacion-financiera/comparadores-y-simuladores/"
      }
    ]
  },
  {
    "slug": "salario-bruto-neto",
    "title": "Salario bruto y salario neto en España: qué cambia de una cifra a otra",
    "summary": "Aprende a leer una oferta de salario, distinguir las deducciones de una nómina y comparar pagas con un ejemplo reproducible.",
    "author": "Mario Galindo",
    "publishedAt": "20 de noviembre de 2026",
    "updatedAt": "20 de noviembre de 2026",
    "publishedAtIso": "2026-11-20",
    "updatedAtIso": "2026-11-20",
    "leadHtml": "<p>Con <strong>30.000 € brutos al año en 14 pagas</strong>, el motor de CuentaClara estima <strong>23.124 € netos al año</strong>, equivalentes a <strong>1.927 € al mes de media</strong> o unos <strong>1.651,71 € por paga</strong>. El promedio mensual divide el neto anual entre doce; no significa que las catorce transferencias sean iguales. A continuación se explica qué se descuenta, se comparan cinco salarios y se muestran ejemplos para distintas situaciones familiares y laborales.</p>\n<blockquote>\n<p><strong>Alcance de las cifras:</strong> son salidas del modelo actual de CuentaClara, que simplifica cotizaciones e IRPF y no calcula una nómina ni la retención oficial de cada persona. Contrasta los datos vigentes con las fuentes oficiales enlazadas al final.</p>\n</blockquote>\n",
    "sections": [
      {
        "id": "bruto-anual-pagas-y-neto",
        "title": "Bruto anual, pagas y neto",
        "html": "<p>El bruto anual es la retribución antes de deducciones. Si una oferta indica 30.000 €, pregunta si incluye complementos y qué parte es fija: un bonus condicionado no equivale a salario garantizado. En 12 pagas, 30.000 € se reparten en 2.500 € brutos por pago; en 14, el promedio aritmético es 2.142,86 €. El calendario de pagas extraordinarias puede hacer que cada nómina difiera de ese promedio.</p>\n<p>El neto resta cotizaciones del trabajador e IRPF del bruto, junto con otras partidas que pueda tener una nómina concreta. Para las personas y condiciones de la tabla, el modelo calcula 1.950 € de Seguridad Social y 4.926 € de IRPF sobre 30.000 €; quedan 23.124 €. El IRPF no es una cotización: es un impuesto distinto, cuyo pago anticipado en nómina se regulariza en la declaración. La <a href=\"/guias/retencion-irpf-nomina-renta/\">guía sobre retención de IRPF y declaración de la renta</a> explica esa diferencia.</p>\n"
      },
      {
        "id": "cinco-salarios-con-el-mismo-perfil",
        "title": "Cinco salarios con el mismo perfil",
        "html": "<p>En todos los casos se introducen 35 años, contrato indefinido, 14 pagas, ningún hijo, sin discapacidad y sin otras rentas no exentas por encima del umbral del formulario. «Descuentos» suma Seguridad Social e IRPF del motor; el porcentaje se calcula sobre el bruto anual.</p>\n<table>\n<thead>\n<tr>\n<th align=\"right\">Bruto anual</th>\n<th align=\"right\">Neto anual</th>\n<th align=\"right\">Neto medio mensual (÷12)</th>\n<th align=\"right\">Descuentos totales</th>\n<th align=\"right\">Descuentos / bruto</th>\n</tr>\n</thead>\n<tbody><tr>\n<td align=\"right\">18.000 €</td>\n<td align=\"right\">16.454,18 €</td>\n<td align=\"right\">1.371,18 €</td>\n<td align=\"right\">1.545,82 €</td>\n<td align=\"right\">8,59 %</td>\n</tr>\n<tr>\n<td align=\"right\">24.000 €</td>\n<td align=\"right\">19.197,00 €</td>\n<td align=\"right\">1.599,75 €</td>\n<td align=\"right\">4.803,00 €</td>\n<td align=\"right\">20,01 %</td>\n</tr>\n<tr>\n<td align=\"right\">30.000 €</td>\n<td align=\"right\">23.124,00 €</td>\n<td align=\"right\">1.927,00 €</td>\n<td align=\"right\">6.876,00 €</td>\n<td align=\"right\">22,92 %</td>\n</tr>\n<tr>\n<td align=\"right\">40.000 €</td>\n<td align=\"right\">29.655,00 €</td>\n<td align=\"right\">2.471,25 €</td>\n<td align=\"right\">10.345,00 €</td>\n<td align=\"right\">25,86 %</td>\n</tr>\n<tr>\n<td align=\"right\">50.000 €</td>\n<td align=\"right\">35.545,50 €</td>\n<td align=\"right\">2.962,13 €</td>\n<td align=\"right\">14.454,50 €</td>\n<td align=\"right\">28,91 %</td>\n</tr>\n</tbody></table>\n<p>Para repetir la comparación, abre la <a href=\"/sueldo-neto/\">calculadora de sueldo neto</a> e introduce el importe bruto de cada fila. Mantén 14 pagas, 35 años, contrato indefinido, ningún hijo, sin discapacidad y sin otras rentas no exentas por encima del umbral indicado en el formulario. Anota el neto anual y divide por doce para obtener el promedio mensual; resta ese neto al bruto para hallar los descuentos y expresa la diferencia como porcentaje del bruto. Por ejemplo, para 40.000 €, el resultado de la tabla deja 29.655 € netos: 10.345 € de descuentos, el 25,86 % del bruto.</p>\n"
      },
      {
        "id": "nomina-ilustrativa-de-30-000",
        "title": "Nómina ilustrativa de 30.000 €",
        "html": "<p>La siguiente tabla muestra una <strong>vista mensual equivalente de doce meses</strong>: divide los totales anuales del motor entre doce. No es el líquido real de una nómina en 14 pagas. Con catorce pagos, 30.000 € equivalen a 2.142,86 € brutos por paga y el promedio neto por paga calculado es 1.651,71 €. El motor no distribuye la cotización y el IRPF según el calendario real de nóminas.</p>\n<table>\n<thead>\n<tr>\n<th>Concepto</th>\n<th align=\"right\">Total anual del modelo</th>\n<th align=\"right\">Equivalente mensual (÷12)</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>Devengos salariales brutos</td>\n<td align=\"right\">30.000,00 €</td>\n<td align=\"right\">2.500,00 €</td>\n</tr>\n<tr>\n<td>Base de cotización anual usada por el modelo</td>\n<td align=\"right\">30.000,00 €</td>\n<td align=\"right\">2.500,00 €</td>\n</tr>\n<tr>\n<td>Contingencias comunes (4,70 %)</td>\n<td align=\"right\">−1.410,00 €</td>\n<td align=\"right\">−117,50 €</td>\n</tr>\n<tr>\n<td>Desempleo, contrato indefinido (1,55 %)</td>\n<td align=\"right\">−465,00 €</td>\n<td align=\"right\">−38,75 €</td>\n</tr>\n<tr>\n<td>Formación profesional (0,10 %)</td>\n<td align=\"right\">−30,00 €</td>\n<td align=\"right\">−2,50 €</td>\n</tr>\n<tr>\n<td>Mecanismo de Equidad Intergeneracional (0,15 %)</td>\n<td align=\"right\">−45,00 €</td>\n<td align=\"right\">−3,75 €</td>\n</tr>\n<tr>\n<td>Total de cotizaciones del trabajador</td>\n<td align=\"right\">−1.950,00 €</td>\n<td align=\"right\">−162,50 €</td>\n</tr>\n<tr>\n<td>IRPF estimado, distribuido como promedio</td>\n<td align=\"right\">−4.926,00 €</td>\n<td align=\"right\">−410,50 €</td>\n</tr>\n<tr>\n<td>Líquido resultante del modelo</td>\n<td align=\"right\">23.124,00 €</td>\n<td align=\"right\">1.927,00 €</td>\n</tr>\n</tbody></table>\n<p>Las líneas de cotización suman 6,50 % de la base anual usada por el motor. La columna mensual facilita ver la resta: 2.500 € menos 162,50 € de cotización y 410,50 € de IRPF deja 1.927 €. Las retenciones reales pueden variar entre periodos; revisa las bases y conceptos de tu propia nómina.</p>\n"
      },
      {
        "id": "tres-comparaciones-con-30-000-brutos",
        "title": "Tres comparaciones con 30.000 € brutos",
        "html": "<p>Los siguientes casos mantienen 35 años, 14 pagas, contrato indefinido y el resto de datos del perfil base, salvo el factor que se compara:</p>\n<ol>\n<li><strong>Un hijo frente a ninguno.</strong> Con cero hijos, el neto es 23.124 €. Con un descendiente que da derecho al mínimo, compartido con otra persona progenitora, el motor da 23.352 €: 228 € más al año, o 19 € de promedio mensual. El resultado depende del derecho al mínimo y de si se comparte.</li>\n<li><strong>Discapacidad reconocida del 33 %.</strong> El neto pasa a 24.744 €, frente a 23.124 € sin discapacidad: 1.620 € más al año (135 € al mes de promedio). El caso no marca movilidad reducida; el motor aplica sus supuestos para ese grado.</li>\n<li><strong>Contrato temporal frente a indefinido.</strong> El neto del caso indefinido es 23.124 €; con contrato temporal, 23.113,50 €. La diferencia del modelo es −10,50 € al año: la cotización social calculada pasa de 1.950 € a 1.965 €.</li>\n</ol>\n"
      },
      {
        "id": "errores-habituales-al-comparar-ofertas",
        "title": "Errores habituales al comparar ofertas",
        "html": "<ul>\n<li><strong>Comparar solo el sueldo mensual.</strong> 30.000 € en 12 pagas son 2.500 € brutos por paga; en 14, 2.142,86 € de promedio. Compara primero el total anual.</li>\n<li><strong>Creer que al subir de tramo se puede cobrar menos neto.</strong> El IRPF es progresivo: el tipo superior se aplica a la parte que cae en ese tramo, no a todo el salario. En la tabla, al pasar de 30.000 € a 40.000 €, el neto del modelo sube de 23.124 € a 29.655 €; aumenta el descuento medio, pero no cae el neto.</li>\n<li><strong>Confundir retención con impuesto final.</strong> La retención es un pago a cuenta; la declaración suma los ingresos y circunstancias del ejercicio. Consulta la <a href=\"/guias/retencion-irpf-nomina-renta/\">guía de retención de IRPF</a> para ver el recorrido.</li>\n<li><strong>Contar un variable como garantizado.</strong> Si 4.000 € dependen de objetivos, no los compares como si fueran parte fija de la oferta.</li>\n<li><strong>Sumar cotizaciones e IRPF como si fueran lo mismo.</strong> En el ejemplo de 30.000 €, son 1.950 € y 4.926 € respectivamente, con reglas y finalidad diferentes.</li>\n</ul>\n"
      },
      {
        "id": "como-revisar-una-oferta",
        "title": "Cómo revisar una oferta",
        "html": "<p>Pide el salario fijo anual, los complementos y las condiciones del variable por separado. Confirma si las pagas extra se abonan aparte o se prorratean: un anuncio de «2.500 € al mes» puede significar 30.000 € anuales en 12 pagos, no 35.000 € en 14. Si recibes dos ofertas, anualiza los conceptos garantizados antes de comparar el neto mensual.</p>\n<p>Introduce después los datos en la <a href=\"/sueldo-neto/\">calculadora de sueldo neto</a> y conserva el perfil usado. Si la oferta cambia de 30.000 € a 40.000 €, la tabla estima 544,25 € más de neto medio al mes (2.471,25 € frente a 1.927 €), bajo el mismo perfil del motor. Al recibir la nómina, compara cada línea con el contrato y pregunta por diferencias concretas. Para una retención personalizada, utiliza el servicio de la Agencia Tributaria y revisa la <a href=\"/como-se-calcula/\">metodología de CuentaClara</a>.</p>\n"
      },
      {
        "id": "que-no-debe-concluirse-de-un-simulador",
        "title": "Qué no debe concluirse de un simulador",
        "html": "<p>El resultado no determina cuánto retendrá tu empresa en cada nómina ni el importe final de tu declaración.<br>Tampoco decide qué oferta te conviene: pueden cambiar jornada, horario, variables y beneficios.<br>Para un caso concreto, contrasta los datos con la AEAT y con tu nómina.</p>\n<h3>Sobre el autor</h3>\n<p>CuentaClara es un proyecto de <strong>Mario Galindo</strong>, que vive en <strong>Murcia, España</strong>. Para proponer una corrección o hacer una consulta, escribe a <strong><a href=\"mailto:cuentaclaracalc@gmail.com\">cuentaclaracalc@gmail.com</a></strong>. Para entender por qué la retención de una nómina puede diferir de la renta, continúa con la <a href=\"/guias/retencion-irpf-nomina-renta/\">guía sobre retención de IRPF y declaración</a>.</p>\n"
      }
    ],
    "headings": [
      {
        "id": "bruto-anual-pagas-y-neto",
        "title": "Bruto anual, pagas y neto"
      },
      {
        "id": "cinco-salarios-con-el-mismo-perfil",
        "title": "Cinco salarios con el mismo perfil"
      },
      {
        "id": "nomina-ilustrativa-de-30-000",
        "title": "Nómina ilustrativa de 30.000 €"
      },
      {
        "id": "tres-comparaciones-con-30-000-brutos",
        "title": "Tres comparaciones con 30.000 € brutos"
      },
      {
        "id": "errores-habituales-al-comparar-ofertas",
        "title": "Errores habituales al comparar ofertas"
      },
      {
        "id": "como-revisar-una-oferta",
        "title": "Cómo revisar una oferta"
      },
      {
        "id": "que-no-debe-concluirse-de-un-simulador",
        "title": "Qué no debe concluirse de un simulador"
      }
    ],
    "faqs": [
      {
        "question": "¿El salario bruto anual incluye las pagas extra?",
        "answer": "Sí. El salario bruto anual acordado reúne la retribución bruta de todo el año, incluidas las pagas extraordinarias. Que se cobre en doce o catorce pagos cambia el calendario y el importe de cada paga, no el total anual pactado."
      },
      {
        "question": "¿El salario neto de la calculadora será igual al de mi nómina?",
        "answer": "No necesariamente. La calculadora ofrece una estimación con información limitada y no reproduce todos los datos personales, fiscales, autonómicos ni el procedimiento oficial de retenciones. La nómina y el certificado anual de retenciones son las referencias de tu caso."
      },
      {
        "question": "¿La retención de IRPF es un impuesto distinto de la cotización?",
        "answer": "No. La cotización financia el sistema de Seguridad Social y la retención de IRPF es un pago a cuenta del impuesto sobre la renta. Son conceptos diferentes y aparecen separados en la nómina."
      }
    ],
    "relatedCalculators": [
      {
        "label": "Calculadora de sueldo neto",
        "url": "/sueldo-neto/"
      },
      {
        "label": "Calculadora de finiquito e indemnización",
        "url": "/calculadora-finiquito-indemnizacion/"
      }
    ],
    "sources": [
      {
        "label": "Agencia Tributaria: retenciones",
        "url": "https://sede.agenciatributaria.gob.es/Sede/Retenciones.shtml"
      },
      {
        "label": "Seguridad Social: bases y tipos de cotización",
        "url": "https://www.seg-social.es/wps/portal/wss/internet/Trabajadores/CotizacionRecaudacionTrabajadores/36537"
      },
      {
        "label": "Ley del Impuesto sobre la Renta de las Personas Físicas (BOE)",
        "url": "https://www.boe.es/buscar/act.php?id=BOE-A-2006-20764"
      }
    ]
  },
  {
    "slug": "retencion-irpf-nomina-renta",
    "title": "Retención de IRPF en la nómina: por qué no es la declaración de la renta",
    "summary": "Sigue el recorrido del dinero retenido durante el año y entiende cómo se compara con el impuesto anual al presentar la declaración.",
    "author": "Mario Galindo",
    "publishedAt": "20 de noviembre de 2026",
    "updatedAt": "20 de noviembre de 2026",
    "publishedAtIso": "2026-11-20",
    "updatedAtIso": "2026-11-20",
    "leadHtml": "<p>La retención de IRPF de la nómina es un pago a cuenta, no el impuesto anual definitivo. La empresa descuenta e ingresa anticipos durante el ejercicio; después, la declaración reúne las rentas y circunstancias que correspondan y calcula si queda una diferencia por pagar o devolver.</p>\n<blockquote>\n<p><strong>Alcance:</strong> la calculadora de CuentaClara estima una cuota anual simplificada para orientar sobre el sueldo neto. No calcula la retención que debe aplicar una empresa ni el resultado de tu declaración.</p>\n</blockquote>\n",
    "sections": [
      {
        "id": "de-la-nomina-a-la-declaracion-un-recorrido",
        "title": "De la nómina a la declaración: un recorrido",
        "html": "<p>La empresa calcula la retención de cada pago de acuerdo con el procedimiento reglamentario y los datos disponibles sobre la retribución prevista y las circunstancias comunicadas por la persona trabajadora. No basta con aplicar un porcentaje fijo al sueldo mensual: si cambia el salario previsto, el tiempo de trabajo o la información personal relevante, el cálculo puede revisarse. La retención que aparece en la nómina se ingresa a la Administración como pago a cuenta del IRPF.</p>\n<p>Al cerrar el ejercicio, cada pagador comunica cuánto abonó y retuvo. La suma puede diferir de la previsión inicial: quizá hubo dos empleos sucesivos, un bonus o meses sin trabajar. En la declaración se analizan conjuntamente las rentas del año y las circunstancias del contribuyente, en lugar de mirar cada nómina por separado. Por eso el porcentaje retenido sobre el salario no tiene por qué coincidir con el tipo efectivo anual.</p>\n<p>Si trabajaste para dos empresas, no compares únicamente el porcentaje que aparece en la última nómina con el resultado de la declaración. Reúne las nóminas y los certificados de retenciones de ambos pagadores; cada documento cubre solo lo que pagó esa empresa. Los datos fiscales de la AEAT permiten revisar ingresos y anticipos comunicados antes de confirmar el borrador.</p>\n<p>La declaración determina la cuota que corresponde según las reglas del ejercicio y después descuenta los pagos a cuenta, incluidas las retenciones soportadas. De forma simplificada:</p>\n<blockquote>\n<p><strong>Resultado de la declaración = cuota anual − pagos a cuenta</strong></p>\n</blockquote>\n<p>Si las retenciones y otros pagos a cuenta superan la cuota, puede resultar una devolución. Si no llegan a cubrirla, puede salir una cantidad a ingresar. Una devolución no demuestra por sí sola que la empresa se equivocara, y haber tenido retenciones todos los meses tampoco garantiza que el resultado sea a devolver. La operación explica la diferencia final, pero el importe concreto depende de los datos y reglas de la declaración.</p>\n"
      },
      {
        "id": "por-que-te-puede-salir-a-pagar",
        "title": "Por qué te puede salir a pagar",
        "html": "<ul>\n<li><strong>Dos pagadores o cambio de empresa.</strong> Cada empresa puede calcular la retención considerando solo lo que prevé pagarte; al sumar los empleos, las retenciones conjuntas pueden quedar por debajo de la cuota anual. <em>Ejemplo: trabajas para una empresa hasta junio y empiezas en otra en julio.</em></li>\n<li><strong>Otras rentas.</strong> Ingresos distintos del sueldo pueden aumentar la cuota y no siempre llevan retención suficiente. <em>Ejemplo: además de la nómina, cobras un alquiler durante parte del año.</em></li>\n<li><strong>Variable no prevista.</strong> Un pago variable puede elevar el total anual por encima de la previsión usada para calcular los anticipos. <em>Ejemplo: recibes un bonus que no estaba incluido en el salario previsto al inicio del año.</em></li>\n<li><strong>Datos personales desactualizados.</strong> Si comunicaste una circunstancia que reducía la retención y ya no se cumple, el anticipo puede ser inferior al correspondiente a tus datos actuales. <em>Ejemplo: la empresa sigue aplicando datos familiares que han cambiado.</em></li>\n<li><strong>Retención voluntariamente baja.</strong> Si pediste que te aplicaran un porcentaje inferior al cálculo ordinario, quizá hayas ingresado menos a cuenta durante el año. <em>Ejemplo: solicitaste reducir voluntariamente la retención que te propuso la empresa.</em></li>\n</ul>\n"
      },
      {
        "id": "por-que-te-puede-salir-a-devolver",
        "title": "Por qué te puede salir a devolver",
        "html": "<ul>\n<li><strong>Retención superior a la cuota final.</strong> Si la empresa retuvo más de lo que resulta al calcular el ejercicio completo, la diferencia puede salir a devolver. <em>Ejemplo: tus ingresos finales fueron inferiores a los previstos cuando se fijó el porcentaje.</em></li>\n<li><strong>Cambio familiar durante el año.</strong> Una circunstancia familiar puede modificar el resultado y quizá no se reflejó desde el primer pago. <em>Ejemplo: comunicas un nacimiento a mitad de año y revisas su efecto al presentar la declaración.</em></li>\n<li><strong>Deducciones autonómicas.</strong> Una deducción aplicable en tu comunidad puede reducir la cuota aunque no aparezca en la nómina. <em>Ejemplo: cumples los requisitos de una deducción autonómica que no se aplica mediante la retención mensual.</em></li>\n<li><strong>Aportaciones a sistemas de previsión.</strong> Una aportación con derecho a reducción puede cambiar la base liquidable; revisa las condiciones y límites vigentes. <em>Ejemplo: haces aportaciones individuales a un plan de pensiones que la empresa no conoce.</em></li>\n<li><strong>Ingresos inferiores a los previstos.</strong> Si trabajaste menos meses o cobraste menos variable, las retenciones pueden superar la cuota final. <em>Ejemplo: el contrato termina antes de acabar el año y no tienes otro empleo.</em></li>\n</ul>\n"
      },
      {
        "id": "ejemplo-con-dos-pagadores",
        "title": "Ejemplo con dos pagadores",
        "html": "<p>Si cambias de empresa a mitad de año, revisa por separado los certificados de retenciones de ambas. La declaración suma los ingresos y pagos a cuenta de los dos pagadores; no basta con mirar el último porcentaje de la nómina. El ejemplo numérico se completará con los resultados contrastados del simulador oficial de la AEAT.</p>\n"
      },
      {
        "id": "que-puedes-hacer-durante-el-ano",
        "title": "Qué puedes hacer durante el año",
        "html": "<ol>\n<li><strong>Comunica tus circunstancias.</strong> Entrega a tu empresa el <a href=\"https://sede.agenciatributaria.gob.es/Sede/procedimientos/G603.shtml\">modelo 145 de la AEAT</a> si procede y actualízalo cuando cambien los datos. Se entrega al pagador, no se presenta en la Agencia Tributaria.</li>\n<li><strong>Pide una retención mayor si lo necesitas.</strong> Si prevés un bonus, un cambio de empresa u otros ingresos, puedes solicitar por escrito un tipo superior para reducir la posibilidad de que los anticipos se queden cortos.</li>\n<li><strong>Guarda documentos.</strong> Conserva las nóminas y el certificado anual de retenciones de cada pagador. Comprueba en los datos fiscales que figuren todos los ingresos y pagos a cuenta.</li>\n</ol>\n"
      },
      {
        "id": "estas-obligado-a-declarar",
        "title": "¿Estás obligado a declarar?",
        "html": "<p>Los límites dependen del ejercicio y del tipo de renta. Para la <strong>declaración de Renta 2025, presentada en 2026</strong>, la AEAT indica estos límites principales para rendimientos del trabajo:</p>\n<ul>\n<li><strong>22.000 € anuales</strong>, como regla general si hay un solo pagador. Se mantiene el límite si hay varios pagadores cuando lo cobrado del segundo y restantes, ordenados por cuantía, no supera en conjunto <strong>1.500 €</strong>.</li>\n<li><strong>15.876 € anuales</strong> en ciertos supuestos, entre ellos varios pagadores cuando se supera el límite anterior, pensiones compensatorias, anualidades por alimentos no exentas o pagadores no obligados a retener.</li>\n<li>Si se obtienen exclusivamente las rentas indicadas por la AEAT, existen límites separados: <strong>1.600 €</strong> conjuntos para determinados rendimientos del capital mobiliario y ganancias sometidos a retención; <strong>1.000 €</strong> conjuntos para ciertas rentas imputadas y ayudas. También hay una regla de rentas totales de hasta <strong>1.000 €</strong> y pérdidas patrimoniales inferiores a <strong>500 €</strong> para los casos previstos por la AEAT.</li>\n</ul>\n<p>Hay excepciones importantes: las personas titulares del ingreso mínimo vital y quienes integran su unidad de convivencia deben declarar; también quienes hayan estado de alta como autónomos durante el ejercicio. Además, ejercitar determinados derechos a reducción o deducción —por ejemplo, aportaciones a sistemas de previsión social— puede implicar obligación. Estos límites no cubren todos los casos: consulta la página de <a href=\"https://sede.agenciatributaria.gob.es/Sede/Ayuda/25Presentacion/100/2.html\">obligación de declarar de la AEAT</a> y el <a href=\"https://www.boe.es/buscar/act.php?id=BOE-A-2006-20764#a96\">artículo 96 de la Ley del IRPF</a> para el ejercicio aplicable. Tener una declaración a devolver no elimina por sí solo la obligación de presentarla.</p>\n"
      },
      {
        "id": "que-aporta-una-calculadora-de-sueldo-neto",
        "title": "Qué aporta una calculadora de sueldo neto",
        "html": "<p>La <a href=\"/sueldo-neto/\">calculadora de sueldo neto</a> estima el neto anual a partir de datos limitados; no predice la retención de cada nómina. En un ejemplo con 30.000 € brutos, su resultado orientativo no sustituye los certificados de dos empleadores ni incorpora automáticamente alquileres, deducciones autonómicas o todas las circunstancias familiares. La <a href=\"/como-se-calcula/\">metodología de CuentaClara</a> detalla sus supuestos. Para comparar bruto y neto, consulta también la guía de <a href=\"/guias/salario-bruto-neto/\">diferencia entre salario bruto y neto</a>.</p>\n"
      },
      {
        "id": "sobre-el-autor-y-revision",
        "title": "Sobre el autor y revisión",
        "html": "<blockquote>\n<p><strong>CuentaClara</strong> es un proyecto de <strong>Mario Galindo</strong>, que vive en <strong>Murcia, España</strong>. Para proponer una corrección o hacer una consulta, escribe a <strong><a href=\"mailto:cuentaclaracalc@gmail.com\">cuentaclaracalc@gmail.com</a></strong>.</p>\n</blockquote>\n<p><strong>Datos revisados: 20 de noviembre de 2026.</strong></p>\n"
      }
    ],
    "headings": [
      {
        "id": "de-la-nomina-a-la-declaracion-un-recorrido",
        "title": "De la nómina a la declaración: un recorrido"
      },
      {
        "id": "por-que-te-puede-salir-a-pagar",
        "title": "Por qué te puede salir a pagar"
      },
      {
        "id": "por-que-te-puede-salir-a-devolver",
        "title": "Por qué te puede salir a devolver"
      },
      {
        "id": "ejemplo-con-dos-pagadores",
        "title": "Ejemplo con dos pagadores"
      },
      {
        "id": "que-puedes-hacer-durante-el-ano",
        "title": "Qué puedes hacer durante el año"
      },
      {
        "id": "estas-obligado-a-declarar",
        "title": "¿Estás obligado a declarar?"
      },
      {
        "id": "que-aporta-una-calculadora-de-sueldo-neto",
        "title": "Qué aporta una calculadora de sueldo neto"
      },
      {
        "id": "sobre-el-autor-y-revision",
        "title": "Sobre el autor y revisión"
      }
    ],
    "faqs": [
      {
        "question": "¿Que me devuelvan dinero significa que la empresa retuvo de más?",
        "answer": "No necesariamente. La declaración compara los pagos a cuenta con el resultado anual de todos los elementos que deban incluirse. Una devolución puede deberse a que los anticipos superaron la cuota final o a otros componentes de la declaración."
      },
      {
        "question": "¿Puede salir a pagar aunque haya tenido retenciones todos los meses?",
        "answer": "Sí. La retención es un anticipo, no una liquidación definitiva. Si el total ingresado a cuenta es inferior al resultado anual que corresponda, la declaración puede arrojar una diferencia a ingresar."
      },
      {
        "question": "¿Una calculadora de sueldo neto calcula mi retención mensual?",
        "answer": "No. CuentaClara estima una cuota anual simplificada para obtener un neto orientativo; no reproduce el procedimiento de retenciones de la AEAT ni todos los datos de tu nómina."
      },
      {
        "question": "¿Cuándo estoy obligado a presentar la declaración de la renta?",
        "answer": "Depende del ejercicio, del tipo y la cuantía de tus rentas y de circunstancias como tener varios pagadores o haber trabajado como autónomo. Consulta los límites oficiales de la campaña correspondiente y el apartado de esta guía."
      }
    ],
    "relatedCalculators": [
      {
        "label": "Calculadora de sueldo neto",
        "url": "/sueldo-neto/"
      },
      {
        "label": "Cómo se calcula la estimación de sueldo neto",
        "url": "/como-se-calcula/"
      }
    ],
    "sources": [
      {
        "label": "Agencia Tributaria: retenciones",
        "url": "https://sede.agenciatributaria.gob.es/Sede/Retenciones.shtml"
      },
      {
        "label": "Agencia Tributaria: obligación de declarar (Renta 2025)",
        "url": "https://sede.agenciatributaria.gob.es/Sede/Ayuda/25Presentacion/100/2.html"
      },
      {
        "label": "Agencia Tributaria: modelo 145",
        "url": "https://sede.agenciatributaria.gob.es/Sede/procedimientos/G603.shtml"
      },
      {
        "label": "Ley del IRPF, artículo 99 (pagos a cuenta) (BOE)",
        "url": "https://www.boe.es/buscar/act.php?id=BOE-A-2006-20764#a99"
      },
      {
        "label": "Ley del IRPF, artículo 96 (obligación de declarar) (BOE)",
        "url": "https://www.boe.es/buscar/act.php?id=BOE-A-2006-20764#a96"
      },
      {
        "label": "Reglamento del IRPF: procedimiento general de retención (BOE)",
        "url": "https://www.boe.es/buscar/act.php?id=BOE-A-2007-6820#a80"
      }
    ]
  }
];
