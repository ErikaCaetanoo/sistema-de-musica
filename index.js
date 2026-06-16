import express from "express";
import Genero from './models/Genero.js';
import Musica from './models/Musica.js';
import Album from './models/Album.js';

const app = express();
const PORT = 3001;
// Configura o EJS como motor de views
app.use(express.urlencoded({ extended: true }));
app.set("view engine", "ejs");
// pasta onde ficam os arquivos .ejs
app.set("views", "./views"); 
//Liberar acesso a pasta public
import { fileURLToPath } from 'url';
import { dirname } from 'path';
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
app.use(express.static(__dirname + '/public'))



app.get("/", (req, res) => {
  res.render("index");
});

//Rotas do genero
app.get("/genero/lst",  async (req, res) => {
  const generos = await Genero.find()
  res.render("genero/lst" , {generos});
});

//Excluir
app.get('/genero/del/:id', async (req, res) => {
   const genero = await Genero.findByIdAndDelete(req.params.id)
   res.redirect("/genero/lst")

})

//Edição
app.get('/genero/edt/:id', async (req, res) => {
const genero = await Genero.findById(req.params.id)
res.render("genero/edt", {genero})
})
app.post('/genero/edt/:id', async (req, res) => {
const genero = await Genero.findByIdAndUpdate(req.params.id, req.body)
res.render("genero/edtok")
})

//rota para pesquisar genero por nome
app.post('/genero/lst', async (req, res) => {
  const { pesquisar } = req.body;
  const generos = await Genero.find({
    nome: new RegExp(pesquisar, 'i')
  });
  res.render("genero/lst", { generos });
})

app.get("/genero/add", (req, res) => {
  res.render("genero/add");
});

app.post("/genero/add", async (req, res) => {
  const nome = req.body.nome;
  //Salva o genero no banco de dados (MOngoDB)
   await Genero.create({nome});
  res.render("genero/addok");
});

//Rotas da música
app.get("/musica/lst",  async (req, res) => {
  const musicas = await Musica.find()
  res.render("musica/lst" , {musicas});
});

//Excluir
app.get('/musica/del/:id', async (req, res) => {
   const musica = await Musica.findByIdAndDelete(req.params.id)
   res.redirect("/musica/lst")

})

//Edição
app.get('/musica/edt/:id', async (req, res) => {
const musica = await Musica.findById(req.params.id)
res.render("musica/edt", {musica})
})
app.post('/musica/edt/:id', async (req, res) => {
const musica = await Musica.findByIdAndUpdate(req.params.id, req.body)
res.render("musica/edtok")
})

//rota para pesquisar musica por nome
app.post('/musica/lst', async (req, res) => {
  const { pesquisar } = req.body;
  const musicas = await Musica.find({
    nome: new RegExp(pesquisar, 'i')
  });
  res.render("musica/lst", { musicas });
})

app.get("/musica/add", (req, res) => {
  res.render("musica/add");
});

app.post("/musica/add", async (req, res) => {
  const {nome,duracao, artista, anoLanc} = req.body;
   //Salva musica no banco de dados (MOngoDB)
  await Musica.create({nome, duracao, artista, anoLanc})
  res.render("musica/addok");
});

//Rotas de albuns
app.get("/album/lst",  async (req, res) => {
  const albuns = await Album.find()
  res.render("album/lst" , {albuns});
});

//Excluir
app.get('/album/del/:id', async (req, res) => {
   const album = await Album.findByIdAndDelete(req.params.id)
   res.redirect("/album/lst")

})

//Edição
app.get('/album/edt/:id', async (req, res) => {
const album = await Album.findById(req.params.id)
res.render("album/edt", {album})
})
app.post('/album/edt/:id', async (req, res) => {
const album = await Album.findByIdAndUpdate(req.params.id, req.body)
res.render("album/edtok")
})

//rota para pesquisar album por nome
app.post('/album/lst', async (req, res) => {
  const { pesquisar } = req.body;
  const albuns = await Album.find({
    nome: new RegExp(pesquisar, 'i')
  });
  res.render("album/lst", { albuns });
})

app.get("/album/add", (req, res) => {
  res.render("album/add");
});

app.post("/album/add", async (req, res) => {
  const {nome,artista, anoLanc} = req.body;
   //Salva album no banco de dados (MOngoDB)
  await Album.create({nome,artista, anoLanc})
  res.render("album/addok");
});


app.listen(PORT, ()=>{
 console.log(
    `Servidor rodando em http://localhost:${PORT}`)
});
