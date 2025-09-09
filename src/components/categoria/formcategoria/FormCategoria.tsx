import { useNavigate, useParams } from "react-router-dom";
import type Categoria from "../../../models/Categoria";
import { ClipLoader } from "react-spinners";
import { useEffect, useState, type ChangeEvent, type FormEvent } from "react";
import { atualizar, buscar, cadastrar } from "../../../services/Service";

function FormCategoria() {
  const navigate = useNavigate();

  const [isLoading, setIsLoading] = useState<boolean>(false);

  const [categoria, setCategorias] = useState<Categoria>({
    id: 0,
    categoria: " ",
    descricao: " ",
  });

  const { id } = useParams<{ id: string }>();

  async function buscarPorId(id: string) {
    try {
      await buscar(`/categorias/${id}`, setCategorias);
    } catch (error: any) {
      if (error.toString().includes("401")) {
        navigate("/home");
      }
    }
  }

  useEffect(() => {
    if (id !== undefined) {
      buscarPorId(id);
    }
  }, [id]);

  function atualizarEstado(e: ChangeEvent<HTMLInputElement>) {
    setCategorias({
      ...categoria,
      [e.target.name]: e.target.value,
    });
  }

  function retornar() {
    navigate("/categorias");
  }

  async function gerarNovaCategoria(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setIsLoading(true);

    if (!categoria.categoria || !categoria.descricao) {
      alert("Preencha todos os campos!");
      setIsLoading(false);
      return;
    }

    try {
      if (id !== undefined) {
        await atualizar(`/categorias`, categoria, setCategorias);
        alert("Categoria atualizada com sucesso!");
      } else {
        await cadastrar(`/categorias`, categoria, setCategorias);
        alert("Categoria cadastrada com sucesso!");
      }
    } catch (error: any) {
      if (error.toString().includes("401")) {
        alert("Erro de autenticação.");
      } else {
        alert("Erro ao salvar categoria.");
        console.error(error);
      }
    }

    setIsLoading(false);
    retornar();
  }

  return (
    <div className="container flex flex-col items-center justify-center mx-auto">
      <h1 className="text-4xl text-center my-8">
        {id === undefined ? "Cadastrar Categoria" : "Editar Categoria"}
      </h1>

      <form className="w-1/2 flex flex-col gap-4" onSubmit={gerarNovaCategoria}>

        <div className="flex flex-col gap-2">
          <label htmlFor="categoria">Nome da Categoria</label>
          <input
            type="text"
            id="categoria"
            name="categoria"
            placeholder="Digite o nome da categoria"
            className="border-2 border-red-700 rounded p-2"
            value={categoria.categoria}
            onChange={atualizarEstado}
          />
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="descricao">Descrição da Categoria</label>
          <input
            type="text"
            id="descricao"
            name="descricao"
            placeholder="Descreva aqui a categoria"
            className="border-2 border-red-700 rounded p-2"
            value={categoria.descricao}
            onChange={atualizarEstado}
          />
        </div>

        <button
          className="rounded text-slate-100 bg-red-400 hover:bg-green-500 w-1/2 py-2 mx-auto flex justify-center"
          type="submit"
        >
          {isLoading ? (
            <ClipLoader color="#fff" size={24} />
          ) : (
            <span>{id === undefined ? "Cadastrar" : "Atualizar"}</span>
          )}
        </button>
      </form>
    </div>
  );
}

export default FormCategoria;