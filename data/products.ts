export type Product = {
  id: string;
  name: string;
  shortLabel: string;
  sectionTitle: string;
  modalTitle: string;
  anchorLabel: string;
  ctaReference: string;
  descriptor: string;
  dosage: string;
  image: string;
  highlights: string[];
  isPlaceholder?: boolean;
};

export const products: Product[] = [
  {
    id: 'pt-141',
    name: 'PT-141',
    shortLabel: 'PT-141',
    sectionTitle: 'PT-141',
    modalTitle: 'PT-141',
    anchorLabel: 'PT-141',
    ctaReference: 'Ver ficha PT-141',
    descriptor: 'Activador neurofisiológico íntimo',
    dosage: '10 MG',
    image: '/products/pt-141.svg',
    highlights: [
      'Mejora del deseo y la respuesta sexual',
      'Estimulación del sistema nervioso relacionado con la libido',
      'Apoyo a la función sexual en hombres y mujeres',
      'Mejora de la confianza y bienestar íntimo',
      'Activación de respuestas fisiológicas naturales'
    ]
  },
  {
    id: 'kpv',
    name: 'KPV',
    shortLabel: 'KPV',
    sectionTitle: 'KPV',
    modalTitle: 'KPV',
    anchorLabel: 'KPV',
    ctaReference: 'Ver ficha KPV',
    descriptor: 'Soporte integral antiinflamatorio',
    dosage: '10 MG',
    image: '/products/kpv.svg',
    highlights: [
      'Potente efecto antiinflamatorio',
      'Apoyo a la salud intestinal y digestiva',
      'Regulación de la respuesta inmunológica',
      'Reducción de inflamación sistémica',
      'Mejora del bienestar gastrointestinal'
    ]
  },
  {
    id: 'dsip',
    name: 'DSIP',
    shortLabel: 'DSIP',
    sectionTitle: 'DSIP',
    modalTitle: 'DSIP',
    anchorLabel: 'DSIP',
    ctaReference: 'Ver ficha DSIP',
    descriptor: 'Descanso reparador',
    dosage: '10 MG',
    image: '/products/dsip.svg',
    highlights: [
      'Mejora profunda de la calidad del sueño',
      'Regulación de ciclos naturales de descanso',
      'Reducción del estrés y recuperación neuronal',
      'Apoyo al equilibrio hormonal nocturno',
      'Promoción de descanso reparador'
    ]
  },
  {
    id: 'nad-plus',
    name: 'NAD+',
    shortLabel: 'NAD+',
    sectionTitle: 'NAD+',
    modalTitle: 'NAD+',
    anchorLabel: 'NAD+',
    ctaReference: 'Ver ficha NAD+',
    descriptor: 'Regeneración celular',
    dosage: '10 MG',
    image: '/products/nad-plus.svg',
    highlights: [
      'Incremento de la energía celular',
      'Apoyo a la función mitocondrial',
      'Mejora del rendimiento cognitivo y claridad mental',
      'Apoyo a procesos de longevidad celular',
      'Optimización del metabolismo energético'
    ]
  },
  {
    id: 'tesamorelin',
    name: 'TESAMORELIN',
    shortLabel: 'TESAMORELIN',
    sectionTitle: 'TESAMORELIN',
    modalTitle: 'TESAMORELIN',
    anchorLabel: 'TESAMORELIN',
    ctaReference: 'Ver ficha TESAMORELIN',
    descriptor: 'Regeneración celular',
    dosage: '10 MG',
    image: '/products/tesamorelin.svg',
    highlights: [
      'Reducción de grasa visceral profunda',
      'Estimulación natural de la hormona de crecimiento',
      'Mejora de la composición corporal',
      'Apoyo al metabolismo lipídico',
      'Mayor definición corporal y balance hormonal'
    ]
  },
  {
    id: 'mots-c',
    name: 'MOTS-C',
    shortLabel: 'MOTS-C',
    sectionTitle: 'MOTS-C',
    modalTitle: 'MOTS-C',
    anchorLabel: 'MOTS-C',
    ctaReference: 'Ver ficha MOTS-C',
    descriptor: 'Regeneración celular',
    dosage: '10 MG',
    image: '/products/mots-c.svg',
    highlights: [
      'Activación del metabolismo celular y mejora del uso de energía',
      'Incremento de la resistencia física y capacidad metabólica',
      'Optimización de la sensibilidad a la insulina',
      'Apoyo a la salud mitocondrial y longevidad celular',
      'Mejora de la eficiencia energética del organismo'
    ]
  },
  {
    id: 'retatrutide',
    name: 'RETATRUTIDE',
    shortLabel: 'RETATRUTIDE',
    sectionTitle: 'RETATRUTIDE',
    modalTitle: 'RETATRUTIDE',
    anchorLabel: 'RETATRUTIDE',
    ctaReference: 'Ver ficha RETATRUTIDE',
    descriptor: 'Regeneración celular',
    dosage: '10 MG',
    image: '/products/retatrutide.svg',
    highlights: [
      'Reducción significativa de grasa corporal, especialmente visceral',
      'Disminución potente del apetito, facilitando el control calórico',
      'Mejora del metabolismo energético, aumentando el gasto calórico',
      'Optimización de la sensibilidad a la insulina, ayudando al control de la glucosa',
      'Pérdida de peso sostenida, con resultados más profundos que terapias GLP-1 tradicionales'
    ]
  },
  {
    id: 'reserved-slot',
    name: 'RESERVED SLOT',
    shortLabel: 'RESERVED SLOT',
    sectionTitle: 'RESERVED SLOT',
    modalTitle: 'RESERVED SLOT',
    anchorLabel: 'RESERVED SLOT',
    ctaReference: 'Próximamente',
    descriptor: 'Próximamente',
    dosage: '—',
    image: '/products/placeholder-product.svg',
    highlights: ['Placeholder card only', 'Hidden from navigation anchors if necessary', 'Easy to populate later'],
    isPlaceholder: true
  }
];

export const activeProducts = products.filter((product) => !product.isPlaceholder);
