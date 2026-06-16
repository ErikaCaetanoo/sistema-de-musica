import conexao from "../config/conexao.js";

const AlbumSchema = new conexao.Schema({
  nome: String
});

const Album = conexao.model("Album", AlbumSchema);

export default Album;

//estou importando, passando os campos que eu quero e exportando