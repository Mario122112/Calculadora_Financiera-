export interface GuideSeoData {
  slug: string;
  title: string;
  summary: string;
  author: string;
  updatedAt: string;
  publishedAtIso: string;
  updatedAtIso: string;
  faqs: { question: string; answer: string }[];
}

export const GUIDE_SEO_DATA: readonly GuideSeoData[] = [
  {
    "slug": "fondo-emergencia-como-calcularlo",
    "title": "Fondo de emergencia: cuánto ahorrar y cómo empezar",
    "summary": "Aprende a calcular un colchón para imprevistos, separar gastos previsibles y elegir una meta adaptada a tu presupuesto.",
    "author": "Mario Galindo",
    "updatedAt": "19 de diciembre de 2026",
    "publishedAtIso": "2026-12-19",
    "updatedAtIso": "2026-12-19",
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
    ]
  },
  {
    "slug": "hipoteca-fija-variable-mixta-como-comparar",
    "title": "Hipoteca fija, variable o mixta: qué comparar antes de elegir",
    "summary": "Conoce cómo cambia el interés en cada modalidad, qué implica una revisión y qué datos necesitas para comparar ofertas.",
    "author": "Mario Galindo",
    "updatedAt": "19 de diciembre de 2026",
    "publishedAtIso": "2026-12-19",
    "updatedAtIso": "2026-12-19",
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
    ]
  },
  {
    "slug": "amortizar-anticipadamente-prestamo-personal",
    "title": "Amortizar antes un préstamo personal: ahorro, comisión y pasos",
    "summary": "Qué significa devolver antes un préstamo personal, qué conceptos pedir a la entidad y cómo valorar el ahorro frente a la liquidez.",
    "author": "Mario Galindo",
    "updatedAt": "30 de noviembre de 2026",
    "publishedAtIso": "2026-11-30",
    "updatedAtIso": "2026-11-30",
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
    ]
  },
  {
    "slug": "amortizar-hipoteca-reducir-cuota-o-plazo",
    "title": "Amortizar antes una hipoteca: ¿reducir cuota o acortar el plazo?",
    "summary": "Compara qué cambia al devolver capital antes de tiempo y qué revisar antes de elegir entre pagar menos al mes o terminar antes.",
    "author": "Mario Galindo",
    "updatedAt": "30 de noviembre de 2026",
    "publishedAtIso": "2026-11-30",
    "updatedAtIso": "2026-11-30",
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
    ]
  },
  {
    "slug": "calcular-pension-jubilacion-que-datos-revisar",
    "title": "Cómo estimar tu pensión de jubilación: edad, cotización y bases",
    "summary": "Entiende qué datos influyen en una estimación de pensión y cómo contrastarla con el simulador oficial de la Seguridad Social.",
    "author": "Mario Galindo",
    "updatedAt": "30 de noviembre de 2026",
    "publishedAtIso": "2026-11-30",
    "updatedAtIso": "2026-11-30",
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
    ]
  },
  {
    "slug": "gastos-comprar-vivienda-ahorro-inicial",
    "title": "Cuánto dinero necesitas para comprar una vivienda: entrada y gastos",
    "summary": "Separa la parte no financiada del precio, los impuestos y los gastos de compra para calcular cuánto ahorro inicial necesitarías.",
    "author": "Mario Galindo",
    "updatedAt": "30 de noviembre de 2026",
    "publishedAtIso": "2026-11-30",
    "updatedAtIso": "2026-11-30",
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
    ]
  },
  {
    "slug": "rentabilidad-real-ahorro-inflacion-costes",
    "title": "Rentabilidad real del ahorro: inflación, impuestos y comisiones",
    "summary": "Aprende a distinguir el crecimiento nominal del poder adquisitivo y a comparar escenarios después de inflación y costes.",
    "author": "Mario Galindo",
    "updatedAt": "30 de noviembre de 2026",
    "publishedAtIso": "2026-11-30",
    "updatedAtIso": "2026-11-30",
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
    ]
  },
  {
    "slug": "cuanto-crece-ahorro-aportaciones-mensuales",
    "title": "Cuánto crece tu ahorro con aportaciones mensuales: tabla a 10, 20 y 30 años",
    "summary": "Compara 27 escenarios hipotéticos de ahorro mensual y descubre cómo influyen el tiempo, las aportaciones y la rentabilidad.",
    "author": "Mario Galindo",
    "updatedAt": "25 de noviembre de 2026",
    "publishedAtIso": "2026-11-25",
    "updatedAtIso": "2026-11-25",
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
    ]
  },
  {
    "slug": "hipoteca-sistema-frances-amortizacion-constante",
    "title": "Hipoteca: sistema francés o amortización constante, cuánto cambia la cuota y el coste",
    "summary": "Compara cuota inicial, pago medio, intereses y capital pendiente en dos sistemas con el mismo préstamo.",
    "author": "Mario Galindo",
    "updatedAt": "23 de noviembre de 2026",
    "publishedAtIso": "2026-11-23",
    "updatedAtIso": "2026-11-23",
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
    ]
  },
  {
    "slug": "12-o-14-pagas-que-cambia-en-tu-sueldo",
    "title": "12 o 14 pagas: qué cambia de verdad en tu sueldo",
    "summary": "Compara el neto anual, el promedio mensual y el importe medio por paga con el mismo salario bruto anual.",
    "author": "Mario Galindo",
    "updatedAt": "23 de noviembre de 2026",
    "publishedAtIso": "2026-11-23",
    "updatedAtIso": "2026-11-23",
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
    ]
  },
  {
    "slug": "que-incluye-un-finiquito-y-que-no",
    "title": "Qué incluye un finiquito y qué no",
    "summary": "Sigue un caso paso a paso para separar salario pendiente, vacaciones, pagas extra e indemnización.",
    "author": "Mario Galindo",
    "updatedAt": "23 de noviembre de 2026",
    "publishedAtIso": "2026-11-23",
    "updatedAtIso": "2026-11-23",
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
    ]
  },
  {
    "slug": "tin-tae-comisiones-prestamo-personal",
    "title": "TIN, comisiones y TAE: cómo comparar un préstamo personal",
    "summary": "Compara seis escenarios de un préstamo de 10.000 € a 48 meses y distingue cuota, intereses, comisión de apertura y coste total.",
    "author": "Mario Galindo",
    "updatedAt": "23 de noviembre de 2026",
    "publishedAtIso": "2026-11-23",
    "updatedAtIso": "2026-11-23",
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
    ]
  },
  {
    "slug": "salario-bruto-neto",
    "title": "Salario bruto y salario neto en España: qué cambia de una cifra a otra",
    "summary": "Aprende a leer una oferta de salario, distinguir las deducciones de una nómina y comparar pagas con un ejemplo reproducible.",
    "author": "Mario Galindo",
    "updatedAt": "20 de noviembre de 2026",
    "publishedAtIso": "2026-11-20",
    "updatedAtIso": "2026-11-20",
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
    ]
  },
  {
    "slug": "retencion-irpf-nomina-renta",
    "title": "Retención de IRPF en la nómina: por qué no es la declaración de la renta",
    "summary": "Sigue el recorrido del dinero retenido durante el año y entiende cómo se compara con el impuesto anual al presentar la declaración.",
    "author": "Mario Galindo",
    "updatedAt": "20 de noviembre de 2026",
    "publishedAtIso": "2026-11-20",
    "updatedAtIso": "2026-11-20",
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
    ]
  }
];
