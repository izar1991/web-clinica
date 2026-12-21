# Portada, campañas y mutuas

Las rutas de los siete idiomas renderizan Home.astro. HomeTranslation.astro traduce los textos y atributos accesibles del árbol durante la compilación. Nunca interpreta las traducciones como HTML. Mantener cada frase de origen en los seis diccionarios de src/i18n/home. El fichero invariant.json conserva nombres propios, citas literales y direcciones. Los componentes que ya reciben textos traducidos pueden marcar su raíz con data-translated. Un texto nuevo sin traducir rompe la compilación.

## Nueva campaña

Añadir una entrada en src/data/campaigns.mjs. Usar un identificador nuevo, imagen, rutas sin prefijo de idioma, apertura inclusiva y cierre exclusivo con zona horaria, prioridad y cuatro campos por idioma (título, descripción, acción, ruta local). Mantener enabled en false hasta su aprobación. La prioridad más alta gana. En empate se usa el identificador por orden alfabético. Desactivar la entrada y volver a compilar retira la promoción. La visibilidad usa el reloj del navegador. La aceptación del pago y los importes los controla el servidor.

La tienda de Navidad admite castellano y catalán. El resto de los anuncios indican que la compra se abre en castellano. Para otra oferta usar una página y un catálogo versionados. No reutilizar códigos ni alterar el contrato de vales emitidos.

## Comprobaciones

Con Node 22.12 o posterior y Google Chrome, ejecutar npm ci, npm run build, node --test tests/*.mjs y npm run test:locales. Las PR y el despliegue ejecutan el control de portada, condiciones y mutuas a 375 y 1440 píxeles. La auditoría ampliada npm run audit:locales revisa además las rutas antiguas y señala también páginas monolingües. Sus incidencias deben revisarse por separado.

Se contrastan bloques, textos presentes, enlaces, recursos, números, dirección de lectura y propiedades CSS calculadas. Las comparaciones no certifican equivalencia semántica. Revisar las traducciones con un hablante competente y cotejar cualquier cambio de cobertura con las fichas públicas antes de publicar.

## Mutuas

src/data/networks.mjs relaciona cada grupo con especialidades, autorizaciones y submarcas. Verificar las fichas públicas de 04_mutuas_y_tarifas/mutuas. Famedic tiene restricciones. Allianz Salud y Allianz Partners son modalidades distintas. El aviso de Alan y el logotipo cambian el 1 de enero de 2027 a medianoche de Calafell. No usar baremos internos para textos públicos.
