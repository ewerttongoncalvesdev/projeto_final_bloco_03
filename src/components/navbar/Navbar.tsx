import { Link } from "react-router-dom"

function Navbar() {
    return (
        <>
            <div className="w-full flex justify-center py-4 bg-red-600 text-white">
                <div className="container flex justify-between text-lg mx-8">
                    <Link to='/home' className="text-2xl font-bold hover:underline">DrogaFarm</Link>
                    
                    <div className="flex gap-4">
                        <Link to='/categorias' className='text-2xl font-bold hover:underline'>Categorias</Link>
                        <Link to='/cadastrarcategorias' className="text-2xl font-bold hover:underline">Cadastrar Categoria</Link>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Navbar