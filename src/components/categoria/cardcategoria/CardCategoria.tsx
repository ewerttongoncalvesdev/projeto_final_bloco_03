import { Link } from "react-router-dom"
import type Categoria from "../../../models/Categoria"

interface CardCategoriaProps {
    categoria: Categoria
}

function CardCategoria({ categoria }: CardCategoriaProps) {

    return (
        <>
            <div className="border flex flex-col rounded-2xl overflow-hidden justify-between">

                <h2 className="py-2 px-6 bg-red-600 text-white font-bold text-2xl">
                    {categoria.categoria}
                </h2>
                <p className="p-8 text-3xl bg-slate-200 h-full">
                    {categoria.descricao}
                </p>

            <div className="bg-red-300 flex justify-center"></div>
                <div className="flex">
                    <Link to={`/editarcategorias/${categoria.id}`}
                        className='w-full text-slate-100 bg-blue-400 hover:bg-blue-600 
                flex items-center justify-center py-2'>
                        <button>Editar</button>
                    </Link>

                    <Link to={`/deletarcategorias/${categoria.id}`} className="text-slate-100 bg-red-400 hover:bg-red-700 w-full
                flex items-center justify-center">
                        <button>Deletar</button>
                    </Link>
                </div>

            </div>
        </>
    )
}

export default CardCategoria
