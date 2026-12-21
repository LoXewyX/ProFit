import { options } from 'preact';

// Catalogues and bundled exercise names are loaded from per-language JSON chunks.
// Keep this new control translated even when an older locale catalogue is bundled.
const trackingOptionTranslations = {
  ca: {
    'Ignorar descansos': 'Ignora els descansos',
    'Vaso de hidratación': 'Got d’hidratació',
    'Inclina el dispositivo para mover el agua': 'Inclina el dispositiu per moure l’aigua',
    'Cámara': 'Càmera',
    'Ampliar foto': 'Ampliar foto',
    'Foto ampliada': 'Foto ampliada',
    'Cerrar imagen ampliada': 'Tanca la imatge ampliada',
    'Galería': 'Galeria',
    'Usa los iconos para añadir una imagen': 'Fes servir les icones per afegir una imatge',
    'Opciones de foto': 'Opcions de foto',
    'Incluir peso': 'Incloure el pes',
    'Unidad de medida': 'Unitat de mesura',
    'Porcentaje (%)': 'Percentatge (%)',
    'Peso': 'Pes',
    'Grasa corporal': 'Greix corporal',
    'Agua corporal': 'Aigua corporal',
    'Masa muscular': 'Massa muscular',
    'Masa ósea': 'Massa òssia',
    'Cintura': 'Cintura',
    'Pecho': 'Pit',
    'Masa muscular (%)': 'Massa muscular (%)',
    'Masa muscular (peso)': 'Massa muscular (pes)',
    'Grasa corporal (%)': 'Greix corporal (%)',
    'Grasa corporal (peso)': 'Greix corporal (pes)',
    'Agua corporal (%)': 'Aigua corporal (%)',
    'Agua corporal (peso)': 'Aigua corporal (pes)',
    'Masa ósea (%)': 'Massa òssia (%)',
    'Masa ósea (peso)': 'Massa òssia (pes)',
    'INTELIGENCIA ARTIFICIAL': 'INTEL·LIGÈNCIA ARTIFICIAL',
    'Activa el asistente y elige cómo quieres procesar tus consultas.': 'Activa l’assistent i tria com vols processar les consultes.',
    'Activar ProFit AI': 'Activa ProFit AI',
    'Asistente para rutinas, nutrición y funciones de la app': 'Assistent per a rutines, nutrició i funcions de l’aplicació',
    'Clave de API de Gemini': 'Clau de l’API de Gemini',
    'Se guarda en este dispositivo. En modo API, tus consultas e imágenes se envían a Google.': 'Es desa en aquest dispositiu. En mode API, les consultes i imatges s’envien a Google.',
    'Usar Gemini Nano en vez de la API': 'Fes servir Gemini Nano en lloc de l’API',
    'Se ejecuta en este dispositivo y no requiere una clave de API.': 'S’executa en aquest dispositiu i no necessita cap clau d’API.',
    'Compatible; Gemini Nano puede necesitar preparar el modelo la primera vez.': 'Compatible; Gemini Nano pot haver de preparar el model la primera vegada.',
    'Gemini Nano no es compatible con este dispositivo.': 'Gemini Nano no és compatible amb aquest dispositiu.',
    'Conectado a Gemini API': 'Connectat a Gemini API',
    'Falta configurar la clave de API': 'Falta configurar la clau de l’API',
    'Añade una clave de Gemini API en Perfil para usar el asistente.': 'Afegeix una clau de Gemini API a Perfil per fer servir l’assistent.',
    'Abrir Perfil': 'Obre Perfil',
    'Comprobando Gemini Nano…': 'S’està comprovant Gemini Nano…',
    'Disponible en este dispositivo': 'Disponible en aquest dispositiu',
    'Gemini Nano se puede descargar en este dispositivo': 'Es pot descarregar Gemini Nano en aquest dispositiu',
    'Gemini Nano se está descargando': 'S’està baixant Gemini Nano',
    'Gemini Nano no está disponible en este dispositivo': 'Gemini Nano no està disponible en aquest dispositiu',
    'Gemini Nano solo está disponible en Android compatible': 'Gemini Nano només està disponible en dispositius Android compatibles',
    'Tus consultas y fotos se procesan en el dispositivo y no se guardan en ProFit.': 'Les consultes i fotos es processen al dispositiu i no es desen a ProFit.',
    'Tus consultas e imágenes se envían a Google Gemini; no incluyas datos sensibles.': 'Les consultes i imatges s’envien a Google Gemini; no hi incloguis dades sensibles.',
    'Se guarda en este dispositivo. Una app estática no puede proteger la clave; el modo API envía a Google consultas, imágenes y contexto de entrenamiento.': 'Es desa en aquest dispositiu. Una aplicació estàtica no pot protegir la clau; el mode API envia a Google les consultes, les imatges i el context d’entrenament.',
    'Comprobando la compatibilidad de Gemini Nano…': 'S’està comprovant la compatibilitat de Gemini Nano…',
    'Gemini Nano procesa la consulta y la foto en este dispositivo; no se envían a Google.': 'Gemini Nano processa la consulta i la foto en aquest dispositiu; no s’envien a Google.',
    'El modo API envía a Google Gemini tu consulta, la imagen y el contexto de entrenamiento.': 'El mode API envia a Google Gemini la consulta, la imatge i el context d’entrenament.',
    'Tu asistente para entrenar y registrar tu progreso.': 'El teu assistent per entrenar i registrar el teu progrés.',
    'Gemini Nano necesita descargar el modelo en este dispositivo.': 'Gemini Nano necessita baixar el model en aquest dispositiu.',
    'Descargando modelo…': 'S’està baixant el model…',
    'Descargar modelo': 'Baixa el model',
    'No se pudo preparar Gemini Nano en este dispositivo.': 'No s’ha pogut preparar Gemini Nano en aquest dispositiu.',
    'No se pudo descargar Gemini Nano. Revisa AICore e inténtalo de nuevo.': 'No s’ha pogut baixar Gemini Nano. Revisa AICore i torna-ho a provar.',
    'Este asistente funciona con Gemini Nano en dispositivos Android compatibles. No envía tus fotos ni consultas a un servidor de ProFit.': 'Aquest assistent funciona amb Gemini Nano en dispositius Android compatibles. No envia les teves fotos ni consultes a cap servidor de ProFit.',
    'Activa o actualiza AICore en Android y vuelve a comprobar la disponibilidad de Gemini Nano.': 'Activa o actualitza AICore a Android i torna a comprovar la disponibilitat de Gemini Nano.',
    'Volver a comprobar': 'Torna-ho a comprovar',
    'Gemini Nano no está listo. Comprueba su disponibilidad e inténtalo de nuevo.': 'Gemini Nano no està a punt. Comprova’n la disponibilitat i torna-ho a provar.',
    'No se pudo conectar con Gemini API. Comprueba la conexión e inténtalo de nuevo.': 'No s’ha pogut connectar amb Gemini API. Comprova la connexió i torna-ho a provar.',
    'La clave de Gemini no es válida o no tiene acceso a la API.': 'La clau de Gemini no és vàlida o no té accés a l’API.',
    'Gemini API ha alcanzado el límite de solicitudes. Inténtalo más tarde.': 'Gemini API ha arribat al límit de sol·licituds. Torna-ho a provar més tard.',
    'Gemini API no pudo completar la solicitud.': 'Gemini API no ha pogut completar la sol·licitud.',
    'Gemini API está temporalmente saturada (503). La app reintentó la solicitud; vuelve a probar en un momento.': 'Gemini API està temporalment saturada (503). L’aplicació ha reintentat la sol·licitud; torna-ho a provar d’aquí a un moment.',
    'Gemini API no devolvió una respuesta.': 'Gemini API no ha retornat cap resposta.',
    'La IA está preparando una respuesta…': 'La IA està preparant una resposta…',
    'No se pudo generar una respuesta. Comprueba la configuración de IA e inténtalo de nuevo.': 'No s’ha pogut generar una resposta. Comprova la configuració de la IA i torna-ho a provar.',
  },
  en: {
    'Ignorar descansos': 'Skip rest timers',
    'Vaso de hidratación': 'Hydration glass',
    'Inclina el dispositivo para mover el agua': 'Tilt your device to move the water',
    'Cámara': 'Camera',
    'Ampliar foto': 'Enlarge photo',
    'Foto ampliada': 'Enlarged photo',
    'Cerrar imagen ampliada': 'Close enlarged image',
    'Galería': 'Gallery',
    'Usa los iconos para añadir una imagen': 'Use the icons to add an image',
    'Opciones de foto': 'Photo options',
    'Incluir peso': 'Include weight',
    'Unidad de medida': 'Measurement unit',
    'Porcentaje (%)': 'Percentage (%)',
    'Peso': 'Weight',
    'Grasa corporal': 'Body fat',
    'Agua corporal': 'Body water',
    'Masa muscular': 'Muscle mass',
    'Masa ósea': 'Bone mass',
    'Cintura': 'Waist',
    'Pecho': 'Chest',
    'Masa muscular (%)': 'Muscle mass (%)',
    'Masa muscular (peso)': 'Muscle mass (weight)',
    'Grasa corporal (%)': 'Body fat (%)',
    'Grasa corporal (peso)': 'Body fat (weight)',
    'Agua corporal (%)': 'Body water (%)',
    'Agua corporal (peso)': 'Body water (weight)',
    'Masa ósea (%)': 'Bone mass (%)',
    'Masa ósea (peso)': 'Bone mass (weight)',
    'INTELIGENCIA ARTIFICIAL': 'ARTIFICIAL INTELLIGENCE',
    'Activa el asistente y elige cómo quieres procesar tus consultas.': 'Enable the assistant and choose how your requests are processed.',
    'Activar ProFit AI': 'Enable ProFit AI',
    'Asistente para rutinas, nutrición y funciones de la app': 'Assistant for routines, nutrition, and app features',
    'Clave de API de Gemini': 'Gemini API key',
    'Se guarda en este dispositivo. En modo API, tus consultas e imágenes se envían a Google.': 'Stored on this device. In API mode, your prompts and images are sent to Google.',
    'Usar Gemini Nano en vez de la API': 'Use Gemini Nano instead of the API',
    'Se ejecuta en este dispositivo y no requiere una clave de API.': 'Runs on this device and does not need an API key.',
    'Compatible; Gemini Nano puede necesitar preparar el modelo la primera vez.': 'Compatible; Gemini Nano may need to prepare its model the first time.',
    'Gemini Nano no es compatible con este dispositivo.': 'Gemini Nano is not supported on this device.',
    'Conectado a Gemini API': 'Connected to Gemini API',
    'Falta configurar la clave de API': 'API key is not configured',
    'Añade una clave de Gemini API en Perfil para usar el asistente.': 'Add a Gemini API key in Profile to use the assistant.',
    'Abrir Perfil': 'Open Profile',
    'Comprobando Gemini Nano…': 'Checking Gemini Nano…',
    'Disponible en este dispositivo': 'Available on this device',
    'Gemini Nano se puede descargar en este dispositivo': 'Gemini Nano can be downloaded on this device',
    'Gemini Nano se está descargando': 'Gemini Nano is downloading',
    'Gemini Nano no está disponible en este dispositivo': 'Gemini Nano is not available on this device',
    'Gemini Nano solo está disponible en Android compatible': 'Gemini Nano is only available on compatible Android devices',
    'Tus consultas y fotos se procesan en el dispositivo y no se guardan en ProFit.': 'Your prompts and photos are processed on-device and are not stored in ProFit.',
    'Tus consultas e imágenes se envían a Google Gemini; no incluyas datos sensibles.': 'Your prompts and images are sent to Google Gemini; do not include sensitive information.',
    'Se guarda en este dispositivo. Una app estática no puede proteger la clave; el modo API envía a Google consultas, imágenes y contexto de entrenamiento.': 'Stored on this device. A static app cannot protect the key; API mode sends prompts, images, and workout context to Google.',
    'Comprobando la compatibilidad de Gemini Nano…': 'Checking Gemini Nano compatibility…',
    'Gemini Nano procesa la consulta y la foto en este dispositivo; no se envían a Google.': 'Gemini Nano processes the request and photo on this device; they are not sent to Google.',
    'El modo API envía a Google Gemini tu consulta, la imagen y el contexto de entrenamiento.': 'API mode sends your prompt, image, and workout context to Google Gemini.',
    'Tu asistente para entrenar y registrar tu progreso.': 'Your assistant for training and tracking your progress.',
    'Gemini Nano necesita descargar el modelo en este dispositivo.': 'Gemini Nano needs to download its model on this device.',
    'Descargando modelo…': 'Downloading model…',
    'Descargar modelo': 'Download model',
    'No se pudo preparar Gemini Nano en este dispositivo.': 'Gemini Nano could not be prepared on this device.',
    'No se pudo descargar Gemini Nano. Revisa AICore e inténtalo de nuevo.': 'Could not download Gemini Nano. Check AICore and try again.',
    'Este asistente funciona con Gemini Nano en dispositivos Android compatibles. No envía tus fotos ni consultas a un servidor de ProFit.': 'This assistant uses Gemini Nano on compatible Android devices. Your photos and prompts are not sent to a ProFit server.',
    'Activa o actualiza AICore en Android y vuelve a comprobar la disponibilidad de Gemini Nano.': 'Enable or update AICore on Android, then check Gemini Nano availability again.',
    'Volver a comprobar': 'Check again',
    'Gemini Nano no está listo. Comprueba su disponibilidad e inténtalo de nuevo.': 'Gemini Nano is not ready. Check its availability and try again.',
    'No se pudo conectar con Gemini API. Comprueba la conexión e inténtalo de nuevo.': 'Could not connect to Gemini API. Check your connection and try again.',
    'La clave de Gemini no es válida o no tiene acceso a la API.': 'The Gemini key is invalid or does not have API access.',
    'Gemini API ha alcanzado el límite de solicitudes. Inténtalo más tarde.': 'Gemini API reached its request limit. Try again later.',
    'Gemini API no pudo completar la solicitud.': 'Gemini API could not complete the request.',
    'Gemini API está temporalmente saturada (503). La app reintentó la solicitud; vuelve a probar en un momento.': 'Gemini API is temporarily overloaded (503). The app retried the request; try again in a moment.',
    'Gemini API no devolvió una respuesta.': 'Gemini API returned no response.',
    'La IA está preparando una respuesta…': 'The AI is preparing a response…',
    'No se pudo generar una respuesta. Comprueba la configuración de IA e inténtalo de nuevo.': 'Could not generate a response. Check the AI settings and try again.',
  },
  fr: {
    'Ignorar descansos': 'Ignorer les temps de repos',
    'Vaso de hidratación': 'Verre d’hydratation',
    'Inclina el dispositivo para mover el agua': 'Inclinez l’appareil pour faire bouger l’eau',
    'Cámara': 'Appareil photo',
    'Ampliar foto': 'Agrandir la photo',
    'Foto ampliada': 'Photo agrandie',
    'Cerrar imagen ampliada': 'Fermer la photo agrandie',
    'Galería': 'Galerie',
    'Usa los iconos para añadir una imagen': 'Utilisez les icônes pour ajouter une image',
    'Opciones de foto': 'Options de photo',
    'Incluir peso': 'Inclure le poids',
    'Unidad de medida': 'Unité de mesure',
    'Porcentaje (%)': 'Pourcentage (%)',
    'Peso': 'Poids',
    'Grasa corporal': 'Graisse corporelle',
    'Agua corporal': 'Eau corporelle',
    'Masa muscular': 'Masse musculaire',
    'Masa ósea': 'Masse osseuse',
    'Cintura': 'Tour de taille',
    'Pecho': 'Poitrine',
    'Masa muscular (%)': 'Masse musculaire (%)',
    'Masa muscular (peso)': 'Masse musculaire (poids)',
    'Grasa corporal (%)': 'Graisse corporelle (%)',
    'Grasa corporal (peso)': 'Graisse corporelle (poids)',
    'Agua corporal (%)': 'Eau corporelle (%)',
    'Agua corporal (peso)': 'Eau corporelle (poids)',
    'Masa ósea (%)': 'Masse osseuse (%)',
    'Masa ósea (peso)': 'Masse osseuse (poids)',
    'INTELIGENCIA ARTIFICIAL': 'INTELLIGENCE ARTIFICIELLE',
    'Activa el asistente y elige cómo quieres procesar tus consultas.': 'Activez l’assistant et choisissez le traitement de vos demandes.',
    'Activar ProFit AI': 'Activer ProFit AI',
    'Asistente para rutinas, nutrición y funciones de la app': 'Assistant pour les routines, la nutrition et les fonctions de l’application',
    'Clave de API de Gemini': 'Clé API Gemini',
    'Se guarda en este dispositivo. En modo API, tus consultas e imágenes se envían a Google.': 'Elle est enregistrée sur cet appareil. En mode API, vos demandes et images sont envoyées à Google.',
    'Usar Gemini Nano en vez de la API': 'Utiliser Gemini Nano à la place de l’API',
    'Se ejecuta en este dispositivo y no requiere una clave de API.': 'Fonctionne sur cet appareil sans clé API.',
    'Compatible; Gemini Nano puede necesitar preparar el modelo la primera vez.': 'Compatible ; Gemini Nano peut devoir préparer le modèle lors de la première utilisation.',
    'Gemini Nano no es compatible con este dispositivo.': 'Gemini Nano n’est pas compatible avec cet appareil.',
    'Conectado a Gemini API': 'Connecté à Gemini API',
    'Falta configurar la clave de API': 'La clé API n’est pas configurée',
    'Añade una clave de Gemini API en Perfil para usar el asistente.': 'Ajoutez une clé Gemini API dans Profil pour utiliser l’assistant.',
    'Abrir Perfil': 'Ouvrir le profil',
    'Comprobando Gemini Nano…': 'Vérification de Gemini Nano…',
    'Disponible en este dispositivo': 'Disponible sur cet appareil',
    'Gemini Nano se puede descargar en este dispositivo': 'Gemini Nano peut être téléchargé sur cet appareil',
    'Gemini Nano se está descargando': 'Téléchargement de Gemini Nano',
    'Gemini Nano no está disponible en este dispositivo': 'Gemini Nano n’est pas disponible sur cet appareil',
    'Gemini Nano solo está disponible en Android compatible': 'Gemini Nano est uniquement disponible sur les appareils Android compatibles',
    'Tus consultas y fotos se procesan en el dispositivo y no se guardan en ProFit.': 'Vos demandes et photos sont traitées sur l’appareil et ne sont pas enregistrées dans ProFit.',
    'Tus consultas e imágenes se envían a Google Gemini; no incluyas datos sensibles.': 'Vos demandes et images sont envoyées à Google Gemini ; n’incluez pas de données sensibles.',
    'Se guarda en este dispositivo. Una app estática no puede proteger la clave; el modo API envía a Google consultas, imágenes y contexto de entrenamiento.': 'Elle est enregistrée sur cet appareil. Une application statique ne peut pas protéger la clé ; le mode API envoie à Google les demandes, les images et le contexte d’entraînement.',
    'Comprobando la compatibilidad de Gemini Nano…': 'Vérification de la compatibilité de Gemini Nano…',
    'Gemini Nano procesa la consulta y la foto en este dispositivo; no se envían a Google.': 'Gemini Nano traite la demande et la photo sur cet appareil ; elles ne sont pas envoyées à Google.',
    'El modo API envía a Google Gemini tu consulta, la imagen y el contexto de entrenamiento.': 'Le mode API envoie à Google Gemini votre demande, l’image et le contexte d’entraînement.',
    'Tu asistente para entrenar y registrar tu progreso.': 'Votre assistant pour vous entraîner et suivre vos progrès.',
    'Gemini Nano necesita descargar el modelo en este dispositivo.': 'Gemini Nano doit télécharger son modèle sur cet appareil.',
    'Descargando modelo…': 'Téléchargement du modèle…',
    'Descargar modelo': 'Télécharger le modèle',
    'No se pudo preparar Gemini Nano en este dispositivo.': 'Impossible de préparer Gemini Nano sur cet appareil.',
    'No se pudo descargar Gemini Nano. Revisa AICore e inténtalo de nuevo.': 'Impossible de télécharger Gemini Nano. Vérifiez AICore et réessayez.',
    'Este asistente funciona con Gemini Nano en dispositivos Android compatibles. No envía tus fotos ni consultas a un servidor de ProFit.': 'Cet assistant utilise Gemini Nano sur les appareils Android compatibles. Vos photos et demandes ne sont pas envoyées à un serveur ProFit.',
    'Activa o actualiza AICore en Android y vuelve a comprobar la disponibilidad de Gemini Nano.': 'Activez ou mettez à jour AICore sur Android, puis vérifiez à nouveau la disponibilité de Gemini Nano.',
    'Volver a comprobar': 'Vérifier à nouveau',
    'Gemini Nano no está listo. Comprueba su disponibilidad e inténtalo de nuevo.': 'Gemini Nano n’est pas prêt. Vérifiez sa disponibilité et réessayez.',
    'No se pudo conectar con Gemini API. Comprueba la conexión e inténtalo de nuevo.': 'Connexion à Gemini API impossible. Vérifiez votre connexion et réessayez.',
    'La clave de Gemini no es válida o no tiene acceso a la API.': 'La clé Gemini est invalide ou n’a pas accès à l’API.',
    'Gemini API ha alcanzado el límite de solicitudes. Inténtalo más tarde.': 'La limite de requêtes de Gemini API est atteinte. Réessayez plus tard.',
    'Gemini API no pudo completar la solicitud.': 'Gemini API n’a pas pu traiter la demande.',
    'Gemini API está temporalmente saturada (503). La app reintentó la solicitud; vuelve a probar en un momento.': 'Gemini API est temporairement surchargée (503). L’application a réessayé ; veuillez réessayer dans un instant.',
    'Gemini API no devolvió una respuesta.': 'Gemini API n’a renvoyé aucune réponse.',
    'La IA está preparando una respuesta…': 'L’IA prépare une réponse…',
    'No se pudo generar una respuesta. Comprueba la configuración de IA e inténtalo de nuevo.': 'Impossible de générer une réponse. Vérifiez les réglages de l’IA et réessayez.',
  },
  de: {
    'Ignorar descansos': 'Pausen überspringen',
    'Vaso de hidratación': 'Wasserglas',
    'Inclina el dispositivo para mover el agua': 'Bewege dein Gerät, um das Wasser zu bewegen',
    'Cámara': 'Kamera',
    'Ampliar foto': 'Foto vergrößern',
    'Foto ampliada': 'Vergrößertes Foto',
    'Cerrar imagen ampliada': 'Vergrößertes Foto schließen',
    'Galería': 'Galerie',
    'Usa los iconos para añadir una imagen': 'Verwende die Symbole, um ein Bild hinzuzufügen',
    'Opciones de foto': 'Fotooptionen',
    'Incluir peso': 'Gewicht einbeziehen',
    'Unidad de medida': 'Maßeinheit',
    'Porcentaje (%)': 'Prozent (%)',
    'Peso': 'Gewicht',
    'Grasa corporal': 'Körperfett',
    'Agua corporal': 'Körperwasser',
    'Masa muscular': 'Muskelmasse',
    'Masa ósea': 'Knochenmasse',
    'Cintura': 'Taille',
    'Pecho': 'Brust',
    'Masa muscular (%)': 'Muskelmasse (%)',
    'Masa muscular (peso)': 'Muskelmasse (Gewicht)',
    'Grasa corporal (%)': 'Körperfett (%)',
    'Grasa corporal (peso)': 'Körperfett (Gewicht)',
    'Agua corporal (%)': 'Körperwasser (%)',
    'Agua corporal (peso)': 'Körperwasser (Gewicht)',
    'Masa ósea (%)': 'Knochenmasse (%)',
    'Masa ósea (peso)': 'Knochenmasse (Gewicht)',
    'INTELIGENCIA ARTIFICIAL': 'KÜNSTLICHE INTELLIGENZ',
    'Activa el asistente y elige cómo quieres procesar tus consultas.': 'Aktiviere den Assistenten und wähle, wie deine Anfragen verarbeitet werden.',
    'Activar ProFit AI': 'ProFit AI aktivieren',
    'Asistente para rutinas, nutrición y funciones de la app': 'Assistent für Trainingspläne, Ernährung und App-Funktionen',
    'Clave de API de Gemini': 'Gemini-API-Schlüssel',
    'Se guarda en este dispositivo. En modo API, tus consultas e imágenes se envían a Google.': 'Wird auf diesem Gerät gespeichert. Im API-Modus werden Anfragen und Bilder an Google gesendet.',
    'Usar Gemini Nano en vez de la API': 'Gemini Nano statt der API verwenden',
    'Se ejecuta en este dispositivo y no requiere una clave de API.': 'Läuft auf diesem Gerät und benötigt keinen API-Schlüssel.',
    'Compatible; Gemini Nano puede necesitar preparar el modelo la primera vez.': 'Kompatibel; Gemini Nano muss das Modell möglicherweise beim ersten Mal vorbereiten.',
    'Gemini Nano no es compatible con este dispositivo.': 'Gemini Nano wird auf diesem Gerät nicht unterstützt.',
    'Conectado a Gemini API': 'Mit Gemini API verbunden',
    'Falta configurar la clave de API': 'API-Schlüssel fehlt',
    'Añade una clave de Gemini API en Perfil para usar el asistente.': 'Füge unter Profil einen Gemini-API-Schlüssel hinzu, um den Assistenten zu verwenden.',
    'Abrir Perfil': 'Profil öffnen',
    'Comprobando Gemini Nano…': 'Gemini Nano wird überprüft …',
    'Disponible en este dispositivo': 'Auf diesem Gerät verfügbar',
    'Gemini Nano se puede descargar en este dispositivo': 'Gemini Nano kann auf dieses Gerät heruntergeladen werden',
    'Gemini Nano se está descargando': 'Gemini Nano wird heruntergeladen',
    'Gemini Nano no está disponible en este dispositivo': 'Gemini Nano ist auf diesem Gerät nicht verfügbar',
    'Gemini Nano solo está disponible en Android compatible': 'Gemini Nano ist nur auf kompatiblen Android-Geräten verfügbar',
    'Tus consultas y fotos se procesan en el dispositivo y no se guardan en ProFit.': 'Deine Anfragen und Fotos werden auf dem Gerät verarbeitet und nicht in ProFit gespeichert.',
    'Tus consultas e imágenes se envían a Google Gemini; no incluyas datos sensibles.': 'Deine Anfragen und Bilder werden an Google Gemini gesendet. Gib keine sensiblen Daten ein.',
    'Se guarda en este dispositivo. Una app estática no puede proteger la clave; el modo API envía a Google consultas, imágenes y contexto de entrenamiento.': 'Wird auf diesem Gerät gespeichert. Eine statische App kann den Schlüssel nicht schützen; der API-Modus sendet Anfragen, Bilder und Trainingskontext an Google.',
    'Comprobando la compatibilidad de Gemini Nano…': 'Gemini-Nano-Kompatibilität wird überprüft …',
    'Gemini Nano procesa la consulta y la foto en este dispositivo; no se envían a Google.': 'Gemini Nano verarbeitet Anfrage und Foto auf diesem Gerät; sie werden nicht an Google gesendet.',
    'El modo API envía a Google Gemini tu consulta, la imagen y el contexto de entrenamiento.': 'Der API-Modus sendet deine Anfrage, das Bild und den Trainingskontext an Google Gemini.',
    'Tu asistente para entrenar y registrar tu progreso.': 'Dein Assistent für Training und Fortschrittsaufzeichnung.',
    'Gemini Nano necesita descargar el modelo en este dispositivo.': 'Gemini Nano muss das Modell auf dieses Gerät herunterladen.',
    'Descargando modelo…': 'Modell wird heruntergeladen …',
    'Descargar modelo': 'Modell herunterladen',
    'No se pudo preparar Gemini Nano en este dispositivo.': 'Gemini Nano konnte auf diesem Gerät nicht vorbereitet werden.',
    'No se pudo descargar Gemini Nano. Revisa AICore e inténtalo de nuevo.': 'Gemini Nano konnte nicht heruntergeladen werden. Prüfe AICore und versuche es erneut.',
    'Este asistente funciona con Gemini Nano en dispositivos Android compatibles. No envía tus fotos ni consultas a un servidor de ProFit.': 'Dieser Assistent nutzt Gemini Nano auf kompatiblen Android-Geräten. Deine Fotos und Anfragen werden nicht an einen ProFit-Server gesendet.',
    'Activa o actualiza AICore en Android y vuelve a comprobar la disponibilidad de Gemini Nano.': 'Aktiviere oder aktualisiere AICore auf Android und prüfe die Verfügbarkeit von Gemini Nano erneut.',
    'Volver a comprobar': 'Erneut prüfen',
    'Gemini Nano no está listo. Comprueba su disponibilidad e inténtalo de nuevo.': 'Gemini Nano ist nicht bereit. Prüfe die Verfügbarkeit und versuche es erneut.',
    'No se pudo conectar con Gemini API. Comprueba la conexión e inténtalo de nuevo.': 'Verbindung mit Gemini API fehlgeschlagen. Prüfe die Verbindung und versuche es erneut.',
    'La clave de Gemini no es válida o no tiene acceso a la API.': 'Der Gemini-Schlüssel ist ungültig oder hat keinen API-Zugriff.',
    'Gemini API ha alcanzado el límite de solicitudes. Inténtalo más tarde.': 'Das Anfragelimit der Gemini API wurde erreicht. Versuche es später erneut.',
    'Gemini API no pudo completar la solicitud.': 'Gemini API konnte die Anfrage nicht abschließen.',
    'Gemini API está temporalmente saturada (503). La app reintentó la solicitud; vuelve a probar en un momento.': 'Gemini API ist vorübergehend überlastet (503). Die App hat die Anfrage erneut versucht; probiere es gleich noch einmal.',
    'Gemini API no devolvió una respuesta.': 'Gemini API hat keine Antwort zurückgegeben.',
    'La IA está preparando una respuesta…': 'Die KI bereitet eine Antwort vor …',
    'No se pudo generar una respuesta. Comprueba la configuración de IA e inténtalo de nuevo.': 'Antwort konnte nicht erstellt werden. Prüfe die KI-Einstellungen und versuche es erneut.',
  },
  it: {
    'Ignorar descansos': 'Salta le pause',
    'Vaso de hidratación': 'Bicchiere d’acqua',
    'Inclina el dispositivo para mover el agua': 'Inclina il dispositivo per muovere l’acqua',
    'Cámara': 'Fotocamera',
    'Ampliar foto': 'Ingrandisci foto',
    'Foto ampliada': 'Foto ingrandita',
    'Cerrar imagen ampliada': 'Chiudi immagine ingrandita',
    'Galería': 'Galleria',
    'Usa los iconos para añadir una imagen': 'Usa le icone per aggiungere un’immagine',
    'Opciones de foto': 'Opzioni foto',
    'Incluir peso': 'Includi il peso',
    'Unidad de medida': 'Unità di misura',
    'Porcentaje (%)': 'Percentuale (%)',
    'Peso': 'Peso',
    'Grasa corporal': 'Grasso corporeo',
    'Agua corporal': 'Acqua corporea',
    'Masa muscular': 'Massa muscolare',
    'Masa ósea': 'Massa ossea',
    'Cintura': 'Vita',
    'Pecho': 'Petto',
    'Masa muscular (%)': 'Massa muscolare (%)',
    'Masa muscular (peso)': 'Massa muscolare (peso)',
    'Grasa corporal (%)': 'Grasso corporeo (%)',
    'Grasa corporal (peso)': 'Grasso corporeo (peso)',
    'Agua corporal (%)': 'Acqua corporea (%)',
    'Agua corporal (peso)': 'Acqua corporea (peso)',
    'Masa ósea (%)': 'Massa ossea (%)',
    'Masa ósea (peso)': 'Massa ossea (peso)',
    'INTELIGENCIA ARTIFICIAL': 'INTELLIGENZA ARTIFICIALE',
    'Activa el asistente y elige cómo quieres procesar tus consultas.': 'Attiva l’assistente e scegli come elaborare le richieste.',
    'Activar ProFit AI': 'Attiva ProFit AI',
    'Asistente para rutinas, nutrición y funciones de la app': 'Assistente per routine, alimentazione e funzioni dell’app',
    'Clave de API de Gemini': 'Chiave API Gemini',
    'Se guarda en este dispositivo. En modo API, tus consultas e imágenes se envían a Google.': 'Viene salvata su questo dispositivo. In modalità API, richieste e immagini vengono inviate a Google.',
    'Usar Gemini Nano en vez de la API': 'Usa Gemini Nano invece dell’API',
    'Se ejecuta en este dispositivo y no requiere una clave de API.': 'Viene eseguito su questo dispositivo e non richiede una chiave API.',
    'Compatible; Gemini Nano puede necesitar preparar el modelo la primera vez.': 'Compatibile; Gemini Nano potrebbe dover preparare il modello al primo utilizzo.',
    'Gemini Nano no es compatible con este dispositivo.': 'Gemini Nano non è supportato su questo dispositivo.',
    'Conectado a Gemini API': 'Connesso a Gemini API',
    'Falta configurar la clave de API': 'Chiave API non configurata',
    'Añade una clave de Gemini API en Perfil para usar el asistente.': 'Aggiungi una chiave Gemini API in Profilo per usare l’assistente.',
    'Abrir Perfil': 'Apri Profilo',
    'Comprobando Gemini Nano…': 'Verifica di Gemini Nano…',
    'Disponible en este dispositivo': 'Disponibile su questo dispositivo',
    'Gemini Nano se puede descargar en este dispositivo': 'Gemini Nano può essere scaricato su questo dispositivo',
    'Gemini Nano se está descargando': 'Gemini Nano è in fase di download',
    'Gemini Nano no está disponible en este dispositivo': 'Gemini Nano non è disponibile su questo dispositivo',
    'Gemini Nano solo está disponible en Android compatible': 'Gemini Nano è disponibile solo sui dispositivi Android compatibili',
    'Tus consultas y fotos se procesan en el dispositivo y no se guardan en ProFit.': 'Le richieste e le foto vengono elaborate sul dispositivo e non vengono salvate in ProFit.',
    'Tus consultas e imágenes se envían a Google Gemini; no incluyas datos sensibles.': 'Le richieste e le immagini vengono inviate a Google Gemini; non includere dati sensibili.',
    'Se guarda en este dispositivo. Una app estática no puede proteger la clave; el modo API envía a Google consultas, imágenes y contexto de entrenamiento.': 'Viene salvata su questo dispositivo. Un’app statica non può proteggere la chiave; la modalità API invia a Google richieste, immagini e contesto di allenamento.',
    'Comprobando la compatibilidad de Gemini Nano…': 'Verifica della compatibilità di Gemini Nano…',
    'Gemini Nano procesa la consulta y la foto en este dispositivo; no se envían a Google.': 'Gemini Nano elabora la richiesta e la foto su questo dispositivo; non vengono inviate a Google.',
    'El modo API envía a Google Gemini tu consulta, la imagen y el contexto de entrenamiento.': 'La modalità API invia a Google Gemini la richiesta, l’immagine e il contesto di allenamento.',
    'Tu asistente para entrenar y registrar tu progreso.': 'Il tuo assistente per allenarti e registrare i progressi.',
    'Gemini Nano necesita descargar el modelo en este dispositivo.': 'Gemini Nano deve scaricare il modello su questo dispositivo.',
    'Descargando modelo…': 'Download del modello…',
    'Descargar modelo': 'Scarica il modello',
    'No se pudo preparar Gemini Nano en este dispositivo.': 'Impossibile preparare Gemini Nano su questo dispositivo.',
    'No se pudo descargar Gemini Nano. Revisa AICore e inténtalo de nuevo.': 'Impossibile scaricare Gemini Nano. Controlla AICore e riprova.',
    'Este asistente funciona con Gemini Nano en dispositivos Android compatibles. No envía tus fotos ni consultas a un servidor de ProFit.': 'Questo assistente usa Gemini Nano sui dispositivi Android compatibili. Le tue foto e richieste non vengono inviate a un server ProFit.',
    'Activa o actualiza AICore en Android y vuelve a comprobar la disponibilidad de Gemini Nano.': 'Attiva o aggiorna AICore su Android, quindi ricontrolla la disponibilità di Gemini Nano.',
    'Volver a comprobar': 'Controlla di nuovo',
    'Gemini Nano no está listo. Comprueba su disponibilidad e inténtalo de nuevo.': 'Gemini Nano non è pronto. Verifica la disponibilità e riprova.',
    'No se pudo conectar con Gemini API. Comprueba la conexión e inténtalo de nuevo.': 'Impossibile connettersi a Gemini API. Controlla la connessione e riprova.',
    'La clave de Gemini no es válida o no tiene acceso a la API.': 'La chiave Gemini non è valida o non ha accesso all’API.',
    'Gemini API ha alcanzado el límite de solicitudes. Inténtalo más tarde.': 'Gemini API ha raggiunto il limite di richieste. Riprova più tardi.',
    'Gemini API no pudo completar la solicitud.': 'Gemini API non è riuscita a completare la richiesta.',
    'Gemini API está temporalmente saturada (503). La app reintentó la solicitud; vuelve a probar en un momento.': 'Gemini API è temporaneamente sovraccarica (503). L’app ha riprovato la richiesta; riprova tra poco.',
    'Gemini API no devolvió una respuesta.': 'Gemini API non ha restituito una risposta.',
    'La IA está preparando una respuesta…': 'L’IA sta preparando una risposta…',
    'No se pudo generar una respuesta. Comprueba la configuración de IA e inténtalo de nuevo.': 'Impossibile generare una risposta. Controlla le impostazioni dell’IA e riprova.',
  },
  pt: {
    'Ignorar descansos': 'Ignorar os descansos',
    'Vaso de hidratación': 'Copo de água',
    'Inclina el dispositivo para mover el agua': 'Inclina o dispositivo para mover a água',
    'Cámara': 'Câmara',
    'Ampliar foto': 'Ampliar fotografia',
    'Foto ampliada': 'Fotografia ampliada',
    'Cerrar imagen ampliada': 'Fechar fotografia ampliada',
    'Galería': 'Galeria',
    'Usa los iconos para añadir una imagen': 'Utiliza os ícones para adicionar uma imagem',
    'Opciones de foto': 'Opções de fotografia',
    'Incluir peso': 'Incluir peso',
    'Unidad de medida': 'Unidade de medida',
    'Porcentaje (%)': 'Percentagem (%)',
    'Peso': 'Peso',
    'Grasa corporal': 'Gordura corporal',
    'Agua corporal': 'Água corporal',
    'Masa muscular': 'Massa muscular',
    'Masa ósea': 'Massa óssea',
    'Cintura': 'Cintura',
    'Pecho': 'Peito',
    'Masa muscular (%)': 'Massa muscular (%)',
    'Masa muscular (peso)': 'Massa muscular (peso)',
    'Grasa corporal (%)': 'Gordura corporal (%)',
    'Grasa corporal (peso)': 'Gordura corporal (peso)',
    'Agua corporal (%)': 'Água corporal (%)',
    'Agua corporal (peso)': 'Água corporal (peso)',
    'Masa ósea (%)': 'Massa óssea (%)',
    'Masa ósea (peso)': 'Massa óssea (peso)',
    'INTELIGENCIA ARTIFICIAL': 'INTELIGÊNCIA ARTIFICIAL',
    'Activa el asistente y elige cómo quieres procesar tus consultas.': 'Ative o assistente e escolha como as consultas são processadas.',
    'Activar ProFit AI': 'Ativar ProFit AI',
    'Asistente para rutinas, nutrición y funciones de la app': 'Assistente para rotinas, nutrição e funções da aplicação',
    'Clave de API de Gemini': 'Chave da API Gemini',
    'Se guarda en este dispositivo. En modo API, tus consultas e imágenes se envían a Google.': 'É guardada neste dispositivo. No modo API, as consultas e imagens são enviadas para a Google.',
    'Usar Gemini Nano en vez de la API': 'Usar o Gemini Nano em vez da API',
    'Se ejecuta en este dispositivo y no requiere una clave de API.': 'É executado neste dispositivo e não precisa de uma chave API.',
    'Compatible; Gemini Nano puede necesitar preparar el modelo la primera vez.': 'Compatível; o Gemini Nano pode precisar de preparar o modelo na primeira utilização.',
    'Gemini Nano no es compatible con este dispositivo.': 'O Gemini Nano não é compatível com este dispositivo.',
    'Conectado a Gemini API': 'Ligado à Gemini API',
    'Falta configurar la clave de API': 'Falta configurar a chave API',
    'Añade una clave de Gemini API en Perfil para usar el asistente.': 'Adicione uma chave Gemini API em Perfil para usar o assistente.',
    'Abrir Perfil': 'Abrir Perfil',
    'Comprobando Gemini Nano…': 'A verificar o Gemini Nano…',
    'Disponible en este dispositivo': 'Disponível neste dispositivo',
    'Gemini Nano se puede descargar en este dispositivo': 'É possível transferir o Gemini Nano para este dispositivo',
    'Gemini Nano se está descargando': 'O Gemini Nano está a ser transferido',
    'Gemini Nano no está disponible en este dispositivo': 'O Gemini Nano não está disponível neste dispositivo',
    'Gemini Nano solo está disponible en Android compatible': 'O Gemini Nano só está disponível em dispositivos Android compatíveis',
    'Tus consultas y fotos se procesan en el dispositivo y no se guardan en ProFit.': 'As consultas e fotografias são processadas no dispositivo e não são guardadas no ProFit.',
    'Tus consultas e imágenes se envían a Google Gemini; no incluyas datos sensibles.': 'As consultas e imagens são enviadas para o Google Gemini; não inclua dados sensíveis.',
    'Se guarda en este dispositivo. Una app estática no puede proteger la clave; el modo API envía a Google consultas, imágenes y contexto de entrenamiento.': 'É guardada neste dispositivo. Uma aplicação estática não consegue proteger a chave; o modo API envia para a Google as consultas, imagens e o contexto de treino.',
    'Comprobando la compatibilidad de Gemini Nano…': 'A verificar a compatibilidade do Gemini Nano…',
    'Gemini Nano procesa la consulta y la foto en este dispositivo; no se envían a Google.': 'O Gemini Nano processa o pedido e a fotografia neste dispositivo; não são enviados para a Google.',
    'El modo API envía a Google Gemini tu consulta, la imagen y el contexto de entrenamiento.': 'O modo API envia para o Google Gemini o pedido, a imagem e o contexto de treino.',
    'Tu asistente para entrenar y registrar tu progreso.': 'O seu assistente para treinar e registar o progresso.',
    'Gemini Nano necesita descargar el modelo en este dispositivo.': 'O Gemini Nano precisa de transferir o modelo para este dispositivo.',
    'Descargando modelo…': 'A transferir o modelo…',
    'Descargar modelo': 'Transferir modelo',
    'No se pudo preparar Gemini Nano en este dispositivo.': 'Não foi possível preparar o Gemini Nano neste dispositivo.',
    'No se pudo descargar Gemini Nano. Revisa AICore e inténtalo de nuevo.': 'Não foi possível transferir o Gemini Nano. Verifique o AICore e tente novamente.',
    'Este asistente funciona con Gemini Nano en dispositivos Android compatibles. No envía tus fotos ni consultas a un servidor de ProFit.': 'Este assistente usa o Gemini Nano em dispositivos Android compatíveis. As fotografias e consultas não são enviadas para um servidor ProFit.',
    'Activa o actualiza AICore en Android y vuelve a comprobar la disponibilidad de Gemini Nano.': 'Ative ou atualize o AICore no Android e volte a verificar a disponibilidade do Gemini Nano.',
    'Volver a comprobar': 'Verificar novamente',
    'Gemini Nano no está listo. Comprueba su disponibilidad e inténtalo de nuevo.': 'O Gemini Nano não está pronto. Verifique a disponibilidade e tente novamente.',
    'No se pudo conectar con Gemini API. Comprueba la conexión e inténtalo de nuevo.': 'Não foi possível ligar à Gemini API. Verifique a ligação e tente novamente.',
    'La clave de Gemini no es válida o no tiene acceso a la API.': 'A chave Gemini é inválida ou não tem acesso à API.',
    'Gemini API ha alcanzado el límite de solicitudes. Inténtalo más tarde.': 'A Gemini API atingiu o limite de pedidos. Tente novamente mais tarde.',
    'Gemini API no pudo completar la solicitud.': 'A Gemini API não conseguiu concluir o pedido.',
    'Gemini API está temporalmente saturada (503). La app reintentó la solicitud; vuelve a probar en un momento.': 'A Gemini API está temporariamente sobrecarregada (503). A aplicação voltou a tentar; tente novamente daqui a pouco.',
    'Gemini API no devolvió una respuesta.': 'A Gemini API não devolveu uma resposta.',
    'La IA está preparando una respuesta…': 'A IA está a preparar uma resposta…',
    'No se pudo generar una respuesta. Comprueba la configuración de IA e inténtalo de nuevo.': 'Não foi possível gerar uma resposta. Verifique as definições de IA e tente novamente.',
  },
};
const assistantUiRows = [
  ['Proveedor de IA', 'Proveïdor d’IA', 'AI provider', 'Fournisseur d’IA', 'KI-Anbieter', 'Provider IA', 'Fornecedor de IA'],
  ['Elige dónde se procesan las consultas del asistente.', 'Tria on es processen les consultes de l’assistent.', 'Choose where the assistant processes queries.', 'Choisissez où l’assistant traite les requêtes.', 'Lege fest, wo der Assistent Anfragen verarbeitet.', 'Scegli dove l’assistente elabora le richieste.', 'Escolhe onde o assistente processa os pedidos.'],
  ['URL de FreeLLMAPI', 'URL de FreeLLMAPI', 'FreeLLMAPI URL', 'URL de FreeLLMAPI', 'FreeLLMAPI-URL', 'URL di FreeLLMAPI', 'URL do FreeLLMAPI'],
  ['Dirección del servidor OpenAI compatible. Si no indicas ruta, se usa /v1.', 'Adreça del servidor compatible amb OpenAI. Si no indiques cap ruta, s’usa /v1.', 'Address of the OpenAI-compatible server. If you omit the path, /v1 is used.', 'Adresse du serveur compatible OpenAI. Sans chemin, /v1 est utilisé.', 'Adresse des OpenAI-kompatiblen Servers. Ohne Pfad wird /v1 verwendet.', 'Indirizzo del server compatibile con OpenAI. Se non indichi un percorso, si usa /v1.', 'Endereço do servidor compatível com OpenAI. Se não indicares um caminho, usa-se /v1.'],
  ['Clave de API de FreeLLMAPI', 'Clau de l’API de FreeLLMAPI', 'FreeLLMAPI API key', 'Clé d’API FreeLLMAPI', 'FreeLLMAPI-API-Schlüssel', 'Chiave API di FreeLLMAPI', 'Chave da API do FreeLLMAPI'],
  ['La URL y la clave se guardan en este dispositivo. El servidor que indiques recibe tus consultas, imágenes y contexto de entrenamiento.', 'La URL i la clau es desen en aquest dispositiu. El servidor que indiquis rep les consultes, les imatges i el context d’entrenament.', 'The URL and key are stored on this device. The server you enter receives your prompts, images, and workout context.', 'L’URL et la clé sont enregistrées sur cet appareil. Le serveur indiqué reçoit vos requêtes, images et contexte d’entraînement.', 'URL und Schlüssel werden auf diesem Gerät gespeichert. Der angegebene Server erhält Anfragen, Bilder und Trainingskontext.', 'L’URL e la chiave vengono salvate su questo dispositivo. Il server che indichi riceve richieste, immagini e contesto di allenamento.', 'O URL e a chave são guardados neste dispositivo. O servidor indicado recebe os pedidos, as imagens e o contexto de treino.'],
  ['Abrir FreeLLMAPI en GitHub', 'Obre FreeLLMAPI a GitHub', 'Open FreeLLMAPI on GitHub', 'Ouvrir FreeLLMAPI sur GitHub', 'FreeLLMAPI auf GitHub öffnen', 'Apri FreeLLMAPI su GitHub', 'Abrir o FreeLLMAPI no GitHub'],
  ['Verificar conexión', 'Verifica la connexió', 'Verify connection', 'Vérifier la connexion', 'Verbindung prüfen', 'Verifica connessione', 'Verificar ligação'],
  ['Verificando conexión…', 'S’està verificant la connexió…', 'Verifying connection…', 'Vérification de la connexion…', 'Verbindung wird geprüft…', 'Verifica della connessione…', 'A verificar a ligação…'],
  ['La conexión es correcta y la clave es válida.', 'La connexió és correcta i la clau és vàlida.', 'The connection works and the key is valid.', 'La connexion fonctionne et la clé est valide.', 'Die Verbindung funktioniert und der Schlüssel ist gültig.', 'La connessione funziona e la chiave è valida.', 'A ligação funciona e a chave é válida.'],
  ['La clave no es válida o el servidor la rechaza.', 'La clau no és vàlida o el servidor la rebutja.', 'The key is invalid or the server rejects it.', 'La clé est invalide ou le serveur la refuse.', 'Der Schlüssel ist ungültig oder der Server lehnt ihn ab.', 'La chiave non è valida o il server la rifiuta.', 'A chave é inválida ou o servidor rejeita-a.'],
  ['No se encontró el endpoint. Comprueba que la URL termine en /v1.', 'No s’ha trobat el punt final. Comprova que l’URL acabi en /v1.', 'The endpoint was not found. Check that the URL ends in /v1.', 'Point de terminaison introuvable. Vérifiez que l’URL se termine par /v1.', 'Der Endpunkt wurde nicht gefunden. Prüfe, ob die URL auf /v1 endet.', 'Endpoint non trovato. Controlla che l’URL termini con /v1.', 'O endpoint não foi encontrado. Verifica se o URL termina em /v1.'],
  ['El servidor ha limitado las verificaciones. Inténtalo más tarde.', 'El servidor ha limitat les verificacions. Torna-ho a provar més tard.', 'The server has rate-limited verification. Try again later.', 'Le serveur a limité les vérifications. Réessayez plus tard.', 'Der Server hat die Überprüfungen begrenzt. Versuche es später erneut.', 'Il server ha limitato le verifiche. Riprova più tardi.', 'O servidor limitou as verificações. Tenta novamente mais tarde.'],
  ['No se pudo conectar con la URL. Comprueba la dirección y la conexión.', 'No s’ha pogut connectar amb l’URL. Comprova l’adreça i la connexió.', 'Could not connect to the URL. Check the address and your connection.', 'Impossible de se connecter à l’URL. Vérifiez l’adresse et la connexion.', 'Keine Verbindung zur URL. Prüfe Adresse und Verbindung.', 'Impossibile connettersi all’URL. Controlla l’indirizzo e la connessione.', 'Não foi possível ligar ao URL. Verifica o endereço e a ligação.'],
  ['El servidor no pudo verificar la conexión ahora mismo.', 'El servidor no ha pogut verificar la connexió ara mateix.', 'The server could not verify the connection right now.', 'Le serveur n’a pas pu vérifier la connexion pour le moment.', 'Der Server konnte die Verbindung gerade nicht prüfen.', 'Il server non è riuscito a verificare la connessione in questo momento.', 'O servidor não conseguiu verificar a ligação neste momento.'],
  ['Conectado a FreeLLMAPI', 'Connectat a FreeLLMAPI', 'Connected to FreeLLMAPI', 'Connecté à FreeLLMAPI', 'Mit FreeLLMAPI verbunden', 'Connesso a FreeLLMAPI', 'Ligado ao FreeLLMAPI'],
  ['Falta configurar la URL o la clave de API', 'Falta configurar l’URL o la clau de l’API', 'Set the URL and API key first', 'Il manque l’URL ou la clé d’API', 'URL oder API-Schlüssel fehlen', 'Mancano l’URL o la chiave API', 'Falta o URL ou a chave da API'],
  ['Añade la URL y la clave de FreeLLMAPI en Perfil para usar el asistente.', 'Afegeix l’URL i la clau de FreeLLMAPI a Perfil per fer servir l’assistent.', 'Add the FreeLLMAPI URL and key in Profile to use the assistant.', 'Ajoutez l’URL et la clé FreeLLMAPI dans Profil pour utiliser l’assistant.', 'Füge URL und Schlüssel von FreeLLMAPI im Profil hinzu, um den Assistenten zu nutzen.', 'Aggiungi l’URL e la chiave di FreeLLMAPI nel Profilo per usare l’assistente.', 'Adiciona o URL e a chave do FreeLLMAPI no Perfil para usar o assistente.'],
  ['El modo FreeLLMAPI envía tu consulta, la imagen y el contexto de entrenamiento al servidor que indiques.', 'El mode FreeLLMAPI envia la consulta, la imatge i el context d’entrenament al servidor que indiquis.', 'FreeLLMAPI mode sends your prompt, image, and workout context to the server you enter.', 'Le mode FreeLLMAPI envoie votre requête, l’image et le contexte d’entraînement au serveur indiqué.', 'Der FreeLLMAPI-Modus sendet Anfrage, Bild und Trainingskontext an den angegebenen Server.', 'La modalità FreeLLMAPI invia richiesta, immagine e contesto di allenamento al server indicato.', 'O modo FreeLLMAPI envia o pedido, a imagem e o contexto de treino ao servidor indicado.'],
  ['La URL de FreeLLMAPI no es válida. Usa una dirección que empiece por http:// o https://.', 'L’URL de FreeLLMAPI no és vàlida. Fes servir una adreça que comenci per http:// o https://.', 'The FreeLLMAPI URL is not valid. Use an address that starts with http:// or https://.', 'L’URL FreeLLMAPI n’est pas valide. Utilisez une adresse commençant par http:// ou https://.', 'Die FreeLLMAPI-URL ist ungültig. Verwende eine Adresse, die mit http:// oder https:// beginnt.', 'L’URL di FreeLLMAPI non è valido. Usa un indirizzo che inizi con http:// o https://.', 'O URL do FreeLLMAPI não é válido. Usa um endereço que comece por http:// ou https://.'],
  ['No se pudo conectar con FreeLLMAPI. Comprueba la URL y la conexión.', 'No s’ha pogut connectar amb FreeLLMAPI. Comprova l’URL i la connexió.', 'Could not connect to FreeLLMAPI. Check the URL and your connection.', 'Impossible de se connecter à FreeLLMAPI. Vérifiez l’URL et la connexion.', 'Keine Verbindung zu FreeLLMAPI. Prüfe URL und Verbindung.', 'Impossibile connettersi a FreeLLMAPI. Controlla l’URL e la connessione.', 'Não foi possível ligar ao FreeLLMAPI. Verifica o URL e a ligação.'],
  ['La clave de FreeLLMAPI no es válida o no tiene acceso al servidor.', 'La clau de FreeLLMAPI no és vàlida o no té accés al servidor.', 'The FreeLLMAPI key is invalid or has no access to the server.', 'La clé FreeLLMAPI est invalide ou n’a pas accès au serveur.', 'Der FreeLLMAPI-Schlüssel ist ungültig oder hat keinen Zugriff auf den Server.', 'La chiave di FreeLLMAPI non è valida o non ha accesso al server.', 'A chave do FreeLLMAPI é inválida ou não tem acesso ao servidor.'],
  ['FreeLLMAPI no encontró el endpoint. Comprueba la URL (debe terminar en /v1).', 'FreeLLMAPI no ha trobat el punt final. Comprova l’URL (ha d’acabar en /v1).', 'FreeLLMAPI could not find the endpoint. Check the URL (it must end in /v1).', 'FreeLLMAPI n’a pas trouvé le point de terminaison. Vérifiez l’URL (elle doit se terminer par /v1).', 'FreeLLMAPI hat den Endpunkt nicht gefunden. Prüfe die URL (sie muss auf /v1 enden).', 'FreeLLMAPI non ha trovato l’endpoint. Controlla l’URL (deve terminare con /v1).', 'O FreeLLMAPI não encontrou o endpoint. Verifica o URL (deve terminar em /v1).'],
  ['FreeLLMAPI ha alcanzado el límite de solicitudes. Inténtalo más tarde.', 'FreeLLMAPI ha arribat al límit de sol·licituds. Torna-ho a provar més tard.', 'FreeLLMAPI has reached its request limit. Try again later.', 'FreeLLMAPI a atteint sa limite de requêtes. Réessayez plus tard.', 'FreeLLMAPI hat das Anfragelimit erreicht. Versuche es später erneut.', 'FreeLLMAPI ha raggiunto il limite di richieste. Riprova più tardi.', 'O FreeLLMAPI atingiu o limite de pedidos. Tenta novamente mais tarde.'],
  ['FreeLLMAPI no pudo completar la solicitud.', 'FreeLLMAPI no ha pogut completar la sol·licitud.', 'FreeLLMAPI could not complete the request.', 'FreeLLMAPI n’a pas pu terminer la requête.', 'FreeLLMAPI konnte die Anfrage nicht abschließen.', 'FreeLLMAPI non è riuscito a completare la richiesta.', 'O FreeLLMAPI não conseguiu concluir o pedido.'],
  ['FreeLLMAPI no devolvió una respuesta.', 'FreeLLMAPI no ha tornat cap resposta.', 'FreeLLMAPI did not return a response.', 'FreeLLMAPI n’a renvoyé aucune réponse.', 'FreeLLMAPI hat keine Antwort zurückgegeben.', 'FreeLLMAPI non ha restituito una risposta.', 'O FreeLLMAPI não devolveu uma resposta.'],
  ['Añadir peso adicional', 'Afegeix pes addicional', 'Add extra weight', 'Ajouter du poids supplémentaire', 'Zusatzgewicht hinzufügen', 'Aggiungi peso aggiuntivo', 'Adicionar peso extra'],
  ['Quitar peso adicional', 'Treu el pes addicional', 'Remove extra weight', 'Retirer le poids supplémentaire', 'Zusatzgewicht entfernen', 'Rimuovi peso aggiuntivo', 'Remover peso extra'],
  ['Peso adicional', 'Pes addicional', 'Extra weight', 'Poids supplémentaire', 'Zusatzgewicht', 'Peso aggiuntivo', 'Peso extra'],
  ['Crear otra rutina', 'Crea una altra rutina', 'Create another routine', 'Créer une autre routine', 'Weitere Trainingsroutine erstellen', 'Crea un’altra routine', 'Criar outra rotina'],
  ['Obtener clave en Google AI Studio', 'Obtén una clau a Google AI Studio', 'Get a key from Google AI Studio', 'Obtenir une clé dans Google AI Studio', 'API-Schlüssel in Google AI Studio erstellen', 'Ottieni una chiave da Google AI Studio', 'Obter uma chave no Google AI Studio'],
  ['Verificar clave', 'Verifica la clau', 'Verify key', 'Vérifier la clé', 'Schlüssel überprüfen', 'Verifica chiave', 'Verificar chave'],
  ['Verificando clave…', 'S’està verificant la clau…', 'Verifying key…', 'Vérification de la clé…', 'Schlüssel wird überprüft…', 'Verifica della chiave…', 'A verificar a chave…'],
  ['La clave es válida y el modelo está disponible.', 'La clau és vàlida i el model està disponible.', 'The key is valid and the model is available.', 'La clé est valide et le modèle est disponible.', 'Der Schlüssel ist gültig und das Modell verfügbar.', 'La chiave è valida e il modello è disponibile.', 'A chave é válida e o modelo está disponível.'],
  ['La clave no es válida o no tiene acceso al modelo.', 'La clau no és vàlida o no té accés al model.', 'The key is invalid or does not have access to the model.', 'La clé est invalide ou n’a pas accès au modèle.', 'Der Schlüssel ist ungültig oder hat keinen Zugriff auf das Modell.', 'La chiave non è valida o non ha accesso al modello.', 'A chave é inválida ou não tem acesso ao modelo.'],
  ['La clave se reconoce, pero el modelo no está disponible para este proyecto.', 'La clau s’ha reconegut, però el model no està disponible per a aquest projecte.', 'The key is recognized, but this model is unavailable to this project.', 'La clé est reconnue, mais ce modèle n’est pas disponible pour ce projet.', 'Der Schlüssel wird erkannt, aber dieses Modell ist für das Projekt nicht verfügbar.', 'La chiave è riconosciuta, ma il modello non è disponibile per questo progetto.', 'A chave é reconhecida, mas o modelo não está disponível para este projeto.'],
  ['Google ha limitado las verificaciones. Inténtalo más tarde.', 'Google ha limitat les verificacions. Torna-ho a provar més tard.', 'Google has rate-limited verification. Try again later.', 'Google a limité les vérifications. Réessayez plus tard.', 'Google hat die Überprüfungen begrenzt. Versuche es später erneut.', 'Google ha limitato le verifiche. Riprova più tardi.', 'A Google limitou as verificações. Tente novamente mais tarde.'],
  ['No se pudo verificar la clave. Comprueba la conexión.', 'No s’ha pogut verificar la clau. Comprova la connexió.', 'Could not verify the key. Check your connection.', 'Impossible de vérifier la clé. Vérifiez la connexion.', 'Der Schlüssel konnte nicht überprüft werden. Prüfe die Verbindung.', 'Impossibile verificare la chiave. Controlla la connessione.', 'Não foi possível verificar a chave. Verifique a ligação.'],
  ['Google no pudo verificar la clave ahora mismo.', 'Google no ha pogut verificar la clau ara mateix.', 'Google could not verify the key right now.', 'Google n’a pas pu vérifier la clé pour le moment.', 'Google konnte den Schlüssel gerade nicht überprüfen.', 'Google non è riuscita a verificare la chiave in questo momento.', 'A Google não conseguiu verificar a chave neste momento.'],
  ['Importando archivo…', 'Important el fitxer…', 'Importing file…', 'Importation du fichier…', 'Datei wird importiert…', 'Importazione del file…', 'A importar ficheiro…'],
  ['Exportando archivo…', 'Exportant el fitxer…', 'Exporting file…', 'Exportation du fichier…', 'Datei wird exportiert…', 'Esportazione del file…', 'A exportar ficheiro…'],
  ['Nuevo chat', 'Xat nou', 'New chat', 'Nouvelle discussion', 'Neuer Chat', 'Nuova chat', 'Novo chat'],
  ['Historial de chats', 'Historial de xats', 'Chat history', 'Historique des discussions', 'Chatverlauf', 'Cronologia chat', 'Histórico de conversas'],
  ['Recientes', 'Recents', 'Recent', 'Récents', 'Zuletzt', 'Recenti', 'Recentes'],
  ['Tus chats recientes aparecerán aquí.', 'Els teus xats recents apareixeran aquí.', 'Your recent chats will appear here.', 'Vos discussions récentes apparaîtront ici.', 'Deine letzten Chats erscheinen hier.', 'Le chat recenti appariranno qui.', 'As tuas conversas recentes vão aparecer aqui.'],
  ['Cerrar historial de chats', 'Tanca l’historial de xats', 'Close chat history', 'Fermer l’historique des discussions', 'Chatverlauf schließen', 'Chiudi la cronologia chat', 'Fechar histórico de conversas'],
  ['Eliminar chat', 'Elimina el xat', 'Delete chat', 'Supprimer la discussion', 'Chat löschen', 'Elimina chat', 'Eliminar conversa'],
  ['Borrar todos los chats', 'Esborra tots els xats', 'Delete all chats', 'Supprimer toutes les discussions', 'Alle Chats löschen', 'Elimina tutte le chat', 'Apagar todas as conversas'],
  ['Borrar todos', 'Esborra-ho tot', 'Delete all', 'Tout supprimer', 'Alle löschen', 'Elimina tutto', 'Apagar tudo'],
  ['Se eliminarán todos los chats y sus mensajes. No se podrán recuperar.', 'S’eliminaran tots els xats i els missatges. No es podran recuperar.', 'All chats and their messages will be deleted. This cannot be undone.', 'Toutes les discussions et leurs messages seront supprimés. Cette action est irréversible.', 'Alle Chats und ihre Nachrichten werden unwiderruflich gelöscht.', 'Tutte le chat e i relativi messaggi saranno eliminati. Non si può annullare.', 'Todas as conversas e mensagens serão eliminadas. Não será possível recuperá-las.'],
  ['Borrar todo', 'Esborra-ho tot', 'Delete all', 'Tout supprimer', 'Alle löschen', 'Elimina tutto', 'Apagar tudo'],
  ['Cambiar título', 'Canvia el títol', 'Rename chat', 'Renommer la discussion', 'Chat umbenennen', 'Rinomina chat', 'Mudar o título'],
  ['Título del chat', 'Títol del xat', 'Chat title', 'Titre de la discussion', 'Chat-Titel', 'Titolo della chat', 'Título da conversa'],
  ['Guardar título', 'Desa el títol', 'Save title', 'Enregistrer le titre', 'Titel speichern', 'Salva titolo', 'Guardar título'],
  ['Cancelar edición de título', 'Cancel·la l’edició del títol', 'Cancel title edit', 'Annuler la modification du titre', 'Titelbearbeitung abbrechen', 'Annulla modifica del titolo', 'Cancelar edição do título'],
  ['Foto analizada; la imagen no se conserva en el historial', 'Foto analitzada; la imatge no es conserva a l’historial', 'Photo analyzed; the image is not kept in chat history', 'Photo analysée ; l’image n’est pas conservée dans l’historique', 'Foto analysiert; das Bild wird nicht im Chatverlauf gespeichert', 'Foto analizzata; l’immagine non viene conservata nella cronologia', 'Fotografia analisada; a imagem não é mantida no histórico'],
  ['¿Eliminar este chat? No se podrá recuperar.', 'Vols eliminar aquest xat? No es podrà recuperar.', 'Delete this chat? This cannot be undone.', 'Supprimer cette discussion ? Cette action est irréversible.', 'Diesen Chat löschen? Das lässt sich nicht rückgängig machen.', 'Eliminare questa chat? Non potrai recuperarla.', 'Eliminar esta conversa? Não será possível recuperá-la.'],
  ['Editar antes de añadir', 'Edita abans d’afegir', 'Edit before adding', 'Modifier avant l’ajout', 'Vor dem Hinzufügen bearbeiten', 'Modifica prima di aggiungere', 'Editar antes de adicionar'],
  ['Añadir tal cual', 'Afegeix tal com està', 'Add as is', 'Ajouter telle quelle', 'Unverändert hinzufügen', 'Aggiungi così com’è', 'Adicionar como está'],
  ['¿Quieres revisar o ajustar la rutina antes de añadirla?', 'Vols revisar o ajustar la rutina abans d’afegir-la?', 'Would you like to review or adjust this routine before adding it?', 'Souhaitez-vous vérifier ou modifier cette routine avant de l’ajouter ?', 'Möchtest du diesen Trainingsplan vor dem Hinzufügen prüfen oder anpassen?', 'Vuoi rivedere o modificare la routine prima di aggiungerla?', 'Queres rever ou ajustar a rotina antes de a adicionar?'],
  ['Crear grupo nuevo…', 'Crea un grup nou…', 'Create a new group…', 'Créer un nouveau groupe…', 'Neue Gruppe erstellen…', 'Crea un nuovo gruppo…', 'Criar novo grupo…'],
  ['Grupo de rutinas', 'Grup de rutines', 'Routine group', 'Groupe de routines', 'Trainingsplangruppe', 'Gruppo di routine', 'Grupo de rotinas'],
  ['Sin grupo', 'Sense grup', 'No group', 'Sans groupe', 'Ohne Gruppe', 'Senza gruppo', 'Sem grupo'],
  ['Nombre del grupo', 'Nom del grup', 'Group name', 'Nom du groupe', 'Gruppenname', 'Nome del gruppo', 'Nome do grupo'],
  ['Notas', 'Notes', 'Notes', 'Notes', 'Notizen', 'Note', 'Notas'],
  ['Series', 'Sèries', 'Sets', 'Séries', 'Sätze', 'Serie', 'Séries'],
  ['Repeticiones', 'Repeticions', 'Repetitions', 'Répétitions', 'Wiederholungen', 'Ripetizioni', 'Repetições'],
  ['Duración objetivo (min)', 'Durada objectiu (min)', 'Target duration (min)', 'Durée cible (min)', 'Zieldauer (Min.)', 'Durata obiettivo (min)', 'Duração pretendida (min)'],
  ['Descanso (s)', 'Descans (s)', 'Rest (s)', 'Repos (s)', 'Pause (s)', 'Recupero (s)', 'Descanso (s)'],
  ['Comentario (opcional)', 'Comentari (opcional)', 'Comment (optional)', 'Commentaire (facultatif)', 'Kommentar (optional)', 'Commento (facoltativo)', 'Comentário (opcional)'],
  ['Quitar ejercicio', 'Treu l’exercici', 'Remove exercise', 'Retirer l’exercice', 'Übung entfernen', 'Rimuovi esercizio', 'Remover exercício'],
  ['Añadir ejercicio…', 'Afegeix un exercici…', 'Add an exercise…', 'Ajouter un exercice…', 'Übung hinzufügen…', 'Aggiungi un esercizio…', 'Adicionar exercício…'],
  ['Volver', 'Torna', 'Back', 'Retour', 'Zurück', 'Indietro', 'Voltar'],
  ['Ejercicio nuevo sugerido', 'Exercici nou suggerit', 'Suggested new exercise', 'Nouvel exercice proposé', 'Vorgeschlagene neue Übung', 'Nuovo esercizio suggerito', 'Novo exercício sugerido'],
  ['Revisar', 'Revisa', 'Review', 'Vérifier', 'Prüfen', 'Rivedi', 'Rever'],
  ['¿Quieres crear este ejercicio? Se abrirá el editor para que revises los datos y añadas una foto o demostración si lo necesitas.', 'Vols crear aquest exercici? S’obrirà l’editor perquè en revisis les dades i hi afegeixis una foto o una demostració si cal.', 'Would you like to create this exercise? The editor will open so you can review the details and add a photo or demo if you want.', 'Voulez-vous créer cet exercice ? L’éditeur s’ouvrira pour vérifier les détails et ajouter une photo ou une démonstration si besoin.', 'Möchtest du diese Übung erstellen? Im Editor kannst du die Angaben prüfen und bei Bedarf ein Foto oder eine Demo hinzufügen.', 'Vuoi creare questo esercizio? Si aprirà l’editor per controllare i dati e aggiungere una foto o una dimostrazione, se serve.', 'Queres criar este exercício? O editor será aberto para rever os dados e adicionar uma foto ou demonstração, se precisares.'],
  ['Revisar y crear', 'Revisa i crea', 'Review and create', 'Vérifier et créer', 'Prüfen und erstellen', 'Rivedi e crea', 'Rever e criar'],
  ['Ahora no', 'Ara no', 'Not now', 'Pas maintenant', 'Jetzt nicht', 'Non ora', 'Agora não'],
  ['Vista previa del inicio', 'Previsualització de l’inici', 'Home preview', 'Aperçu de l’accueil', 'Startseitenvorschau', 'Anteprima home', 'Pré-visualização do início'],
  ['Oculta', 'Oculta', 'Hidden', 'Masquée', 'Ausgeblendet', 'Nascosta', 'Oculta'],
  ['Visible', 'Visible', 'Visible', 'Visible', 'Sichtbar', 'Visibile', 'Visível'],
  ['Cambios aplicados', 'Canvis aplicats', 'Changes applied', 'Modifications appliquées', 'Änderungen übernommen', 'Modifiche applicate', 'Alterações aplicadas'],
  ['Aplicar cambios al inicio', 'Aplica els canvis a l’inici', 'Apply changes to Home', 'Appliquer à l’accueil', 'Änderungen auf der Startseite anwenden', 'Applica le modifiche alla Home', 'Aplicar alterações ao início'],
  ['Hacer foto', 'Fer una foto', 'Take a photo', 'Prendre une photo', 'Foto aufnehmen', 'Scatta una foto', 'Tirar fotografia'],
  ['Sin demostración todavía', 'Encara no hi ha cap demostració', 'No demonstration yet', 'Aucune démonstration pour le moment', 'Noch keine Demo vorhanden', 'Nessuna dimostrazione', 'Ainda sem demonstração'],
  ['Vídeo o foto de demostración', 'Vídeo o foto de demostració', 'Demo video or photo', 'Vidéo ou photo de démonstration', 'Demo-Video oder -Foto', 'Video o foto dimostrativo', 'Vídeo ou foto de demonstração'],
  ['Vídeo o imagen', 'Vídeo o imatge', 'Video or image', 'Vidéo ou image', 'Video oder Bild', 'Video o immagine', 'Vídeo ou imagem'],
  ['Imagen de vista previa', 'Imatge de previsualització', 'Preview image', 'Image d’aperçu', 'Vorschaubild', 'Immagine di anteprima', 'Imagem de pré-visualização'],
  ['Solo imágenes', 'Només imatges', 'Images only', 'Images uniquement', 'Nur Bilder', 'Solo immagini', 'Só imagens'],
  ['Sin imagen de vista previa', 'Sense imatge de previsualització', 'No preview image', 'Aucune image d’aperçu', 'Kein Vorschaubild', 'Nessuna immagine di anteprima', 'Sem imagem de pré-visualização'],
  ['Elegir foto o vídeo del ejercicio', 'Tria una foto o un vídeo de l’exercici', 'Choose an exercise photo or video', 'Choisir une photo ou une vidéo de l’exercice', 'Übungsfoto oder -video auswählen', 'Scegli una foto o un video dell’esercizio', 'Escolher uma fotografia ou vídeo do exercício'],
  ['Elegir imagen de vista previa', 'Tria una imatge de previsualització', 'Choose a preview image', 'Choisir une image d’aperçu', 'Vorschaubild auswählen', 'Scegli un’immagine di anteprima', 'Escolher imagem de pré-visualização'],
  ['Añade una foto o un vídeo para mostrar cómo se realiza este ejercicio.', 'Afegeix una foto o un vídeo per mostrar com es fa aquest exercici.', 'Add a photo or video to show how to perform this exercise.', 'Ajoutez une photo ou une vidéo pour montrer comment réaliser cet exercice.', 'Füge ein Foto oder Video hinzu, um die Ausführung dieser Übung zu zeigen.', 'Aggiungi una foto o un video per mostrare come eseguire questo esercizio.', 'Adiciona uma fotografia ou vídeo para mostrar como executar este exercício.'],
  ['Quitar demostración', 'Treu la demostració', 'Remove demo', 'Supprimer la démonstration', 'Demo entfernen', 'Rimuovi dimostrazione', 'Remover demonstração'],
  ['Quitar imagen de vista previa', 'Treu la imatge de previsualització', 'Remove preview image', 'Supprimer l’image d’aperçu', 'Vorschaubild entfernen', 'Rimuovi immagine di anteprima', 'Remover imagem de pré-visualização'],
  ['Empezar un entrenamiento', 'Començar un entrenament', 'Start a workout', 'Commencer une séance', 'Training starten', 'Inizia un allenamento', 'Começar um treino'],
  ['Próximo hito', 'Pròxima fita', 'Next milestone', 'Prochain objectif', 'Nächster Meilenstein', 'Prossimo traguardo', 'Próximo marco'],
  ['Tu ritmo de entrenamiento', 'El teu ritme d’entrenament', 'Your training pace', 'Votre rythme d’entraînement', 'Dein Trainingsrhythmus', 'Il tuo ritmo di allenamento', 'O teu ritmo de treino'],
  ['Músculos trabajados esta semana', 'Músculs treballats aquesta setmana', 'Muscles worked this week', 'Muscles travaillés cette semaine', 'Diese Woche trainierte Muskeln', 'Muscoli allenati questa settimana', 'Músculos trabalhados esta semana'],
  ['Elegir una rutina para entrenar', 'Tria una rutina per entrenar', 'Choose a routine to work out', 'Choisir une routine à suivre', 'Trainingsplan auswählen', 'Scegli una routine da allenare', 'Escolher uma rotina para treinar'],
  ['Sesión en curso', 'Sessió en curs', 'Current workout', 'Séance en cours', 'Laufendes Training', 'Allenamento in corso', 'Treino em curso'],
  ['Calendario de entrenamiento', 'Calendari d’entrenament', 'Workout calendar', 'Calendrier d’entraînement', 'Trainingskalender', 'Calendario degli allenamenti', 'Calendário de treino'],
  ['Constancia y objetivo semanal', 'Constància i objectiu setmanal', 'Consistency and weekly goal', 'Régularité et objectif hebdomadaire', 'Beständigkeit und Wochenziel', 'Costanza e obiettivo settimanale', 'Consistência e objetivo semanal'],
  ['Medidas corporales', 'Mesures corporals', 'Body measurements', 'Mensurations', 'Körpermaße', 'Misure corporee', 'Medidas corporais'],
  ['Distribución muscular', 'Distribució muscular', 'Muscle distribution', 'Répartition musculaire', 'Muskelverteilung', 'Distribuzione muscolare', 'Distribuição muscular'],
  ['Récords personales', 'Rècords personals', 'Personal records', 'Records personnels', 'Persönliche Rekorde', 'Record personali', 'Recordes pessoais'],
  ['Borrar entrenamientos por fecha', 'Esborrar entrenaments per data', 'Delete workouts by date', 'Supprimer des séances par date', 'Trainings nach Datum löschen', 'Elimina allenamenti per data', 'Eliminar treinos por data'],
  ['Hidratación de hoy', 'Hidratació d’avui', 'Today’s hydration', 'Hydratation du jour', 'Heutige Flüssigkeitszufuhr', 'Idratazione di oggi', 'Hidratação de hoje'],
  ['Actividad reciente', 'Activitat recent', 'Recent activity', 'Activité récente', 'Letzte Aktivität', 'Attività recente', 'Atividade recente'],
  ['Mis rutinas', 'Les meves rutines', 'My routines', 'Mes routines', 'Meine Trainingspläne', 'Le mie routine', 'As minhas rotinas'],
  ['Biblioteca de ejercicios', 'Biblioteca d’exercicis', 'Exercise library', 'Bibliothèque d’exercices', 'Übungsbibliothek', 'Libreria esercizi', 'Biblioteca de exercícios'],
  ['Crear una rutina', 'Crea una rutina', 'Create a routine', 'Créer une routine', 'Trainingsplan erstellen', 'Crea una routine', 'Criar uma rotina'],
  ['Crear un ejercicio', 'Crea un exercici', 'Create an exercise', 'Créer un exercice', 'Übung erstellen', 'Crea un esercizio', 'Criar um exercício'],
  ['Ajustes del perfil', 'Configuració del perfil', 'Profile settings', 'Paramètres du profil', 'Profileinstellungen', 'Impostazioni profilo', 'Definições do perfil'],
  ['Ajustes de IA', 'Configuració de la IA', 'AI settings', 'Paramètres de l’IA', 'KI-Einstellungen', 'Impostazioni IA', 'Definições de IA'],
  ['Objetivos diarios', 'Objectius diaris', 'Daily goals', 'Objectifs quotidiens', 'Tagesziele', 'Obiettivi giornalieri', 'Objetivos diários'],
  ['Historial de pesajes', 'Historial de pesatges', 'Weigh-in history', 'Historique des pesées', 'Wiegeverlauf', 'Cronologia pesate', 'Histórico de pesagens'],
  ['Añadir pesaje', 'Afegeix un pesatge', 'Add weigh-in', 'Ajouter une pesée', 'Wiegeeintrag hinzufügen', 'Aggiungi pesata', 'Adicionar pesagem'],
  ['Fotos de progreso', 'Fotos de progrés', 'Progress photos', 'Photos de progression', 'Fortschrittsfotos', 'Foto dei progressi', 'Fotos de progresso'],
  ['Copia de seguridad', 'Còpia de seguretat', 'Backup', 'Sauvegarde', 'Sicherung', 'Backup', 'Cópia de segurança'],
  ['No encontré una propuesta de ejercicio nueva y válida. Prueba a indicar el músculo, el material y cómo se realiza.', 'No he trobat cap proposta d’exercici nova i vàlida. Indica el múscul, el material i com es fa.', 'I could not create a valid new exercise suggestion. Try specifying the muscle, equipment, and movement.', 'Je n’ai pas trouvé de nouvel exercice valide. Précisez le muscle, le matériel et le mouvement.', 'Ich konnte keinen gültigen Übungsvorschlag erstellen. Nenne Muskel, Gerät und Bewegung.', 'Non ho trovato una proposta valida per un nuovo esercizio. Specifica muscolo, attrezzo e movimento.', 'Não encontrei uma sugestão válida de novo exercício. Indica o músculo, o equipamento e o movimento.'],
  ['Añade al menos un ejercicio válido antes de guardar la rutina.', 'Afegeix almenys un exercici vàlid abans de desar la rutina.', 'Add at least one valid exercise before saving the routine.', 'Ajoutez au moins un exercice valide avant d’enregistrer la routine.', 'Füge vor dem Speichern mindestens eine gültige Übung hinzu.', 'Aggiungi almeno un esercizio valido prima di salvare la routine.', 'Adiciona pelo menos um exercício válido antes de guardar a rotina.'],
];
const assistantUiLanguages = ['es', 'ca', 'en', 'fr', 'de', 'it', 'pt'];
const assistantUiTranslations = Object.fromEntries(
  assistantUiLanguages.slice(1).map((language, index) => [
    language,
    Object.fromEntries(assistantUiRows.map((row) => [row[0], row[index + 1]])),
  ]),
);
const dictionaries = Object.fromEntries(
  Object.entries(trackingOptionTranslations).map(([language, entries]) => [language, { ...entries, ...(assistantUiTranslations[language] || {}) }]),
);
const lowercaseDictionaries = Object.fromEntries(
  Object.entries(trackingOptionTranslations).map(([language, entries]) => [
    language,
    Object.fromEntries(Object.entries(entries).map(([source, translated]) => [source.toLocaleLowerCase('es'), translated])),
  ]),
);
const starterExerciseNames = [
  'Press banca con barra', 'Sentadilla con barra', 'Peso muerto rumano', 'Jalón al pecho',
  'Press militar', 'Remo con mancuerna', 'Hip thrust', 'Curl de bíceps', 'Plancha',
];
const bundledExerciseNameKeys = new Set(starterExerciseNames.map((name) => name.toLocaleLowerCase('es')));
export function registerBundledExerciseNames(names) {
  (names || []).forEach((name) => {
    if (typeof name === 'string' && name.trim()) bundledExerciseNameKeys.add(name.toLocaleLowerCase('es'));
  });
}
const exerciseDescriptionTemplates = [
  ["Fija el tronco y mueve la articulación objetivo sin impulso. Controla tanto la fase de esfuerzo como el regreso en ", ".", "Fixa el tronc i mou l’articulació objectiu sense impuls. Controla tant la fase d’esforç com el retorn en ", ".", "Brace your torso and move the target joint without momentum. Control both the effort and return phases of the ", "."],
  ["Estabiliza el tronco y mantén las muñecas alineadas. Baja con control hasta un recorrido cómodo y empuja para completar ", ".", "Estabilitza el tronc i mantén els canells alineats. Baixa amb control fins a un recorregut còmode i empeny per completar ", ".", "Keep your torso stable and wrists aligned. Lower with control through a comfortable range, then press to complete the ", "."],
  ["Inicia con los hombros estables y dirige el movimiento con los codos. Acerca la carga al torso sin balancearte y vuelve lentamente en ", ".", "Mantén les espatlles estables i guia el moviment amb els colzes. Apropa la càrrega al tronc sense balancejar-te i torna a poc a poc en ", ".", "Keep your shoulders steady and lead with your elbows. Bring the load toward your torso without swinging, then return slowly during the ", "."],
  ["Sigue la demostración visual, prepara una postura estable y realiza ", " con un recorrido cómodo y controlado.", "Segueix la demostració visual, prepara una postura estable i fes ", " amb un recorregut còmode i controlat.", "Follow the demonstration, get into a stable position and perform the ", " with a comfortable, controlled range."],
  ["Coloca los pies firmes y activa el abdomen. Desciende con control siguiendo la trayectoria de la demostración y empuja el suelo para volver a la posición inicial en ", ".", "Col·loca els peus ferms i activa l’abdomen. Baixa amb control seguint la trajectòria de la demostració i empeny el terra per tornar a la posició inicial en ", ".", "Plant your feet and brace your core. Follow the demonstration as you lower, then push the floor away to return to the start of the ", "."],
  ["Activa el abdomen y mantén la zona lumbar estable. Respira con normalidad y controla la posición durante ", " siguiendo la demostración.", "Activa l’abdomen i mantén estable la zona lumbar. Respira amb normalitat i controla la posició durant ", " seguint la demostració.", "Brace your core and keep your lower back stable. Breathe normally and hold the position during the ", ", following the demonstration."],
  ["Mantén un ritmo que puedas sostener y adapta la intensidad a tu nivel. Usa la demostración como referencia para realizar ", " con control.", "Mantén un ritme que puguis sostenir i adapta la intensitat al teu nivell. Fes servir la demostració com a referència per realitzar ", " amb control.", "Choose a pace you can sustain and adjust the intensity to your level. Use the demonstration as a guide to perform ", " with control."],
  ["Mantén la espalda neutra y lleva la cadera hacia atrás. Mantén la carga cerca del cuerpo y extiende la cadera con control al completar ", ".", "Mantén l’esquena neutra i porta els malucs enrere. Mantén la càrrega a prop del cos i estén els malucs amb control en completar ", ".", "Keep a neutral back and push your hips back. Keep the load close to your body and extend your hips with control to finish the ", "."],
];

