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
- Boton de filtro arriba a la derecha.
- Ordenacion por puntuacion ascendente, puntuacion descendente, genero y orden alfabetico.

## Como ejecutarlo

Primero instala las dependencias:

```bash
npm install
```

Despues inicia Expo en modo LAN:

```bash
npm run lan
```

## Abrir en iPhone

1. Instala o actualiza Expo Go desde la App Store.
2. Conecta el iPhone y el ordenador a la misma red Wi-Fi.
3. Ejecuta `npm run lan`.
4. Abre Expo Go en el iPhone.
5. Pulsa Scan QR Code y escanea el QR que aparece en la terminal.

## Abrir en Android

1. Instala o actualiza Expo Go desde Google Play.
2. Conecta el movil Android y el ordenador a la misma red Wi-Fi.
3. Ejecuta `npm run lan`.
4. Abre Expo Go en Android.
5. Pulsa Scan QR Code y escanea el QR que aparece en la terminal.

## Si el QR no funciona

Si la red Wi-Fi bloquea la conexion o el movil no abre el QR en modo LAN, usa Expo en modo tunnel.

En este ordenador ha funcionado instalando primero `@expo/ngrok` de forma global:

```bash
npm install -g @expo/ngrok
```

Despues ejecuta Expo con tunnel y limpiando la cache:

```bash
npx expo start --tunnel --clear
```

Cuando aparezca el nuevo QR, escanealo desde Expo Go.

Tambien puedes probar el script del proyecto:

```bash
npm run tunnel
```

## Comandos utiles

```bash
npm run lan
npm run tunnel
npm run android
npm run ios
npm run web
```