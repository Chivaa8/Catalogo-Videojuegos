# Catalogo Juegos

Aplicacion movil creada con React Native. La app muestra un catalogo de videojuegos con cards interactivas, ficha detallada y filtros de ordenacion.

## Con que se ha hecho

- React Native para crear la interfaz movil.
- Expo para ejecutar y probar la app facilmente en el movil.
- JavaScript como lenguaje principal.
- FlatList para mostrar el listado de videojuegos de forma eficiente.
- Componentes de React Native: View, Text, Image, Pressable, Modal y Alert.
- SafeAreaProvider para respetar las zonas seguras del movil.
- Flexbox y StyleSheet para organizar y dar estilo a las cards, filtros y ficha del videojuego.

## Funcionalidades

- Catalogo de videojuegos con portada, titulo, descripcion, plataforma, genero, duracion y puntuacion.
- Cards interactivas: al pulsar un juego aparece un Alert y se abre su ficha.
- Ficha detallada del videojuego con imagen completa sin recortar.
- Buscador unico para encontrar videojuegos por titulo, genero, plataforma o anio.
- Boton de filtro arriba a la derecha con icono de tres lineas.
- Ordenacion por puntuacion ascendente, puntuacion descendente, genero y orden alfabetico.
- Selector de idioma para castellano, catalan e ingles.

## Como ejecutarlo

Primero instala las dependencias:

```bash
npm install
```

El comando que ha funcionado correctamente para abrir la app en el movil es:

```bash
npm run tunnel
```

Ese comando ejecuta Expo en modo tunnel usando el puerto 8081:

```bash
expo start --tunnel --port 8081
```

Cuando funcione correctamente, en la terminal debe aparecer algo parecido a:

```txt
Tunnel connected.
Tunnel ready.
Metro waiting on exp://...-anonymous-8081.exp.direct
```

Despues escanea el QR con Expo Go.

## Abrir en iPhone

1. Instala o actualiza Expo Go desde la App Store.
2. Conecta el iPhone y el ordenador a la misma red Wi-Fi.
3. Ejecuta `npm run tunnel`.
4. Abre Expo Go en el iPhone.
5. Escanea el QR que aparece en la terminal.

## Abrir en Android

1. Instala o actualiza Expo Go desde Google Play.
2. Conecta el movil Android y el ordenador a la misma red Wi-Fi.
3. Ejecuta `npm run tunnel`.
4. Abre Expo Go en Android.
5. Escanea el QR que aparece en la terminal.

## Si el QR no funciona

El metodo recomendado para este proyecto es usar tunnel:

```bash
npm run tunnel
```

Si alguna vez Expo pide `@expo/ngrok`, instalalo con:

```bash
npm install -g @expo/ngrok
```

Despues vuelve a ejecutar:

```bash
npm run tunnel
```

## Comandos utiles

Para abrir normalmente en el movil usando LAN y puerto 8081:

```bash
npm run lan
```

Si el puerto 8081 esta ocupado y quieres usar el 8082:

```bash
npm run lan82
```

Para abrir con tunnel en el puerto 8081:

```bash
npm run tunnel
```

Para abrir con tunnel en el puerto 8082:

```bash
npm run tunnel82
```

Si aparece que un puerto esta ocupado, cierra las terminales antiguas de Expo o mata el proceso de Node desde el Administrador de tareas.