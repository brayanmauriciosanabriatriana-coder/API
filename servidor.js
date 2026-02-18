const http = require('http');
http.createServer((req, res) => {
    if (req.url === "/usuario") {
        const usuario = {
            nombre: "Bryan",
            rol: "Ingeniero",
            activo: true
            
        };
    
const data = JSON.stringify(usuario);
        res.writeHead(200, { 
            'Content-Type': 'application/json',
            'Access-Control-Allow-Origin': '*'
         });
        res.end(data);
} else {
        console.log("Ruta no encontrada → devolviendo error 404...");

        res.writeHead(404, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ error: 'No se encontró la página' }));
    }
}).listen(3000, () => {
    console.log("Backend corriendo en http://localhost:3000/usuario");
});