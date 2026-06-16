import conexao from "../config/conexao.js";

const GeneroSchema = new conexao.Schema({
  nome: String
});

const Genero = conexao.model("Genero", GeneroSchema);

export default Genero;

//estou importando, passando os campos que eu quero e exportando