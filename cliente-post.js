const http = require("http")

const datos = "Propuesta: crear un canal comunitario de información verificada."

const opciones = {
  hostname: "localhost",
  port: 3000,
  path: "/propuestas",
  method: "POST",
  headers: {
    "Content-Type": "text/plain; charset=utf-8",
    "Content-Length": Buffer.byteLength(datos)
  }
}

const solicitud = http.request(opciones, (respuesta) => {
  let cuerpoRespuesta = ""

  respuesta.on("data", (parte) => {
    cuerpoRespuesta = cuerpoRespuesta + parte
  })

  respuesta.on("end", () => {
    console.log("Respuesta del servidor:")
    console.log(cuerpoRespuesta)
  })
})

solicitud.on("error", (error) => {
  console.log("No se pudo enviar la solicitud POST, esperemos una proxima vez.")
  console.log("Verifica que el servidor esté funcionando con npm start. De lo contrario, no se podrá establecer la conexión.")
  console.log("Detalle del error:", error.message)
})

solicitud.write(datos)
solicitud.end()
