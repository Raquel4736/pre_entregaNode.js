

const URL = 'https://fakestoreapi.com';
const method = process.argv[2]; 
const endpoint = process.argv[3]; 
const title = process.argv[4]; 
const price = process.argv[5]; 
const category = process.argv[6];



async function obtenerProductos() {
    try {
        const response = await fetch(`${URL}/${endpoint}`);
        const data = await response.json();
        console.log(data);
    } catch (error) {
        console.error('Error fetching data:', error);
    }
}

async function crearProducto() {
    try {
        const response = await fetch(`${URL}/${endpoint}`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                title: title,
                price: price,
                category: category
            })
        });

        const data = await response.json();
        console.log('Producto creado:', data);

    } catch (error) {
        console.error('Error creating product:', error);
    }
}

async function EditarProducto(endpoint) {
    try {
        const response = await fetch(`${URL}/${endpoint}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                title: title,
                price: price,
                category: category
            })
        });

        const data = await response.json();
        console.log('Producto actualizado:', data);

    } catch (error) {
        console.error('Error updating product:', error);
    }
}

async function EliminarProducto(endpoint) {
    try {
        const response = await fetch(`${URL}/${endpoint}`, {
            method: 'DELETE'
        });

        const data = await response.json();
        console.log('Producto eliminado:', data);

    } catch (error) {
        console.error('Error deleting product:', error);
    }
}

if (method === 'GET') {
    obtenerProductos();

} else if (method === 'POST') {
    crearProducto();

} else if (method === 'PUT') {
    EditarProducto(endpoint);

} else if (method === 'DELETE') {
    EliminarProducto(endpoint);

} else {
    console.log('Método no válido');
}
