function Entrar() {
    confirm("Senha correta! Deseja prosseguir?");
}
function Salvar()
{
    //Capturar as informações do campo

    const Nome = document.getElementById("txtNome").value;
    const Usuario = document.getElementById("txtUsuario").value;
    const Email = document.getElementById("txtEmail").value;
    const Senha = document.getElementById("txtPassword").value;

    // Forma de validar, principalmente para impedir campos vazios

    if(Nome == "" || Usuario == "" || Email == "" || Senha == "")
        {
            alert("Preencha todos os campos corretamente");
            return;
        }
// para enviar os dados para o c# depois, se der certo
    const dadosParaOBack = 
    {
        nomeCompleto: Nome,
        nomeUsuario: Usuario,
        emailUsuario: Email,
        senhaUsuario: Senha
    };
//verificar se os dados estão corretos
    console.log("Dados prontos para o C#:", dadosParaOBack);
    alert("Dados capturados!");

    confirm("Cadastro realizado com sucesso");
}