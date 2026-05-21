const [, , method, endpoint, ...args] = process.argv;
const partes = endpoint.split("/");
const recurso = partes[0];
const id = partes[1];

console.log(`Método: ${method}`);
console.log(`Endpoint: ${endpoint}`);
console.log(args);

switch (method.toLowerCase()) {
    case "get": // Consultar Todos los Productos
        if (endpoint === "products") {
            fetch('https://fakestoreapi.com/products')
                .then(response => response.json())
                .then(data => console.log(data));
        }
        else if (recurso === "products" && id) { // Consultar un Producto Específico
            fetch(`https://fakestoreapi.com/products/${id}`)
                .then(response => response.json())
                .then(data => console.log(data));
        }
        break
    case "post": // Crear un Producto Nuevo
        if (endpoint === "products") {
            const [title, price, category] = args;

            if (!title || !price || !category) {
                console.log("Faltan datos. Uso: POST products <title> <price> <category>");
                break;
            }
            const product = { title: title, price: price, category: category };
            fetch('https://fakestoreapi.com/products', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(product)
            })
                .then(response => response.json())
                .then(data => {
                    console.log('Producto creado:');
                    console.log(data)
                });
        }
        break
    case "put": // Actualizar un Producto Específico
        if (endpoint.includes("products/") && id) {
            const [title, price, category] = args;

            if (!title || !price || !category) {
                console.log("Faltan datos. Uso: PUT products/<id> <title> <price> <category>");
                break;
            }
            const updatedProduct = { title: title, price: price, category: category };
            fetch(`https://fakestoreapi.com/products/${id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(updatedProduct)
            })
                .then(response => response.json())
                .then(data => {
                    console.log(`Producto con ID ${id} actualizado:`);
                    console.log(data)});
        }
        break
    case "delete": // Eliminar un Producto Específico
        if (endpoint.includes("products/") && id) {
            fetch(`https://fakestoreapi.com/products/${id}`, {
                method: 'DELETE'
            })
                .then(response => response.json())
                .then(data => {
                    console.log(`Producto con ID ${id} eliminado:`);
                    console.log(data)
                });
        }
        else {
            console.log("Invalid endpoint");
        }
        break
    default:
        console.log("Invalid method");
        break
}