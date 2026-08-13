async function iniciar() {
  // Cargar los 3 modelos necesarios desde la carpeta /models
  await faceapi.nets.tinyFaceDetector.loadFromUri('models');
  await faceapi.nets.faceLandmark68Net.loadFromUri('models');
  await faceapi.nets.faceExpressionNet.loadFromUri('models');

  console.log('Modelos cargados correctamente');

  const imagen = document.getElementById('miImagen');
  const canvas = document.getElementById('miCanvas');

  // Ejecutar detección: rostro + landmarks + expresión
  const detecciones = await faceapi
    .detectAllFaces(imagen, new faceapi.TinyFaceDetectorOptions())
    .withFaceLandmarks()
    .withFaceExpressions();

  console.log('Detecciones:', detecciones);

  // Ajustar el canvas al tamaño real de la imagen
  faceapi.matchDimensions(canvas, { width: imagen.width, height: imagen.height });
  const resultadosAjustados = faceapi.resizeResults(detecciones, {
    width: imagen.width,
    height: imagen.height
  });

  // Dibujar caja, landmarks y expresión sobre el canvas
  faceapi.draw.drawDetections(canvas, resultadosAjustados);
  faceapi.draw.drawFaceLandmarks(canvas, resultadosAjustados);
  faceapi.draw.drawFaceExpressions(canvas, resultadosAjustados);
}

// Esperar a que la imagen cargue antes de iniciar
document.getElementById('miImagen').addEventListener('load', iniciar);