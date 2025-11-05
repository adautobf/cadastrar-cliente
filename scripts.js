const clientes = document.getElementById("listaClientes");

//POST
document.getElementById("add").addEventListener("click", () => {

    const nome = document.getElementById("nome").value;
    const email = document.getElementById("email").value;

    fetch("https://crudcrud.com/api/3c8450e62374477c902ca89d6cb70fbc/clientes", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            nome: nome,
            email: email
        })
    })
        .then(resposta => resposta.json())
        .then((cliente) => {
            const item = document.createElement("li");
            item.innerHTML = `${cliente.nome} - ${cliente.email}<button id="del" onclick="remover('${cliente._id}')">X</button>`
            clientes.appendChild(item);
        })
})

//GET
fetch("https://crudcrud.com/api/3c8450e62374477c902ca89d6cb70fbc/clientes")
    .then(resposta => resposta.json())
    .then((listaDeClientes) => {

        listaDeClientes.forEach(cliente => {
            const item = document.createElement("li");
            item.innerHTML = `${cliente.nome} - ${cliente.email}<button id="del" onclick="remover('${cliente._id}')">X</button>`
            clientes.appendChild(item);
        });
    })

//DELETE
function remover(id) {
    fetch(`https://crudcrud.com/api/3c8450e62374477c902ca89d6cb70fbc/clientes/${id}`, {
        method: "DELETE",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ _id: id })
    })
        .then(resposta => {
            if (resposta.ok) {
                alert("Cliente deletado com sucesso!");
                location.reload();
            }
        })
}