function regexEscape(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function translateBundledExerciseName(value, language) {
  if (!bundledExerciseNameKeys.has(value.toLocaleLowerCase('es'))) return value;
  const exact = dictionaries[language]?.[value] || lowercaseDictionaries[language]?.[value.toLocaleLowerCase('es')];
  return exact || value;
}

function translateExerciseDescription(value, language) {
  const descriptions = {
    fr: [
      ['Gainez le tronc et mobilisez l’articulation ciblée sans élan. Contrôlez l’effort et le retour pendant le ', '.'],
      ['Gardez le tronc stable et les poignets alignés. Descendez sans forcer, puis poussez pour terminer le ', '.'],
      ['Gardez les épaules stables et guidez le mouvement avec les coudes. Ramenez la charge vers le torse sans élan, puis revenez lentement pendant le ', '.'],
      ['Suivez la démonstration, adoptez une position stable et effectuez le ', ' avec une amplitude confortable et contrôlée.'],
      ['Ancrez les pieds et contractez les abdominaux. Descendez de manière contrôlée en suivant la démonstration, puis poussez le sol pour terminer le ', '.'],
      ['Contractez les abdominaux et gardez le bas du dos stable. Respirez normalement et maintenez la position pendant le ', ' en suivant la démonstration.'],
      ['Choisissez un rythme soutenable et adaptez l’intensité à votre niveau. Suivez la démonstration pour effectuer le ', ' de manière contrôlée.'],
      ['Gardez le dos neutre et poussez les hanches vers l’arrière. Gardez la charge près du corps et tendez les hanches avec contrôle pour terminer le ', '.'],
    ],
    de: [
      ['Spanne den Rumpf an und bewege das Zielgelenk ohne Schwung. Kontrolliere sowohl die Anstrengung als auch die Rückbewegung beim ', '.'],
      ['Halte den Rumpf stabil und die Handgelenke gerade. Senke das Gewicht kontrolliert in einem angenehmen Bewegungsumfang und drücke die ', ' vollständig aus.'],
      ['Halte die Schultern stabil und führe die Bewegung mit den Ellbogen. Ziehe das Gewicht ohne Schwung zum Oberkörper und kehre beim ', ' langsam zurück.'],
      ['Folge der Demonstration, nimm eine stabile Position ein und führe die ', ' kontrolliert und mit angenehmem Bewegungsumfang aus.'],
      ['Stelle die Füße fest auf und spanne den Bauch an. Senke dich kontrolliert wie in der Demonstration und drücke dich beim ', ' wieder nach oben.'],
      ['Spanne den Bauch an und halte den unteren Rücken stabil. Atme normal und halte die Position beim ', ' wie in der Demonstration.'],
      ['Wähle ein dauerhaft machbares Tempo und passe die Intensität an dein Niveau an. Nutze die Demonstration für eine kontrollierte ', '.'],
      ['Halte den Rücken neutral und schiebe die Hüfte nach hinten. Führe das Gewicht nah am Körper und strecke die Hüfte kontrolliert, um das ', ' abzuschließen.'],
    ],
    it: [
      ['Stabilizza il busto e muovi l’articolazione interessata senza slancio. Controlla sia la fase di sforzo sia il ritorno durante il ', '.'],
      ['Mantieni stabile il busto e allinea i polsi. Scendi con controllo entro un movimento comodo e spingi per completare il ', '.'],
      ['Mantieni stabili le spalle e guida il movimento con i gomiti. Avvicina il carico al busto senza oscillare e torna lentamente durante il ', '.'],
      ['Segui la dimostrazione, assumi una posizione stabile ed esegui il ', ' con un movimento comodo e controllato.'],
      ['Tieni i piedi ben saldi e attiva l’addome. Scendi con controllo seguendo la dimostrazione, poi spingi il pavimento per tornare alla posizione iniziale nel ', '.'],
      ['Attiva l’addome e mantieni stabile la zona lombare. Respira normalmente e mantieni la posizione durante il ', ' seguendo la dimostrazione.'],
      ['Scegli un ritmo sostenibile e adatta l’intensità al tuo livello. Usa la dimostrazione come riferimento per eseguire il ', ' con controllo.'],
      ['Mantieni la schiena neutra e porta indietro il bacino. Tieni il carico vicino al corpo ed estendi l’anca con controllo per completare il ', '.'],
    ],
    pt: [
      ['Mantém o tronco firme e movimenta a articulação pretendida sem balanço. Controla a fase de esforço e o regresso durante o exercício ', '.'],
      ['Mantém o tronco estável e os pulsos alinhados. Desce de forma controlada num percurso confortável e empurra para concluir ', '.'],
      ['Mantém os ombros estáveis e conduz o movimento com os cotovelos. Aproxima a carga do tronco sem balanço e regressa lentamente durante ', '.'],
      ['Segue a demonstração, assume uma posição estável e executa ', ' com um movimento confortável e controlado.'],
      ['Fixa bem os pés e contrai o abdómen. Desce de forma controlada seguindo a demonstração e empurra o chão para regressar à posição inicial no exercício ', '.'],
      ['Contrai o abdómen e mantém a zona lombar estável. Respira normalmente e controla a posição durante ', ', seguindo a demonstração.'],
      ['Escolhe um ritmo sustentável e ajusta a intensidade ao teu nível. Usa a demonstração como referência para executar ', ' de forma controlada.'],
      ['Mantém as costas numa posição neutra e leva a anca para trás. Mantém a carga perto do corpo e estende a anca de forma controlada ao concluir ', '.'],
    ],
  };
  for (const [templateIndex, template] of exerciseDescriptionTemplates.entries()) {
    const [prefix, suffix] = template;
    const pattern = new RegExp(`^${regexEscape(prefix)}(.+?)${regexEscape(suffix)}$`, 'i');
    const match = value.match(pattern);
    if (!match || !bundledExerciseNameKeys.has(match[1].toLocaleLowerCase('es'))) continue;
    const localeIndex = language === 'ca' ? 2 : 4;
    const localizedName = translateBundledExerciseName(match[1], language).toLocaleLowerCase(language);
    const translatedPrefix = descriptions[language]?.[templateIndex]?.[0] || template[localeIndex];
    const translatedSuffix = descriptions[language]?.[templateIndex]?.[1] || template[localeIndex + 1];
    return `${translatedPrefix}${localizedName}${translatedSuffix}`;
  }
  return value;
}

function translateMessagePackErrorDetail(value, language) {
  const labels = {
    ca: ['Tipus de valor MessagePack no compatible', 'Format MessagePack no admès', 'No s’ha pogut llegir el MessagePack'],
    en: ['Unsupported MessagePack value type', 'Unsupported MessagePack format', 'Could not read the MessagePack file'],
    fr: ['Type de valeur MessagePack non pris en charge', 'Format MessagePack non pris en charge', 'Impossible de lire le fichier MessagePack'],
    de: ['Nicht unterstützter MessagePack-Werttyp', 'Nicht unterstütztes MessagePack-Format', 'MessagePack-Datei konnte nicht gelesen werden'],
    it: ['Tipo di valore MessagePack non supportato', 'Formato MessagePack non supportato', 'Impossibile leggere il file MessagePack'],
    pt: ['Tipo de valor MessagePack não suportado', 'Formato MessagePack não suportado', 'Não foi possível ler o ficheiro MessagePack'],
  }[language] || ['Unsupported MessagePack value type', 'Unsupported MessagePack format', 'Could not read the MessagePack file'];
  const exact = dictionaries[language]?.[value]
    || lowercaseDictionaries[language]?.[value.toLocaleLowerCase('es')];
  if (exact) return exact;

  let match = value.match(/^Tipo MessagePack no compatible: (.+)$/);
  if (match) return `${labels[0]}: ${match[1]}`;
  match = value.match(/^Formato MessagePack no admitido \(0x([0-9a-f]+)\)$/i);
  if (match) return `${labels[1]} (0x${match[1]})`;
  return value;
}

let activeLanguage = 'en';
const normalizeLanguage = (value) => {
  const normalized = String(value || '').toLowerCase();
  if (normalized.startsWith('fr')) return 'fr';
  if (normalized.startsWith('de')) return 'de';
  if (normalized.startsWith('it')) return 'it';
  if (normalized.startsWith('pt')) return 'pt';
  if (normalized.startsWith('ca')) return 'ca';
  if (normalized.startsWith('es')) return 'es';
  if (normalized.startsWith('en')) return 'en';
  return 'en';
};

export function resolveLanguage(preference = 'system') {
  if (preference !== 'system') return normalizeLanguage(preference);
  const systemLanguage = globalThis.navigator?.languages?.[0]
    || globalThis.navigator?.language
    || 'en';
  // Unsupported device locales always fall back to English.
  return normalizeLanguage(systemLanguage);
}

const localeLoaders = {
  ca: () => import('./locales/ca.json'),
  en: () => import('./locales/en.json'),
  fr: () => import('./locales/fr.json'),
  de: () => import('./locales/de.json'),
  it: () => import('./locales/it.json'),
  pt: () => import('./locales/pt.json'),
};
const localeLoadPromises = new Map();

function loadLocale(language) {
  if (!localeLoadPromises.has(language)) {
    const promise = localeLoaders[language]().then(({ default: locale }) => {
      for (const [spanish, translated] of Object.entries(locale.translations)) {
        dictionaries[language][spanish] = translated;
        lowercaseDictionaries[language][spanish.toLocaleLowerCase('es')] = translated;
      }
      for (const [spanish, translated] of Object.entries(locale.exerciseNames || {})) {
        dictionaries[language][spanish] = translated;
        lowercaseDictionaries[language][spanish.toLocaleLowerCase('es')] = translated;
      }
    });
    localeLoadPromises.set(language, promise);
  }
  return localeLoadPromises.get(language);
}

export function activateLanguage(language) {
  activeLanguage = normalizeLanguage(language);
  return localeLoaders[activeLanguage]
    ? loadLocale(activeLanguage)
    : Promise.resolve();
}

export function intlLocale(language = activeLanguage) {
  return ({ ca: 'ca-ES', en: 'en-US', fr: 'fr-FR', de: 'de-DE', it: 'it-IT', pt: 'pt-PT', es: 'es-ES' })[language] || 'en-US';
}

export function decimalSeparator(language = activeLanguage) {
  return new Intl.NumberFormat(intlLocale(language), { minimumFractionDigits: 1 })
    .formatToParts(1.1)
    .find((part) => part.type === 'decimal')?.value || '.';
}

// Accept the separator shown for the active language and the alternate one,
// while keeping the input itself as text so mobile keyboards can enter either.
export function parseLocalizedDecimal(value) {
  let normalized = String(value ?? '').trim().replace(/[\s\u00a0\u202f']/g, '');
  if (!normalized) return Number.NaN;
  const lastDot = normalized.lastIndexOf('.');
  const lastComma = normalized.lastIndexOf(',');
  if (lastDot >= 0 && lastComma >= 0) {
    const decimalIndex = Math.max(lastDot, lastComma);
    const integerPart = normalized.slice(0, decimalIndex).replace(/[.,]/g, '');
    const fractionPart = normalized.slice(decimalIndex + 1).replace(/[.,]/g, '');
    normalized = `${integerPart}.${fractionPart}`;
  } else {
    normalized = normalized.replace(',', '.');
  }
  return /^[-+]?(?:\d+\.?\d*|\.\d+)(?:e[-+]?\d+)?$/i.test(normalized)
    ? Number(normalized)
    : Number.NaN;
}

export function translateText(value) {
  if (typeof value !== 'string' || !value) return value;
  value = value.replace(/\bCm\b/g, 'cm');
  if (activeLanguage === 'es') return value;
  const leading = value.match(/^\s*/)?.[0] || '';
  const trailing = value.match(/\s*$/)?.[0] || '';
  const content = value.slice(leading.length, value.length - trailing.length).replace(/\s+/g, ' ');
  const exact = dictionaries[activeLanguage][content];
  if (exact) return `${leading}${exact}${trailing}`;

  const dynamic = translateDynamicSentence(content, activeLanguage);
  if (dynamic !== content) return `${leading}${dynamic}${trailing}`;

  if (content.includes(' · ')) {
    const parts = content.split(' · ');
    const translatedParts = parts.map((part) => dictionaries[activeLanguage][part] || translateBundledExerciseName(part, activeLanguage));
    if (translatedParts.some((part, index) => part !== parts[index])) return `${leading}${translatedParts.join(' · ')}${trailing}`;
  }

  const exerciseName = translateBundledExerciseName(content, activeLanguage);
  if (exerciseName !== content) return `${leading}${exerciseName}${trailing}`;

  const description = translateExerciseDescription(content, activeLanguage);
  if (description !== content) return `${leading}${description}${trailing}`;

  const countPhrase = content.match(/^(\d+\s+)(.+)$/);
  if (countPhrase) {
    const localizedWords = countPhrase[2].replace(/[\p{L}\p{M}]+/gu, (word) => {
      const lower = word.toLocaleLowerCase('es');
      return dictionaries[activeLanguage][lower]
        || dictionaries[activeLanguage][`${lower[0]?.toLocaleUpperCase(activeLanguage)}${lower.slice(1)}`]
        || word;
    });
    if (localizedWords !== countPhrase[2]) return `${leading}${countPhrase[1]}${localizedWords}${trailing}`;
  }

  const generatedLabel = content.match(/^(Cómo hacer|Demostración de|Cargando imagen de|Músculos principales de) (.+)$/i);
  if (generatedLabel) {
    const localizedName = translateBundledExerciseName(generatedLabel[2], activeLanguage);
    const label = generatedLabel[1].toLocaleLowerCase('es');
    const prefixes = {
      ca: { 'cómo hacer': 'Com fer', 'demostración de': 'Demostració de', 'cargando imagen de': 'Carregant la imatge de', 'músculos principales de': 'Músculs principals de' },
      en: { 'cómo hacer': 'How to do', 'demostración de': 'Demonstration of', 'cargando imagen de': 'Loading image of', 'músculos principales de': 'Primary muscles for' },
      fr: { 'cómo hacer': 'Comment faire', 'demostración de': 'Démonstration de', 'cargando imagen de': 'Chargement de l’image de', 'músculos principales de': 'Muscles principaux de' },
      de: { 'cómo hacer': 'So führst du', 'demostración de': 'Demonstration für', 'cargando imagen de': 'Bild wird geladen: ', 'músculos principales de': 'Primäre Muskeln für' },
      it: { 'cómo hacer': 'Come eseguire', 'demostración de': 'Dimostrazione di', 'cargando imagen de': 'Caricamento immagine di', 'músculos principales de': 'Muscoli principali per' },
      pt: { 'cómo hacer': 'Como executar', 'demostración de': 'Demonstração de', 'cargando imagen de': 'A carregar a imagem de', 'músculos principales de': 'Músculos principais de' },
    };
    const prefix = prefixes[activeLanguage]?.[label] || prefixes.en[label];
    return `${leading}${prefix} ${localizedName}${trailing}`;
  }
  return value;
}

function translateEnglishDynamic(value, language) {
  const fr = language === 'fr';
  const de = language === 'de';
  const it = language === 'it';
  const pt = language === 'pt';
  let match = value.match(/^Delete (\d+)$/);
  if (match) return fr ? `Supprimer ${match[1]}` : de ? `${match[1]} löschen` : pt ? `Eliminar ${match[1]}` : `Elimina ${match[1]}`;
  match = value.match(/^(\d+) (routine|routines) with (\d+) (exercise|exercises) in total will be added\.(?: (\d+) (new exercise|new exercises) will be added to your library\.| The included exercises are already in your library\.)? Would you like to continue\?$/);
  if (match) {
    const [count, exercises] = [Number(match[1]), Number(match[3])];
    const routineLabel = fr ? (count === 1 ? 'routine' : 'routines') : de ? (count === 1 ? 'Trainingsplan' : 'Trainingspläne') : pt ? (count === 1 ? 'rotina' : 'rotinas') : (count === 1 ? 'routine' : 'routine');
    const exerciseLabel = fr ? (exercises === 1 ? 'exercice' : 'exercices') : de ? (exercises === 1 ? 'Übung' : 'Übungen') : pt ? (exercises === 1 ? 'exercício' : 'exercícios') : (exercises === 1 ? 'esercizio' : 'esercizi');
    let sentence = fr ? `${count} ${routineLabel} contenant ${exercises} ${exerciseLabel} au total seront ajoutées.`
      : de ? `${count} ${routineLabel} mit insgesamt ${exercises} ${exerciseLabel} werden hinzugefügt.`
        : pt ? `Serão adicionadas ${count} ${routineLabel} com ${exercises} ${exerciseLabel} no total.`
          : `Verranno aggiunte ${count} ${routineLabel} con ${exercises} ${exerciseLabel} in totale.`;
    if (match[4]) {
      const n = Number(match[4]);
      sentence += fr ? ` ${n} ${n === 1 ? 'nouvel exercice sera ajouté' : 'nouveaux exercices seront ajoutés'} à votre bibliothèque.`
        : de ? ` ${n} neue ${n === 1 ? 'Übung wird' : 'Übungen werden'} deiner Bibliothek hinzugefügt.`
          : pt ? ` Serão adicionados ${n} ${n === 1 ? 'novo exercício' : 'novos exercícios'} à tua biblioteca.`
            : ` ${n} ${n === 1 ? 'nuovo esercizio verrà aggiunto' : 'nuovi esercizi verranno aggiunti'} alla tua libreria.`;
    } else if (value.includes('already in your library')) {
      sentence += fr ? ' Les exercices inclus sont déjà dans votre bibliothèque.'
        : de ? ' Die enthaltenen Übungen sind bereits in deiner Bibliothek.'
          : pt ? ' Os exercícios incluídos já estão na tua biblioteca.'
            : ' Gli esercizi inclusi sono già nella tua libreria.';
    }
    return sentence + (fr ? ' Voulez-vous continuer ?' : de ? ' Möchtest du fortfahren?' : pt ? ' Queres continuar?' : ' Vuoi continuare?');
  }
  match = value.match(/^(\d+) (routine|routines) with (\d+) (exercise|exercises) will be added to ProFit\. Would you like to continue\?$/);
  if (match) return fr ? `${match[1]} ${Number(match[1]) === 1 ? 'routine sera ajoutée' : 'routines seront ajoutées'} à ProFit avec ${match[3]} ${Number(match[3]) === 1 ? 'exercice' : 'exercices'}. Voulez-vous continuer?`
    : de ? `${match[1]} ${Number(match[1]) === 1 ? 'Trainingsplan wird' : 'Trainingspläne werden'} mit ${match[3]} ${Number(match[3]) === 1 ? 'Übung' : 'Übungen'} zu ProFit hinzugefügt. Möchtest du fortfahren?`
      : pt ? `Serão adicionadas ${match[1]} ${Number(match[1]) === 1 ? 'rotina' : 'rotinas'} ao ProFit, com ${match[3]} ${Number(match[3]) === 1 ? 'exercício' : 'exercícios'}. Queres continuar?`
        : `Verranno aggiunte ${match[1]} ${Number(match[1]) === 1 ? 'routine' : 'routine'} a ProFit con ${match[3]} ${Number(match[3]) === 1 ? 'esercizio' : 'esercizi'}. Vuoi continuare?`;
  match = value.match(/^(\d+(?:[.,]\d+)?) min estimated$/);
  if (match) return fr ? `${match[1]} min estimées` : de ? `${match[1]} Min. geschätzt` : pt ? `${match[1]} min estimados` : `${match[1]} min stimati`;
  match = value.match(/^(.+?), no workouts$/);
  if (match) return fr ? `${match[1]}, aucune séance` : de ? `${match[1]}, keine Trainingseinheiten` : pt ? `${match[1]}, nenhum treino` : `${match[1]}, nessuna sessione`;
  match = value.match(/^(.+?), (\d+) (workout|workouts)$/);
  if (match) return fr ? `${match[1]}, ${match[2]} ${Number(match[2]) === 1 ? 'séance' : 'séances'}`
    : de ? `${match[1]}, ${match[2]} ${Number(match[2]) === 1 ? 'Trainingseinheit' : 'Trainingseinheiten'}`
      : pt ? `${match[1]}, ${match[2]} ${Number(match[2]) === 1 ? 'treino' : 'treinos'}`
        : `${match[1]}, ${match[2]} ${Number(match[2]) === 1 ? 'sessione' : 'sessioni'}`;
  match = value.match(/^We use your latest weigh-in \((.+?) kg\) as a reference\. Water is estimated at 35 mL\/kg\.$/);
  if (match) return fr ? `Nous utilisons votre dernière pesée (${match[1]} kg) comme référence. L’eau est estimée à 35 mL/kg.`
    : de ? `Dein letzter Wiegeeintrag (${match[1]} kg) dient als Richtwert. Der Wasserbedarf wird auf 35 mL/kg geschätzt.`
      : pt ? `Usamos a tua pesagem mais recente (${match[1]} kg) como referência. A água é estimada em 35 mL/kg.`
        : `Usiamo l’ultima pesata (${match[1]} kg) come riferimento. L’acqua è stimata a 35 mL/kg.`;
  match = value.match(/^Step (\d+) of (\d+)$/);
  if (match) return fr ? `Étape ${match[1]} sur ${match[2]}` : de ? `Schritt ${match[1]} von ${match[2]}` : pt ? `Passo ${match[1]} de ${match[2]}` : `Passaggio ${match[1]} di ${match[2]}`;
  match = value.match(/^GETTING STARTED · (\d{2}) \/ (\d{2})$/);
  if (match) return fr ? `POUR COMMENCER · ${match[1]} / ${match[2]}` : de ? `ERSTE SCHRITTE · ${match[1]} / ${match[2]}` : pt ? `GUIA DE INÍCIO · ${match[1]} / ${match[2]}` : `PER INIZIARE · ${match[1]} / ${match[2]}`;
  match = value.match(/^(\d+) active days? this week$/);
  if (match) return fr ? `${match[1]} ${Number(match[1]) === 1 ? 'jour actif' : 'jours actifs'} cette semaine` : de ? `${match[1]} aktive Tage diese Woche` : pt ? `${match[1]} ${Number(match[1]) === 1 ? 'dia ativo' : 'dias ativos'} esta semana` : `${match[1]} ${Number(match[1]) === 1 ? 'giorno attivo' : 'giorni attivi'} questa settimana`;
  match = value.match(/^(Collapse|Expand) group (.+)$/);
  if (match) {
    const word = fr ? (match[1] === 'Collapse' ? 'Réduire' : 'Développer') : de ? (match[1] === 'Collapse' ? 'Einklappen' : 'Ausklappen') : pt ? (match[1] === 'Collapse' ? 'Recolher' : 'Expandir') : (match[1] === 'Collapse' ? 'Comprimi' : 'Espandi');
    if (match[2] === 'Sin grupo') return fr ? `${word} les routines sans groupe` : de ? `${word} Trainingspläne ohne Gruppe` : pt ? `${word} rotinas sem grupo` : `${word} le routine senza gruppo`;
    return `${word} ${fr ? 'le groupe' : de ? 'die Gruppe' : pt ? 'o grupo' : 'il gruppo'} ${match[2]}`;
  }
  match = value.match(/^Create a routine (?:in the (.+) group|without a group)$/);
  if (match) return match[1] ? (fr ? `Créer une routine dans le groupe ${match[1]}` : de ? `Trainingsplan in der Gruppe ${match[1]} erstellen` : pt ? `Criar uma rotina no grupo ${match[1]}` : `Crea una routine nel gruppo ${match[1]}`)
    : (fr ? 'Créer une routine sans groupe' : de ? 'Trainingsplan ohne Gruppe erstellen' : pt ? 'Criar uma rotina sem grupo' : 'Crea una routine senza gruppo');
  match = value.match(/^Drag (.+) to reorder$/);
  if (match) return fr ? `Faites glisser ${match[1]} pour réorganiser` : de ? `Ziehe ${match[1]}, um die Reihenfolge zu ändern` : pt ? `Arrasta ${match[1]} para reordenar` : `Trascina ${match[1]} per riordinare`;
  match = value.match(/^More options for (.+)$/);
  if (match) return fr ? `Plus d’options pour ${match[1]}` : de ? `Weitere Optionen für ${match[1]}` : pt ? `Mais opções para ${match[1]}` : `Altre opzioni per ${match[1]}`;
  match = value.match(/^Comment for (.+)$/);
  if (match) return fr ? `Commentaire pour ${match[1]}` : de ? `Kommentar für ${match[1]}` : pt ? `Comentário para ${match[1]}` : `Commento per ${match[1]}`;
  match = value.match(/^Remove a set from (.+)$/);
  if (match) return fr ? `Retirer une série de ${match[1]}` : de ? `Einen Satz bei ${match[1]} entfernen` : pt ? `Remover uma série de ${match[1]}` : `Rimuovi una serie da ${match[1]}`;
  match = value.match(/^Add a set to (.+)$/);
  if (match) return fr ? `Ajouter une série à ${match[1]}` : de ? `Einen Satz zu ${match[1]} hinzufügen` : pt ? `Adicionar uma série a ${match[1]}` : `Aggiungi una serie a ${match[1]}`;
  match = value.match(/^Set (\d+) weight$/);
  if (match) return fr ? `Poids de la série ${match[1]}` : de ? `Gewicht für Satz ${match[1]}` : pt ? `Peso da série ${match[1]}` : `Peso della serie ${match[1]}`;
  match = value.match(/^Activity time in minutes for (.+)$/);
  if (match) return fr ? `Durée de l’activité en minutes pour ${match[1]}` : de ? `Aktivitätsdauer in Minuten für ${match[1]}` : pt ? `Duração da atividade em minutos para ${match[1]}` : `Durata dell’attività in minuti per ${match[1]}`;
  match = value.match(/^Mark set (\d+) of (.+?) complete(?:\. Use the previous set: (.+))?$/);
  if (match) {
    const done = fr ? `Marquer la série ${match[1]} de ${match[2]} comme terminée` : de ? `Satz ${match[1]} bei ${match[2]} als erledigt markieren` : pt ? `Marcar a série ${match[1]} de ${match[2]} como concluída` : `Segna la serie ${match[1]} di ${match[2]} come completata`;
    return match[3] ? `${done}${fr ? `. Reprendre la série précédente : ${match[3]}` : de ? `. Vorherigen Satz übernehmen: ${match[3]}` : pt ? `. Utilizar a série anterior: ${match[3]}` : `. Usa la serie precedente: ${match[3]}`}` : done;
  }
  match = value.match(/^Muscle chart: (\d+) records across (\d+) visible muscle groups\.$/);
  if (match) return fr ? `Graphique musculaire : ${match[1]} entrées dans ${match[2]} groupes musculaires visibles.` : de ? `Muskelübersicht: ${match[1]} Einträge in ${match[2]} sichtbaren Muskelgruppen.` : pt ? `Gráfico muscular: ${match[1]} registos em ${match[2]} grupos musculares visíveis.` : `Grafico muscolare: ${match[1]} registrazioni in ${match[2]} gruppi muscolari visibili.`;
  match = value.match(/^(\d+) weeks achieved$/);
  if (match) return fr ? `${match[1]} semaines validées` : de ? `${match[1]} Wochen erreicht` : pt ? `${match[1]} semanas concluídas` : `${match[1]} settimane raggiunte`;
  match = value.match(/^Delete the full range \((\d+)\)$/);
  if (match) return fr ? `Supprimer toute la période (${match[1]})` : de ? `Den gesamten Zeitraum löschen (${match[1]})` : pt ? `Eliminar todo o período (${match[1]})` : `Elimina tutto il periodo (${match[1]})`;
  match = value.match(/^Delete all workouts from this day \((\d+)\)$/);
  if (match) return fr ? `Supprimer toutes les séances de ce jour (${match[1]})` : de ? `Alle Trainingseinheiten dieses Tages löschen (${match[1]})` : pt ? `Eliminar todos os treinos deste dia (${match[1]})` : `Elimina tutte le sessioni di questo giorno (${match[1]})`;
  match = value.match(/^Delete (.+) group and its (\d+) routines$/);
  if (match) return fr ? `Supprimer le groupe ${match[1]} et ses ${match[2]} routines` : de ? `Gruppe ${match[1]} und ${match[2]} zugehörige Trainingspläne löschen` : pt ? `Eliminar o grupo ${match[1]} e as suas ${match[2]} rotinas` : `Elimina il gruppo ${match[1]} e le sue ${match[2]} routine`;
  match = value.match(/^“(.+?)” exercise imported$/);
  if (match) return fr ? `Exercice « ${match[1]} » importé` : de ? `Übung „${match[1]}“ importiert` : pt ? `Exercício « ${match[1]} » importado` : `Esercizio «${match[1]}» importato`;
  match = value.match(/^“(.+?)” routine imported$/);
  if (match) return fr ? `Routine « ${match[1]} » importée` : de ? `Trainingsplan „${match[1]}“ importiert` : pt ? `Rotina « ${match[1]} » importada` : `Routine «${match[1]}» importata`;
  match = value.match(/^“(.+?)” workout imported$/);
  if (match) return fr ? `Séance « ${match[1]} » importée` : de ? `Training „${match[1]}“ importiert` : pt ? `Treino « ${match[1]} » importado` : `Sessione «${match[1]}» importata`;
  match = value.match(/^Your last workout was (\d+) (day|days) ago\. Ready to get back to it\?$/);
  if (match) return fr ? `Votre dernière séance remonte à ${match[1]} ${Number(match[1]) === 1 ? 'jour' : 'jours'}. Prêt à reprendre ?` : de ? `Dein letztes Training war vor ${match[1]} ${Number(match[1]) === 1 ? 'Tag' : 'Tagen'}. Bereit für die nächste Einheit?` : pt ? `O teu último treino foi há ${match[1]} ${Number(match[1]) === 1 ? 'dia' : 'dias'}. Queres voltar a treinar?` : `L’ultimo allenamento risale a ${match[1]} ${Number(match[1]) === 1 ? 'giorno' : 'giorni'} fa. Ti va di riprendere?`;
  match = value.match(/^(\d+) workouts to go\. Each one brings you closer\.$/);
  if (match) return fr ? `Encore ${match[1]} séances. Chacune vous rapproche de votre objectif.` : de ? `Noch ${match[1]} Trainingseinheiten. Jede bringt dich deinem Ziel näher.` : pt ? `Faltam-te ${match[1]} treinos. Cada um aproxima-te do teu objetivo.` : `Ti mancano ${match[1]} sessioni. Ognuna ti avvicina al tuo obiettivo.`;
  match = value.match(/^(\d+)-workout milestone reached! The next one is (\d+) workouts away\.$/);
  if (match) return fr ? `Jalon des ${match[1]} séances atteint ! Le prochain est à ${match[2]} séances.` : de ? `${match[1]} Trainingseinheiten geschafft! Der nächste Meilenstein ist noch ${match[2]} Einheiten entfernt.` : pt ? `Marco de ${match[1]} treinos alcançado! O próximo fica a ${match[2]} treinos de distância.` : `Traguardo di ${match[1]} sessioni raggiunto! Il prossimo è a ${match[2]} sessioni.`;
  return value;
}

function translateDynamicSentence(value, language) {
  if (language === 'fr' || language === 'de' || language === 'it' || language === 'pt') {
    let fragment = value.match(/^(\d+)\s*(días? activo|días? consecutivos|día consecutivo|sesiones?|series?|días esta semana|min de sesión|min estimados|mejor peso|semanas seguidas|semanas cumplidas|sesiones registradas)$/i);
    if (fragment) {
      const count = Number(fragment[1]);
      const key = fragment[2].toLocaleLowerCase('es');
      const translations = {
        fr: {
          'día activo': 'jour actif', 'días activo': 'jours actifs', 'días activos': 'jours actifs', 'días consecutivos': 'jours consécutifs',
          'día consecutivo': 'jour consécutif', 'sesión': 'séance', 'sesiones': 'séances', 'serie': 'série', 'series': 'séries',
          'días esta semana': 'jours cette semaine', 'min de sesión': 'min de séance', 'min estimados': 'min estimées',
          'mejor peso': 'meilleur poids', 'semanas seguidas': 'semaines consécutives', 'semanas cumplidas': 'semaines accomplies', 'sesiones registradas': 'séances enregistrées',
        },
        de: {
          'día activo': 'aktiver Tag', 'días activo': 'aktive Tage', 'días activos': 'aktive Tage', 'días consecutivos': 'aufeinanderfolgende Tage',
          'día consecutivo': 'aufeinanderfolgender Tag', 'sesión': 'Trainingseinheit', 'sesiones': 'Trainingseinheiten', 'serie': 'Satz', 'series': 'Sätze',
          'días esta semana': 'Tage diese Woche', 'min de sesión': 'Min. Training', 'min estimados': 'Min. geschätzt',
          'mejor peso': 'höchstes Gewicht', 'semanas seguidas': 'Wochen in Folge', 'semanas cumplidas': 'erreichte Wochen', 'sesiones registradas': 'erfasste Trainingseinheiten',
        },
        it: {
          'día activo': 'giorno attivo', 'días activo': 'giorni attivi', 'días activos': 'giorni attivi', 'días consecutivos': 'giorni consecutivi',
          'día consecutivo': 'giorno consecutivo', 'sesión': 'sessione', 'sesiones': 'sessioni', 'serie': 'serie', 'series': 'serie',
          'días esta semana': 'giorni questa settimana', 'min de sesión': 'min di sessione', 'min estimados': 'min stimati',
          'mejor peso': 'peso massimo', 'semanas seguidas': 'settimane consecutive', 'semanas cumplidas': 'settimane completate', 'sesiones registradas': 'sessioni registrate',
        },
        pt: {
          'día activo': 'dia ativo', 'días activo': 'dias ativos', 'días activos': 'dias ativos', 'días consecutivos': 'dias consecutivos',
          'día consecutivo': 'dia consecutivo', 'sesión': 'sessão', 'sesiones': 'sessões', 'serie': 'série', 'series': 'séries',
          'días esta semana': 'dias esta semana', 'min de sesión': 'min de treino', 'min estimados': 'min estimados',
          'mejor peso': 'maior peso', 'semanas seguidas': 'semanas consecutivas', 'semanas cumplidas': 'semanas concluídas', 'sesiones registradas': 'treinos registados',
        },
      }[language];
      const translated = translations[key];
      if (translated) return `${count} ${translated}`;
    }
    const english = translateDynamicSentence(value, 'en');
    return english === value ? value : translateEnglishDynamic(english, language);
  }
  const ca = language === 'ca';
  let match = value.match(/^Eliminar (\d+)$/);
  if (match) return ca ? `Eliminar ${match[1]}` : `Delete ${match[1]}`;
  match = value.match(/^Se añadir(?:á|án) (\d+) rutinas? con (\d+) ejercicios? en total\.(?: Se añadir(?:á|án) (\d+) ejercicios? nuevos? a tu biblioteca\.| Los ejercicios incluidos ya están en tu biblioteca\.)? ¿Quieres continuar\?$/);
  if (match) {
    const routines = Number(match[1]) === 1 ? (ca ? 'rutina' : 'routine') : (ca ? 'rutines' : 'routines');
    const exercises = Number(match[2]) === 1 ? (ca ? 'exercici' : 'exercise') : (ca ? 'exercicis' : 'exercises');
    let sentence = ca
      ? `${Number(match[1]) === 1 ? 'S’afegirà' : 'S’afegiran'} ${match[1]} ${routines} amb ${match[2]} ${exercises} en total.`
      : `${match[1]} ${routines} with ${match[2]} ${exercises} in total will be added.`;
    if (match[3]) {
      const newExercises = Number(match[3]) === 1 ? (ca ? 'exercici nou' : 'new exercise') : (ca ? 'exercicis nous' : 'new exercises');
      sentence += ca
        ? ` ${Number(match[3]) === 1 ? 'S’afegirà' : 'S’afegiran'} ${match[3]} ${newExercises} a la biblioteca.`
        : ` ${match[3]} ${newExercises} will be added to your library.`;
    } else if (value.includes('Los ejercicios incluidos')) {
      sentence += ca
        ? ' Els exercicis inclosos ja són a la teva biblioteca.'
        : ' The included exercises are already in your library.';
    }
    return sentence + (ca ? ' Vols continuar?' : ' Would you like to continue?');
  }
  match = value.match(/^Se añadirán (\d+) rutinas? a ProFit, con (\d+) ejercicios?\. ¿Quieres continuar\?$/);
  if (match) return ca
    ? `S’afegiran ${match[1]} ${Number(match[1]) === 1 ? 'rutina' : 'rutines'} a ProFit, amb ${match[2]} ${Number(match[2]) === 1 ? 'exercici' : 'exercicis'}. Vols continuar?`
    : `${match[1]} ${Number(match[1]) === 1 ? 'routine' : 'routines'} with ${match[2]} ${Number(match[2]) === 1 ? 'exercise' : 'exercises'} will be added to ProFit. Would you like to continue?`;
  match = value.match(/^(\d+(?:[.,]\d+)?) min estimados$/);
  if (match) return ca ? `${match[1]} min estimats` : `${match[1]} min estimated`;
  match = value.match(/^(.+?), sin entrenamientos$/);
  if (match) return ca ? `${match[1]}, sense entrenaments` : `${match[1]}, no workouts`;
  match = value.match(/^(.+?), (\d+) entrenamientos?$/);
  if (match) return ca
    ? `${match[1]}, ${match[2]} ${Number(match[2]) === 1 ? 'entrenament' : 'entrenaments'}`
    : `${match[1]}, ${match[2]} ${Number(match[2]) === 1 ? 'workout' : 'workouts'}`;
  match = value.match(/^Usamos tu último pesaje \(([\d.,]+) kg\) como referencia\. El agua se estima en 35 mL\/kg\.$/);
  if (match) return ca
    ? `Fem servir l’últim pesatge (${match[1]} kg) com a referència. L’aigua s’estima en 35 mL/kg.`
    : `We use your latest weigh-in (${match[1]} kg) as a reference. Water is estimated at 35 mL/kg.`;
  match = value.match(/^Paso (\d+) de (\d+)$/);
  if (match) return ca ? `Pas ${match[1]} de ${match[2]}` : `Step ${match[1]} of ${match[2]}`;
  match = value.match(/^GUÍA DE INICIO · (\d{2}) \/ (\d{2})$/);
  if (match) return ca ? `GUIA D’INICI · ${match[1]} / ${match[2]}` : `GETTING STARTED · ${match[1]} / ${match[2]}`;
  const exerciseName = (name) => translateBundledExerciseName(name, language);
  const localizedLabel = (label) => dictionaries[language]?.[label] || label;
  match = value.match(/^(\d+) (día activo|días activos) esta semana$/);
  if (match) return ca
    ? `${match[1]} ${Number(match[1]) === 1 ? 'dia actiu' : 'dies actius'} aquesta setmana`
    : `${match[1]} ${Number(match[1]) === 1 ? 'active day' : 'active days'} this week`;
  match = value.match(/^(Contraer|Expandir) grupo (.+)$/);
  if (match) {
    const verb = ca ? (match[1] === 'Contraer' ? 'Plega' : 'Desplega') : (match[1] === 'Contraer' ? 'Collapse' : 'Expand');
    if (match[2] === 'Sin grupo') return ca ? `${verb} les rutines sense grup` : `${verb} ungrouped routines`;
    return `${verb} ${ca ? 'el grup' : 'group'} ${localizedLabel(match[2])}`;
  }
  match = value.match(/^Crear rutina en (.+)$/);
  if (match) {
    if (match[1] === 'Sin grupo') return ca ? 'Crea una rutina sense grup' : 'Create a routine without a group';
    return ca ? `Crea una rutina al grup ${localizedLabel(match[1])}` : `Create a routine in the ${localizedLabel(match[1])} group`;
  }
  match = value.match(/^Arrastrar (.+?) para cambiar (?:su orden|el orden)$/);
  if (match) {
    const label = localizedLabel(match[1]);
    return ca ? `Arrossega ${label} per canviar-ne l’ordre` : `Drag ${label} to reorder`;
  }
  match = value.match(/^Más opciones para (.+)$/);
  if (match) return ca ? `Més opcions per a ${exerciseName(match[1])}` : `More options for ${exerciseName(match[1])}`;
  match = value.match(/^Comentario para (.+)$/);
  if (match) return ca ? `Comentari per a ${exerciseName(match[1])}` : `Comment for ${exerciseName(match[1])}`;
  match = value.match(/^Quitar serie de (.+)$/);
  if (match) return ca ? `Treure una sèrie de ${exerciseName(match[1])}` : `Remove a set from ${exerciseName(match[1])}`;
  match = value.match(/^Añadir serie a (.+)$/);
  if (match) return ca ? `Afegir una sèrie a ${exerciseName(match[1])}` : `Add a set to ${exerciseName(match[1])}`;
  match = value.match(/^Quitar (.+)$/);
  if (match) return ca ? `Treure ${exerciseName(match[1])}` : `Remove ${exerciseName(match[1])}`;
  match = value.match(/^(Cerrar|Editar) plantilla de (.+)$/);
  if (match) return ca
    ? `${match[1] === 'Cerrar' ? 'Tancar' : 'Editar'} la plantilla de ${exerciseName(match[2])}`
    : `${match[1] === 'Cerrar' ? 'Close' : 'Edit'} the template for ${exerciseName(match[2])}`;
  match = value.match(/^Peso serie (\d+)$/);
  if (match) return ca ? `Pes de la sèrie ${match[1]}` : `Set ${match[1]} weight`;
  match = value.match(/^(Reps|Duración \(s\))(?: de la serie (\d+))? para (.+)$/);
  if (match) {
    const label = localizedLabel(match[1]);
    const series = match[2] ? (ca ? ` de la sèrie ${match[2]}` : ` for set ${match[2]}`) : '';
    return ca ? `${label}${series} per a ${exerciseName(match[3])}` : `${label}${series} for ${exerciseName(match[3])}`;
  }
  match = value.match(/^Tiempo de actividad en minutos para (.+)$/);
  if (match) return ca ? `Temps d’activitat en minuts per a ${exerciseName(match[1])}` : `Activity time in minutes for ${exerciseName(match[1])}`;
  match = value.match(/^Marcar serie completada\. Si está vacía, copiar última serie: (.+)$/);
  if (match) return ca
    ? `Marca la sèrie com a completada. Si és buida, copia l’última sèrie: ${match[1]}`
    : `Mark set complete. If empty, copy the previous set: ${match[1]}`;
  match = value.match(/^Marcar serie (\d+) de (.+?) como completada(?:\. Usar última serie: (.+))?$/);
  if (match) {
    const completion = ca
      ? `Marca la sèrie ${match[1]} de ${exerciseName(match[2])} com a completada`
      : `Mark set ${match[1]} of ${exerciseName(match[2])} complete`;
    return match[3]
      ? `${completion}${ca ? `. Fes servir l’última sèrie: ${match[3]}` : `. Use the previous set: ${match[3]}`}`
      : completion;
  }
  match = value.match(/^Radar de músculos: (\d+) registros en (\d+) grupos musculares visibles\.$/);
  if (match) return ca
    ? `Radar muscular: ${match[1]} registres en ${match[2]} grups musculars visibles.`
    : `Muscle chart: ${match[1]} records across ${match[2]} visible muscle groups.`;
  match = value.match(/^(\d+) semanas cumplidas$/);
  if (match) return ca ? `${match[1]} setmanes assolides` : `${match[1]} weeks achieved`;
  match = value.match(/^Eliminar todo el rango \(([0-9]+)\)$/);
  if (match) return ca ? `Eliminar tot el rang (${match[1]})` : `Delete the full range (${match[1]})`;
  match = value.match(/^Eliminar todas las sesiones de este día \(([0-9]+)\)$/);
  if (match) return ca ? `Eliminar totes les sessions d’aquest dia (${match[1]})` : `Delete all workouts from this day (${match[1]})`;
  match = value.match(/^Eliminar (.+?) de la lista y del radar$/);
  if (match) return ca
    ? `Eliminar ${translateBundledExerciseName(match[1], language)} de la llista i del radar`
    : `Remove ${translateBundledExerciseName(match[1], language)} from the list and chart`;
  match = value.match(/^Eliminar grupo (.+?) y sus (\d+) rutinas$/);
  if (match) return ca
    ? `Eliminar el grup ${match[1]} i les seves ${match[2]} rutines`
    : `Delete ${match[1]} group and its ${match[2]} routines`;
  match = value.match(/^Eliminar (.+)$/);
  if (match) return ca
    ? `Eliminar ${translateBundledExerciseName(match[1], language)}`
    : `Delete ${translateBundledExerciseName(match[1], language)}`;
  match = value.match(/^Iniciar (.+)$/);
  if (match) return ca
    ? `Iniciar ${translateBundledExerciseName(match[1], language)}`
    : `Start ${translateBundledExerciseName(match[1], language)}`;
  match = value.match(/^Añadir (.+?) a la rutina$/);
  if (match) return ca
    ? `Afegir ${translateBundledExerciseName(match[1], language)} a la rutina`
    : `Add ${translateBundledExerciseName(match[1], language)} to routine`;
  if (value === 'Compartir rutinas sin grupo') return ca ? 'Compartir rutines sense grup' : 'Share ungrouped routines';
  match = value.match(/^Compartir grupo (.+)$/);
  if (match) return ca ? `Compartir el grup ${match[1]}` : `Share the ${match[1]} group`;
  match = value.match(/^Compartir (.+)$/);
  if (match) return ca
    ? `Compartir ${translateBundledExerciseName(match[1], language)}`
    : `Share ${translateBundledExerciseName(match[1], language)}`;
  match = value.match(/^El archivo supera el máximo de (.+)\.$/);
  if (match) return ca ? `El fitxer supera el màxim de ${match[1]}.` : `File exceeds the ${match[1]} limit.`;
  match = value.match(/^Tipo MessagePack no compatible: .+$/);
  if (match) return translateMessagePackErrorDetail(value, language);
  match = value.match(/^Formato MessagePack no admitido \(0x[0-9a-f]+\)$/i);
  if (match) return translateMessagePackErrorDetail(value, language);
  match = value.match(/^No se pudo leer el MessagePack: (.+)$/);
  if (match) {
    const detail = translateMessagePackErrorDetail(match[1], language);
    return ca ? `No s’ha pogut llegir el MessagePack: ${detail}` : `Could not read the MessagePack file: ${detail}`;
  }
  match = value.match(/^Falta el archivo multimedia de «(.+?)»\. No se exportó una copia incompleta\.$/);
  if (match) return ca
    ? `Falta el fitxer multimèdia de «${translateBundledExerciseName(match[1], language)}». No s’ha exportat una còpia incompleta.`
    : `Media for “${translateBundledExerciseName(match[1], language)}” is missing. The incomplete export was cancelled.`;
  match = value.match(/^El archivo multimedia de «(.+?)» está vacío\.$/);
  if (match) return ca
    ? `El fitxer multimèdia de «${translateBundledExerciseName(match[1], language)}» és buit.`
    : `Media for “${translateBundledExerciseName(match[1], language)}” is empty.`;
  match = value.match(/^No se pudo leer el medio de «(.+?)» para exportarlo\.$/);
  if (match) return ca
    ? `No s’ha pogut llegir el fitxer multimèdia de «${translateBundledExerciseName(match[1], language)}» per exportar-lo.`
    : `Could not read media for “${translateBundledExerciseName(match[1], language)}” to export it.`;
  match = value.match(/^“(.+?)” eliminado de los músculos y del radar$/);
  if (match) return ca
    ? `«${match[1]}» s’ha eliminat de la llista de músculs i del radar`
    : `“${match[1]}” was removed from your muscles and chart`;
  match = value.match(/^El grupo «(.+?)» ya existe$/);
  if (match) return ca ? `El grup «${match[1]}» ja existeix` : `The “${match[1]}” group already exists`;
  match = value.match(/^Grupo «(.+?)» creado$/);
  if (match) return ca ? `S’ha creat el grup «${match[1]}»` : `“${match[1]}” group created`;
  match = value.match(/^Ejercicio «(.+?)» importado$/);
  if (match) {
    const exerciseName = translateBundledExerciseName(match[1], language);
    return ca ? `S’ha importat l’exercici «${exerciseName}»` : `“${exerciseName}” exercise imported`;
  }
  match = value.match(/^Rutina «(.+?)» importada$/);
  if (match) return ca ? `S’ha importat la rutina «${match[1]}»` : `“${match[1]}” routine imported`;
  match = value.match(/^Entrenamiento «(.+?)» importado$/);
  if (match) return ca ? `S’ha importat l’entrenament «${match[1]}»` : `“${match[1]}” workout imported`;
  match = value.match(/^(\d+) rutina sin grupo importada$/);
  if (match) return ca ? `S’ha importat ${match[1]} rutina sense grup` : `Imported ${match[1]} ungrouped routine`;
  match = value.match(/^(\d+) rutinas sin grupo importadas$/);
  if (match) return ca ? `S’han importat ${match[1]} rutines sense grup` : `Imported ${match[1]} ungrouped routines`;
  match = value.match(/^Grupo «(.+?)» y (\d+) rutina importada$/);
  if (match) return ca ? `S’ha importat el grup «${match[1]}» i ${match[2]} rutina` : `Imported “${match[1]}” group and ${match[2]} routine`;
  match = value.match(/^Grupo «(.+?)» y (\d+) rutinas importadas$/);
  if (match) return ca ? `S’ha importat el grup «${match[1]}» i ${match[2]} rutines` : `Imported “${match[1]}” group and ${match[2]} routines`;
  match = value.match(/^Este archivo contiene (backup|routine|exercise|workout), no (una rutina o grupo de rutinas|un ejercicio)\.$/);
  if (match) {
    const labels = ca
      ? { backup: 'una còpia de seguretat', routine: 'una rutina', exercise: 'un exercici', workout: 'un entrenament', 'una rutina o grupo de rutinas': 'una rutina o un grup de rutines', 'un ejercicio': 'un exercici' }
      : { backup: 'a backup', routine: 'a routine', exercise: 'an exercise', workout: 'a workout', 'una rutina o grupo de rutinas': 'a routine or routine group', 'un ejercicio': 'an exercise' };
    return ca
      ? `Aquest fitxer conté ${labels[match[1]]}, no ${labels[match[2]]}.`
      : `This file contains ${labels[match[1]]}, not ${labels[match[2]]}.`;
  }
  match = value.match(/^Se quitará “(.+?)” de la lista, los ejercicios y sus registros del historial\. También dejará de aparecer en el radar\.$/);
  if (match) return ca
    ? `«${match[1]}» s’eliminarà de la llista, dels exercicis i dels registres de l’historial. També deixarà d’aparèixer al radar.`
    : `“${match[1]}” will be removed from the list, exercises and history. It will also disappear from the chart.`;
  match = value.match(/^Grupo y (\d+) rutinas? asociadas? eliminados$/);
  if (match) return ca
    ? `S’han eliminat el grup i ${match[1]} ${Number(match[1]) === 1 ? 'rutina associada' : 'rutines associades'}`
    : `Group and ${match[1]} associated ${Number(match[1]) === 1 ? 'routine' : 'routines'} deleted`;
  match = value.match(/^(\d+) (entrenamiento|entrenamientos) eliminado(s)?$/);
  if (match) return ca
    ? `S’han eliminat ${match[1]} ${Number(match[1]) === 1 ? 'entrenament' : 'entrenaments'}`
    : `${match[1]} ${Number(match[1]) === 1 ? 'workout' : 'workouts'} deleted`;
  match = value.match(/^Tu última sesión fue hace (\d+) (día|días)\. ¿Te apetece volver\?$/);
  if (match) return ca
    ? `Fa ${match[1]} ${match[1] === '1' ? 'dia' : 'dies'} que vas fer l’última sessió. Et ve de gust tornar-hi?`
    : `Your last workout was ${match[1]} ${match[1] === '1' ? 'day' : 'days'} ago. Ready to get back to it?`;
  match = value.match(/^Te faltan (\d+) sesiones\. Cada una te acerca\.$/);
  if (match) return ca
    ? `Et falten ${match[1]} sessions. Cada una t’hi acosta.`
    : `${match[1]} workouts to go. Each one brings you closer.`;
  match = value.match(/^¡Hito de (\d+) conseguido! El siguiente está a (\d+) sesiones\.$/);
  if (match) return ca
    ? `Has assolit la fita de ${match[1]}! La següent és a ${match[2]} sessions.`
    : `${match[1]}-workout milestone reached! The next one is ${match[2]} workouts away.`;
  match = value.match(/^Se eliminará «(.+?)» y sus (\d+) rutina(s)? asociada(s)?\. Las sesiones ya guardadas se conservarán\.$/);
  if (match) return ca
    ? `S’eliminarà «${match[1]}» i ${match[2]} ${Number(match[2]) === 1 ? 'rutina associada' : 'rutines associades'}. Les sessions desades es conservaran.`
    : `“${match[1]}” and its ${match[2]} associated ${Number(match[2]) === 1 ? 'routine' : 'routines'} will be deleted. Saved workouts will be kept.`;
  match = value.match(/^Se eliminará «(.+?)»\. Las sesiones ya guardadas se conservarán\.$/);
  if (match) return ca
    ? `S’eliminarà «${match[1]}». Les sessions desades es conservaran.`
    : `“${match[1]}” will be deleted. Saved workouts will be kept.`;
  match = value.match(/^¿Eliminar “(.+?)” del (.+?)\? Esta acción no se puede deshacer\.$/);
  if (match) return ca
    ? `Vols eliminar «${match[1]}» del ${match[2]}? Aquesta acció no es pot desfer.`
    : `Delete “${match[1]}” from ${match[2]}? This action can’t be undone.`;
  match = value.match(/^¿Eliminar “(.+?)”\? Las sesiones guardadas no se borrarán\.$/);
  if (match) return ca
    ? `Vols eliminar «${match[1]}»? No s’esborraran les sessions desades.`
    : `Delete “${match[1]}”? Saved workouts won’t be deleted.`;
  match = value.match(/^¿Quitar “(.+?)” de tu biblioteca y de las rutinas donde aparece\? Las sesiones guardadas se conservan\.$/);
  if (match) return ca
    ? `Vols treure «${match[1]}» de la biblioteca i de les rutines on apareix? Les sessions desades es conservaran.`
    : `Remove “${match[1]}” from your library and every routine that uses it? Saved workouts will be kept.`;
  match = value.match(/^¿Eliminar (\d+) (entrenamiento|entrenamientos) del período (.+?)\? Esta acción no se puede deshacer\.$/);
  if (match) return ca
    ? `Vols eliminar ${match[1]} ${Number(match[1]) === 1 ? 'entrenament' : 'entrenaments'} del període ${match[3]}? Aquesta acció no es pot desfer.`
    : `Delete ${match[1]} ${Number(match[1]) === 1 ? 'workout' : 'workouts'} from ${match[3]}? This action can’t be undone.`;
  match = value.match(/^¿Eliminar el registro del (.+?)\?$/);
  if (match) return ca ? `Vols eliminar el registre del ${match[1]}?` : `Delete the entry from ${match[1]}?`;
  return value;
}

const translatableAttributes = ['aria-label', 'aria-description', 'aria-valuetext', 'alt', 'placeholder', 'title'];
const previousVNodeHook = options.vnode;
options.vnode = (vnode) => {
  previousVNodeHook?.(vnode);
  if (typeof vnode.type !== 'string' || !vnode.props) return;
  let nextProps = vnode.props;
  let changed = false;
  for (const attribute of translatableAttributes) {
    const value = nextProps[attribute];
    if (typeof value !== 'string') continue;
    const translated = translateText(value);
    if (translated !== value) {
      if (!changed) nextProps = { ...nextProps };
      nextProps[attribute] = translated;
      changed = true;
    }
  }
  const translateChildren = (children, skipTranslation = false) => {
    if (skipTranslation) return children;
    if (typeof children === 'string') return translateText(children);
    if (!Array.isArray(children)) return children;
    let arrayChanged = false;
    const translated = children.map((child) => {
      const next = translateChildren(child);
      if (next !== child) arrayChanged = true;
      return next;
    });
    return arrayChanged ? translated : children;
  };
  const children = translateChildren(nextProps.children, nextProps.translate === 'no');
  if (children !== nextProps.children) {
    if (!changed) nextProps = { ...nextProps };
    nextProps.children = children;
    changed = true;
  }
  if (changed) vnode.props = nextProps;
};
