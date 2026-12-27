// Texto ampliado de las fichas estáticas (paginas.ts). Aparte de projects.ts para no cargarlo en la portada.
type Section = [title: string, text: string];
export const details: Record<string, Record<'es' | 'en', Section[]>> = {
  lsinstalled: {
    es: [
      ['El problema', 'Que un programa esté instalado no dice cuál se ejecuta: puede haber dos copias, una rota o una fuera del PATH. Para saberlo hay que juntar las respuestas de which, del gestor de paquetes y de la lista de aplicaciones.'],
      ['Cómo lo resuelve', 'Una sola orden responde con una línea por nombre: ruta, paquete, versión y si otra copia queda oculta. También dice qué cambió desde la última vez y qué archivos ya no son como se instalaron. Lee las bases de datos de pacman, dpkg, apk y rpm.'],
      ['Decisión', 'Para detectar archivos alterados abre solo los que pueden haber cambiado, según la fecha que registra el kernel. En un equipo con 1344 paquetes tarda 0,14 s, frente a 73 s de pacman -Qkk.'],
      ['Límites', 'Solo Linux. Todavía se compila desde el código, con Rust 1.88 o más nuevo. Solo lee: nunca ejecuta los programas que describe.'],
    ],
    en: [
      ['The problem', 'Knowing that a program is installed does not tell you which copy runs: there may be two copies, a broken one, or one outside PATH. Finding out means combining the answers of which, the package manager and the application list.'],
      ['How it solves it', 'One command answers with one line per name: path, package, version and whether another copy is hidden. It also tells what changed since last time and which files are no longer as they were installed. It reads the pacman, dpkg, apk and rpm databases.'],
      ['Decision', 'To find altered files it opens only those that may have changed, based on the date the kernel records. On a machine with 1344 packages it takes 0.14 s, against 73 s for pacman -Qkk.'],
      ['Limits', 'Linux only. For now you build it from source, with Rust 1.88 or newer. It only reads: it never runs the programs it describes.'],
    ],
  },
  proofstep: {
    es: [
      ['El problema', 'Al ordenar una regla de Jira que ya funciona es fácil romperla sin darse cuenta: por ejemplo, subir una condición puede hacer que un correo deje de enviarse.'],
      ['Cómo lo resuelve', 'Compara la regla antigua con la nueva antes de importarla y da una de tres respuestas: hacen lo mismo, no hacen lo mismo (con el caso exacto) o no se puede saber.'],
      ['Decisión', 'El verificador está escrito en Rust, se ejecuta como WebAssembly dentro de Forge y no usa IA. Un modelo de lenguaje puede proponer una regla, pero nunca decide la respuesta.'],
      ['Qué medimos', 'Leyó las 182 reglas de un sitio de demostración de Atlassian y encontró una versión más corta para 129. Un segundo intérprete comparó sus respuestas en 7500 pares de reglas al azar, sin contradicciones.'],
      ['Límites', 'La prueba vale para nuestro modelo de Jira Automation, no para el código de Atlassian. No cubre tiempos, permisos, acciones fallidas ni reglas que se activan entre sí.'],
    ],
    en: [
      ['The problem', 'When you tidy up a Jira rule that already works, it is easy to break it without noticing: moving a condition up, for example, can stop an email from being sent.'],
      ['How it solves it', 'It compares the old rule with the new one before you import it and gives one of three answers: same result, not the same (with the exact case), or we can’t tell.'],
      ['Decision', 'The checker is written in Rust, runs as WebAssembly inside Forge and uses no AI. A language model can suggest a rule, but it never decides the answer.'],
      ['What we measured', 'It read the 182 rules of an Atlassian demo site and found a shorter version for 129. A second interpreter compared its answers on 7,500 random pairs of rules, with no contradiction.'],
      ['Limits', 'The proof holds for our model of Jira Automation, not for Atlassian’s code. It does not cover timing, permissions, failed actions or rules that trigger each other.'],
    ],
  },
  lukia: {
    es: [
      ['El problema', 'Muchos universitarios pagan casi todo con Yape, en montos pequeños que nadie apunta, y no reciben lo mismo todos los meses. A fin de mes no saben en qué se fue la plata.'],
      ['Cómo lo resuelve', 'Compartes la constancia del pago y la app anota el monto y la categoría. El efectivo se anota con una frase, como «menú 8 lucas efectivo». Con un tope mensual, te dice hasta qué día te alcanza.'],
      ['Decisión', 'La IA es la tercera opción: primero deciden las reglas del celular, después una memoria compartida y solo al final la IA. Las constancias se leen en el celular; la imagen, los nombres y los códigos no salen de ahí.'],
      ['Límites', 'Está en beta y se instala desde GitHub, no desde Google Play. Necesita Android 7 o más nuevo; en iPhone no funciona por ahora.'],
    ],
    en: [
      ['The problem', 'Many students in Peru pay for almost everything with Yape, in small amounts nobody writes down, and their income changes every month. By the end of the month they cannot tell where the money went.'],
      ['How it solves it', 'You share the payment receipt and the app logs the amount and the category. Cash is logged with one sentence. With a monthly limit, it tells you which day your money will last until.'],
      ['Decision', 'AI is the third option: rules on the phone decide first, then a shared memory, and only then the AI. Receipts are read on the phone; the image, the names and the codes never leave it.'],
      ['Limits', 'It is in beta and installs from GitHub, not from Google Play. It needs Android 7 or newer; it does not work on iPhone for now.'],
    ],
  },
  'vigia-callao': {
    es: [
      ['El problema', 'Un vehículo detenido en una zona restringida del puerto puede pasar inadvertido si alguien tiene que mirar todas las cámaras a la vez.'],
      ['Cómo lo resuelve', 'El programa numera cada vehículo y arranca un reloj cuando entra en la zona. Si se queda 30 segundos, el operador recibe una alerta con la captura.'],
      ['Decisiones', 'Una alerta por vehículo, no una por cuadro: así la lista no se llena de repetidas. Se mide la permanencia, no la quietud: avanzar un metro no reinicia el reloj; salir de la zona, sí.'],
      ['Límites', 'Es un prototipo de concurso. Analiza un video a la vez, con una sola zona rectangular, y todavía no hay una medición publicada de aciertos y errores.'],
    ],
    en: [
      ['The problem', 'A vehicle stopped in a restricted area of the port can go unnoticed if someone has to watch every camera at once.'],
      ['How it solves it', 'The program numbers each vehicle and starts a clock when it enters the zone. If it stays for 30 seconds, the operator gets an alert with a snapshot.'],
      ['Decisions', 'One alert per vehicle, not one per frame, so the list does not fill with repeats. It measures time inside, not stillness: moving one metre does not restart the clock; leaving the zone does.'],
      ['Limits', 'It is a competition prototype. It analyses one video at a time, with a single rectangular zone, and there is no published measurement of hits and misses yet.'],
    ],
  },
};
